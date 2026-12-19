import crypto from "node:crypto";
import { DEFAULT_GUIDE_ID, IG_HANDLE, LINKS_URL, guidesById, mediaToGuideId } from "./guideMap.js";

export const config = {
  api: {
    bodyParser: false,
  },
};

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

async function readRawBody(req) {
  if (typeof req.body === "string") return Buffer.from(req.body, "utf8");
  if (Buffer.isBuffer(req.body)) return req.body;
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk);
  }
  return Buffer.concat(chunks);
}

function verifySignature(rawBody, signatureHeader, appSecret) {
  if (!appSecret || !signatureHeader || !signatureHeader.startsWith("sha256=")) {
    return false;
  }
  const expected = "sha256=" + crypto.createHmac("sha256", appSecret).update(rawBody).digest("hex");
  return safeEqual(signatureHeader, expected);
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(text, keyword) {
  if (!text || !keyword) return false;
  const re = new RegExp(`\\b${escapeRegex(keyword)}\\b`, "i");
  return re.test(String(text));
}

function resolveGuideForMedia(mediaId) {
  const id = (mediaId && mediaToGuideId[String(mediaId)]) || DEFAULT_GUIDE_ID;
  return guidesById[id] || null;
}

function resolveGuideById(guideId) {
  if (guideId && guidesById[guideId]) return guidesById[guideId];
  return guidesById[DEFAULT_GUIDE_ID] || null;
}

async function graphRequest(path, { method = "GET", body, token, apiVer }) {
  const sep = path.includes("?") ? "&" : "?";
  const url = `https://graph.facebook.com/${apiVer}${path}${method === "GET" ? `${sep}access_token=${encodeURIComponent(token)}` : ""}`;
  const init = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (method !== "GET") {
    init.body = JSON.stringify({ ...body, access_token: token });
  }
  const resp = await fetch(url, init);
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    console.error("IG Graph API error", { path, status: resp.status, code: data?.error?.code, subcode: data?.error?.error_subcode });
    return { ok: false, status: resp.status, data };
  }
  return { ok: true, status: resp.status, data };
}

let cachedPageToken = "";
let cachedPageTokenAt = 0;

async function getPageAccessToken(env) {
  if (cachedPageToken && Date.now() - cachedPageTokenAt < 30 * 60 * 1000) {
    return cachedPageToken;
  }
  const res = await graphRequest(`/${env.pageId}?fields=access_token`, {
    method: "GET",
    token: env.accessToken,
    apiVer: env.apiVer,
  });
  if (res.ok && res.data?.access_token) {
    cachedPageToken = res.data.access_token;
    cachedPageTokenAt = Date.now();
    return cachedPageToken;
  }
  return env.accessToken;
}

async function handleCommentChange(value, env) {
  const commentId = value?.id;
  const commentText = value?.text || "";
  const fromId = String(value?.from?.id || "");
  const mediaId = value?.media?.id ? String(value.media.id) : "";

  if (!commentId || !commentText) return { action: "skip_empty" };
  if (fromId && fromId === String(env.igUserId)) return { action: "skip_self" };

  const guide = resolveGuideForMedia(mediaId);
  if (!guide) return { action: "skip_no_guide" };
  if (!matchesKeyword(commentText, guide.keyword)) return { action: "skip_no_keyword" };

  const msgBody = {
    recipient: { comment_id: String(commentId) },
    message: {
      text: `Hey! Want the ${guide.title}? Make sure you're following ${IG_HANDLE}, then tap "Unlock Guide" below!`,
      quick_replies: [
        {
          content_type: "text",
          title: "Unlock Guide",
          payload: `UNLOCK_GUIDE:${guide.id}`,
        },
      ],
    },
  };
  const res = await graphRequest(`/${env.igUserId}/messages`, {
    method: "POST",
    body: msgBody,
    token: env.accessToken,
    apiVer: env.apiVer,
  });
  return { action: res.ok ? "private_reply_sent" : "private_reply_failed", guideId: guide.id };
}

function parseActionPayload(event) {
  const qr = event?.message?.quick_reply?.payload;
  const pb = event?.postback?.payload;
  const rawPayload = qr || pb || "";
  if (rawPayload.startsWith("UNLOCK_GUIDE:") || rawPayload.startsWith("RECHECK_FOLLOW:")) {
    return { kind: "unlock", guideId: rawPayload.split(":", 2)[1] };
  }
  const text = (event?.message?.text || "").trim();
  if (/\b(guide|follow(ed)?|done|unlock|send)\b/i.test(text)) {
    return { kind: "unlock", guideId: DEFAULT_GUIDE_ID };
  }
  return null;
}

