#!/usr/bin/env node
/*
  PostsAgent from the command line, with no dependencies (Node 18 or newer).

    node postsagent.mjs <tool> ['<json arguments>']
    node postsagent.mjs <tool> --file arguments.json
    node postsagent.mjs upload <path to an image or video>
    node postsagent.mjs tools

  The API key is read from POSTSAGENT_API_KEY and is never printed.
  POSTSAGENT_API_URL changes the address (default https://postsagent.com).
*/
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const BASE = (process.env.POSTSAGENT_API_URL || "https://postsagent.com").replace(/\/$/, "");
const KEY = process.env.POSTSAGENT_API_KEY;

const TOOLS = [
  "whoami", "pricing", "credits_balance", "credits_buy", "accounts_list", "accounts_connect", "accounts_disconnect", "pinterest_boards", "trends_list",
  "search_posts", "post_options", "post_validate", "post_create", "post_schedule", "posts_list", "post_get", "post_cancel", "post_update",
  "post_retry", "media_upload_url", "media_upload_status", "media_delete", "activity_list", "profile_post_stage", "profile_post_update",
  "profile_posts_list", "comments_list", "comment_reply", "comment_hide", "comment_delete", "messages_list", "messages_get", "message_send",
  "analytics_post", "analytics_posts", "analytics_followers", "instagram_insights", "instagram_demographics", "post_edit", "post_delete",
  "network_posts_list", "reviews_list", "review_reply", "review_reply_delete", "google_business_performance", "google_business_keywords",
  "comment_automations_list", "comment_automation_create", "comment_automation_update", "comment_automation_delete", "comment_automation_runs",
  "comment_automation_posts", "instagram_audio_search", "youtube_playlists", "youtube_video_get", "youtube_video_update", "tiktok_creator_info",
  "linkedin_company_lookup", "caption_write", "image_create",
];

const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif", ".webp": "image/webp", ".mp4": "video/mp4", ".mov": "video/quicktime", ".pdf": "application/pdf" };

function out(value, code = 0) {
  process.stdout.write(JSON.stringify(value, null, 2) + "\n");
  process.exit(code);
}
const fail = (error, message) => out({ error, message }, 1);

async function call(tool, args) {
  let res;
  try {
    res = await fetch(`${BASE}/api/v1/tools/${encodeURIComponent(tool)}`, {
      method: "POST",
      headers: { authorization: `Bearer ${KEY}`, "content-type": "application/json" },
      body: JSON.stringify(args ?? {}),
      signal: AbortSignal.timeout(60000),
    });
  } catch (e) {
    return { ok: false, body: { error: "no_connection", message: `PostsAgent could not be reached: ${e.message}` } };
  }
  const text = await res.text();
  try {
    return { ok: res.ok, body: JSON.parse(text) };
  } catch {
    return { ok: false, body: { error: "bad_response", message: `PostsAgent answered ${res.status} with something that is not JSON.` } };
  }
}

async function upload(file) {
  const type = MIME[path.extname(file).toLowerCase()];
  if (!type) fail("invalid_arguments", "Use a JPEG, PNG, GIF, WebP, MP4, MOV or PDF file.");
  let size;
  try {
    size = (await stat(file)).size;
  } catch {
    fail("invalid_arguments", `No file at ${file}.`);
  }
  const made = await call("media_upload_url", { filename: path.basename(file), mime_type: type, size_bytes: size });
  if (!made.ok) out(made.body, 1);
  const put = await fetch(made.body.upload_url, { method: "PUT", headers: { "content-type": type }, body: await readFile(file) });
  if (!put.ok) fail("upload_failed", `The upload answered ${put.status}. ${made.body.max_size ?? ""}`.trim());
  // A file above 4 MB, and every PDF, is checked after it arrives; the check says at once if it was refused.
  if (size > 4 * 1024 * 1024 || type === "application/pdf") {
    const checked = await call("media_upload_status", { upload: made.body.public_url });
    if (!checked.ok) out(checked.body, 1);
    if (checked.body.status !== "ready") fail("upload_failed", checked.body.message ?? "The file did not arrive.");
  }
  out({ public_url: made.body.public_url, type: type.startsWith("video") ? "video" : type === "application/pdf" ? "document" : type === "image/gif" ? "gif" : "image", use: "Pass public_url in the media list of post_create." });
}

const [tool, ...rest] = process.argv.slice(2);
if (!tool || tool === "help" || tool === "--help") fail("usage", "node postsagent.mjs <tool> ['<json arguments>'] | <tool> --file arguments.json | upload <file> | tools");
if (tool === "tools") out({ tools: TOOLS });
if (!KEY) fail("unauthorized", "POSTSAGENT_API_KEY is not set. Create a key at https://postsagent.com/dashboard/agent and save it in that environment variable.");

if (tool === "upload") {
  if (!rest[0]) fail("usage", "node postsagent.mjs upload <path to an image or video>");
  await upload(rest[0]);
} else {
  let args = {};
  try {
    if (rest[0] === "--file") args = JSON.parse(await readFile(rest[1], "utf8"));
    else if (rest.length) args = JSON.parse(rest.join(" "));
  } catch (e) {
    fail("invalid_arguments", `The arguments are not valid JSON: ${e.message}`);
  }
  const r = await call(tool, args);
  out(r.body, r.ok ? 0 : 1);
}
