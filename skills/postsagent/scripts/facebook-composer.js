/*
  PostsAgent: page script for staging a post in the Facebook post composer.

  Run this whole file once as page script in the Facebook tab (the "run
  JavaScript in the page" tool of your browser control). It defines
  window.__paStage with three functions and returns the word "ready".

    __paStage.check()         what is open right now, as evidence to judge
    await __paStage.insert(t) puts the text t into the empty composer
    __paStage.read()          the text that is in the composer now

  It never clicks anything, never sends a key press, and never touches the
  Post button. It reads no cookies and sends nothing anywhere.
*/
(() => {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
  };
  const EDITOR = '[contenteditable="true"][role="textbox"]';
  const squash = (s) => String(s).replace(/\s+/g, " ").trim();
  const lines = (s) => String(s).split(/\n/).map((l) => l.trim()).filter(Boolean);

  /** The open composer dialog: a visible dialog that holds a text box. */
  function composer() {
    const dialogs = [...document.querySelectorAll('[role="dialog"]')].filter(visible);
    for (const d of dialogs) {
      const editor = [...d.querySelectorAll(EDITOR)].find(visible);
      if (editor) return { dialog: d, editor };
    }
    return null;
  }

  const hostOk = () => /(^|\.)facebook\.com$/.test(location.hostname);
  // A page on this computer, for trying the steps on a practice page.
  const practice = () => ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const inGroup = () => /\/groups\//.test(location.pathname);

  function check() {
    const c = composer();
    const out = {
      address: location.origin + location.pathname,
      on_facebook: hostOk(),
      group_in_address: inGroup(),
      composer_open: !!c,
    };
    if (!c) return { ...out, ok_to_insert: false, why: "No composer is open. Click the box at the top of the feed first." };
    const controls = [...c.dialog.querySelectorAll('[role="button"], button, [aria-label]')]
      .filter(visible)
      .map((el) => squash(el.getAttribute("aria-label") || el.innerText || ""))
      .filter((t) => t && t.length <= 80);
    const empty = squash(c.editor.innerText) === "";
    const ok = (out.on_facebook || practice()) && !out.group_in_address && empty;
    return {
      ...out,
      composer_empty: empty,
      // The words shown in the composer's header: whose composer it is, the audience, and a group or Page name when there is one.
      composer_header: squash(c.dialog.innerText).slice(0, 300),
      controls: [...new Set(controls)].slice(0, 40),
      file_inputs: c.dialog.querySelectorAll('input[type="file"]').length,
      ok_to_insert: ok,
      why: ok
        ? "The address and the empty composer pass. You still have to see the user's own name and an audience selector (Public, Friends, Only me) in the composer, and no group or Page name."
        : !empty
          ? "The composer already has text in it. Do not add to it. Ask the user."
          : out.group_in_address
            ? "This address is a group. This is not the personal timeline."
            : "This page is not facebook.com.",
    };
  }

  function read() {
    const c = composer();
    return c ? c.editor.innerText.replace(/\u00a0/g, " ") : null;
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function caretInto(editor) {
    editor.focus();
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  }

  async function insert(text) {
    text = String(text ?? "").replace(/\r\n/g, "\n");
    if (!text.trim()) return { inserted: false, why: "There is no text to insert." };
    const c = composer();
    if (!c) return { inserted: false, why: "No composer is open." };
    if (!(hostOk() || practice())) return { inserted: false, why: "This page is not facebook.com." };
    if (inGroup()) return { inserted: false, why: "This address is a group, not the personal timeline." };
    if (squash(c.editor.innerText) !== "") return { inserted: false, why: "The composer already has text in it." };

    const done = (method) => {
      const now = read() ?? "";
      return {
        inserted: squash(now) === squash(text),
        method,
        lines_in_text: lines(text).length,
        lines_in_composer: lines(now).length,
        text_in_composer: now,
      };
    };

    // 1. One synthetic paste. The editor handles it the way it handles a real paste, blank lines included.
    caretInto(c.editor);
    const data = new DataTransfer();
    data.setData("text/plain", text);
    c.editor.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
    await wait(400);
    if (squash(read() ?? "") !== "") return done("paste");

    // 2. Nothing arrived: insert it one line at a time. insertParagraph is an editing command, not a key press.
    caretInto(c.editor);
    const parts = text.split("\n");
    for (let i = 0; i < parts.length; i++) {
      if (parts[i]) document.execCommand("insertText", false, parts[i]);
      if (i < parts.length - 1) document.execCommand("insertParagraph", false);
    }
    await wait(300);
    return done("insertText");
  }

  window.__paStage = { check, insert, read };
  return "ready";
})();