async function handleMessagingEvent(event, env) {
  if (event?.message?.is_echo) return { action: "skip_echo" };
  const senderId = String(event?.sender?.id || "");
  if (!senderId || senderId === String(env.igUserId)) return { action: "skip_self" };

  const parsed = parseActionPayload(event);
  if (!parsed) return { action: "skip_irrelevant" };

  const guide = resolveGuideById(parsed.guideId);
  if (!guide) return { action: "skip_no_guide" };

  // Meta requires a Page access token for `is_user_follow_business` lookup on IGSIDs.
  const pageToken = await getPageAccessToken(env);
  const profile = await graphRequest(`/${senderId}?fields=is_user_follow_business`, {
    method: "GET",
    token: pageToken,
    apiVer: env.apiVer,
  });

  if (!profile.ok || typeof profile.data?.is_user_follow_business !== "boolean") {
    await graphRequest(`/${env.igUserId}/messages`, {
      method: "POST",
      body: {
        recipient: { id: senderId },
        message: {
          text: `I couldn't verify your follow status right now. Make sure you're following ${IG_HANDLE}, then tap "I Followed" below to retry!`,
          quick_replies: [
            {
              content_type: "text",
              title: "I Followed",
              payload: `RECHECK_FOLLOW:${guide.id}`,
            },
          ],
        },
      },
      token: env.accessToken,
      apiVer: env.apiVer,
    });
    return { action: "follow_check_unavailable", guideId: guide.id };
  }

  if (profile.data.is_user_follow_business === true) {
    const res = await graphRequest(`/${env.igUserId}/messages`, {
      method: "POST",
      body: {
        recipient: { id: senderId },
        message: {
          text: `Thanks for following ${IG_HANDLE}! 🙌\n\nHere is your ${guide.title} (PDF):\n${guide.pdfUrl}\n\nAll guides & links: ${LINKS_URL}`,
        },
      },
      token: env.accessToken,
      apiVer: env.apiVer,
    });
    return { action: res.ok ? "guide_sent" : "guide_send_failed", guideId: guide.id };
  }

  const res = await graphRequest(`/${env.igUserId}/messages`, {
    method: "POST",
    body: {
      recipient: { id: senderId },
      message: {
        text: `Almost there! Follow ${IG_HANDLE} first to unlock the ${guide.title}, then tap "I Followed" below.`,
        quick_replies: [
          {
            content_type: "text",
            title: "I Followed",
            payload: `RECHECK_FOLLOW:${guide.id}`,
          },
        ],
      },
    },
    token: env.accessToken,
    apiVer: env.apiVer,
  });
  return { action: res.ok ? "asked_to_follow" : "ask_follow_failed", guideId: guide.id };
}

export default async function handler(req, res) {
  const verifyToken = process.env.IG_WEBHOOK_VERIFY_TOKEN || "";
  const appSecret = process.env.META_APP_SECRET || "";
  const env = {
    igUserId: process.env.IG_USER_ID || "",
    pageId: process.env.FB_PAGE_ID || "1514724125060110",
    accessToken: process.env.IG_ACCESS_TOKEN || "",
    apiVer: process.env.IG_GRAPH_API_VERSION || "v27.0",
  };

  if (req.method === "GET") {
    const q = req.query || {};
    const mode = q["hub.mode"];
    const token = q["hub.verify_token"];
    const challenge = q["hub.challenge"];
    if (!verifyToken) {
      return res.status(500).json({ ok: false, error: "IG_WEBHOOK_VERIFY_TOKEN not configured" });
    }
    if (mode === "subscribe" && safeEqual(token, verifyToken)) {
      res.status(200);
      return res.send(String(challenge ?? ""));
    }
    return res.status(403).json({ ok: false, error: "Verification failed" });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  if (!appSecret) {
    return res.status(500).json({ ok: false, error: "META_APP_SECRET not configured" });
  }
  if (!env.igUserId || !env.accessToken) {
    return res.status(500).json({ ok: false, error: "IG_USER_ID or IG_ACCESS_TOKEN not configured" });
  }

  const rawBody = await readRawBody(req);
  const sig = req.headers?.["x-hub-signature-256"] || "";
  const sigOk = verifySignature(rawBody, sig, appSecret);
  if (!sigOk) {
    console.warn("IG webhook signature rejected", {
      hasSig: Boolean(sig),
      sigLen: String(sig).length,
      bodyLen: rawBody.length,
      bodyType: typeof req.body,
      ua: String(req.headers?.["user-agent"] || ""),
    });
    return res.status(401).json({ ok: false, error: "Invalid signature" });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody.toString("utf8"));
  } catch {
    return res.status(400).json({ ok: false, error: "Invalid JSON" });
  }

  if (payload?.object !== "instagram") {
    return res.status(200).json({ ok: true, ignored: true });
  }

  const results = [];
  for (const entry of payload.entry || []) {
    for (const change of entry.changes || []) {
      if (change.field === "comments") {
        results.push(await handleCommentChange(change.value, env));
      }
    }
    for (const msgEvent of entry.messaging || []) {
      results.push(await handleMessagingEvent(msgEvent, env));
    }
  }

  console.log("IG webhook processed", { entries: (payload.entry || []).length, results });
  return res.status(200).json({ ok: true, processed: results });
}
