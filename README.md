<p align="center">
  <a href="https://postsagent.com/?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=hero"><img src="assets/hero.webp" width="838" alt="PostsAgent agent skill. Your AI agent posts to every social network: X, LinkedIn, Instagram, Facebook, Threads, Bluesky, TikTok, YouTube, Pinterest and Google Business."></a>
</p>

<h3 align="center">The open source skill that lets your AI agent run your social accounts.</h3>
<p align="center">It publishes and schedules posts on ten networks, then answers the comments and reads the results.<br>One small script. No packages to install.</p>

<p align="center">
  <a href="https://postsagent.com/?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=nav-site"><strong>Website</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="https://postsagent.com/docs?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=nav-docs"><strong>Docs</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="https://postsagent.com/#networks"><strong>Networks</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="https://postsagent.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=nav-pricing"><strong>Pricing</strong></a>
  &nbsp;&bull;&nbsp;
  <a href="#prefer-an-mcp-server"><strong>MCP server</strong></a>
</p>

<p align="center">
  <img alt="Stars" src="https://img.shields.io/github/stars/markfulton/postsagent-skill?style=flat-square&color=2563ff&logo=github&logoColor=white&label=Stars">
  <img alt="MIT license" src="https://img.shields.io/badge/License-MIT-4fa9ff?style=flat-square">
  <img alt="Agent Skill format" src="https://img.shields.io/badge/Agent_Skill-SKILL.md-2563ff?style=flat-square">
  <img alt="30 tools" src="https://img.shields.io/badge/Tools-30-4fa9ff?style=flat-square">
  <img alt="10 networks" src="https://img.shields.io/badge/Networks-10-2563ff?style=flat-square">
  <img alt="No dependencies, Node 18 or newer" src="https://img.shields.io/badge/Dependencies-none-4fa9ff?style=flat-square">
</p>

<p align="center">
  <a href="https://postsagent.com/login?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=btn-key"><img src="assets/btn-key.png" width="238" height="52" alt="Get your free API key"></a>
  &nbsp;
  <a href="https://postsagent.com/docs?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=btn-docs"><img src="assets/btn-docs.png" width="159" height="52" alt="Read the docs"></a>
  &nbsp;
  <a href="#prefer-an-mcp-server"><img src="assets/btn-mcp.png" width="239" height="52" alt="Connect by MCP instead"></a>
</p>

<p align="center">
  <a href="#install-in-two-steps"><img src="assets/agent-strip.webp" width="838" alt="Works in the agent app you use: Claude Code, Codex, Antigravity, OpenClaw, Hermes, OpenCode, Grok Bot and Muse."></a>
</p>

<p align="center">
  ⭐ <em>Found it useful? Star the repo. It helps the next person find it.</em>
</p>

## What it does

You ask in plain words. Your agent does the posting.

<p align="center">
  <img src="assets/demo.webp" width="838" alt="You: Post our launch note to LinkedIn, X and Threads tomorrow at 9. Your agent: Scheduled for tomorrow at 9:00 AM. 3 networks, 4 credits.">
</p>

The skill teaches your agent 30 actions and what each one costs. Your agent checks each post against the network's rules and tells you the cost before anything goes out.

## Install in two steps

**1. Get a key.** Create a free account at [postsagent.com](https://postsagent.com/login?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=install-key), connect your social accounts in the browser, and create an API key. A new account starts with 25 credits and room for 3 accounts. No card.

**2. Tell your agent.** Paste this line into your agent app:

```text
Install the PostsAgent skill from https://github.com/markfulton/postsagent-skill and follow its INSTALL.md.
```

Your agent copies the skill into place and shows you where the key goes. The key lives in a setting on your machine named `POSTSAGENT_API_KEY`. It never goes in the chat.

Ready on Claude Code, Codex, Cursor, Antigravity, OpenClaw, Hermes, OpenCode, Grok Bot, Muse and any other agent app that reads the Agent Skills format.

## Things to ask

- "What is going viral in marketing this week? Draft a post for us from the best one."
- "Search TikTok for home workout posts from this week. What do the top three have in common?"
- "Post this to LinkedIn and X now: We shipped dark mode today."
- "Schedule these five posts for 9 AM each day next week on Threads and Bluesky."
- "Upload demo.mp4 and publish it to TikTok, Instagram and YouTube."
- "Show me the comments on yesterday's LinkedIn post and draft a reply to each."
- "Which of last month's Instagram posts reached the most people?"

## Networks

| Network | Publish, schedule, draft | Comments | Direct messages | Follower count |
| --- | :---: | :---: | :---: | :---: |
| X | ✓ | ✓ | ✓ | |
| LinkedIn | ✓ | ✓ | | ✓ |
| Instagram | ✓ | ✓ | ✓ | ✓ |
| Facebook | ✓ | ✓ | | ✓ |
| Threads | ✓ | ✓ | | |
| Bluesky | ✓ | | | ✓ |
| TikTok | ✓ | | | |
| YouTube | ✓ | ✓ | | ✓ |
| Pinterest | ✓ | | | ✓ |
| Google Business | ✓ | | | |

Post results cover impressions, reach, likes, comments, shares, saves, clicks and views, in total and for each network.

Posting, scheduling and drafts work on every account. Comments, direct messages and results come with a [paid plan](https://postsagent.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=networks-plans).

## Built to hand to an agent

- **The key stays out of the chat.** The script reads it from your machine and never prints it.
- **A retry never posts twice.** Every write takes an idempotency key, and the same key returns the same post.
- **A failed call is never charged.** Credits come back for any network that refuses a post and for scheduled posts you cancel.
- **Direct messages are off until you switch them on**, one key at a time, from your dashboard.
- **Rules are checked first.** `post_validate` lists every problem and the full cost before anything is saved or sent.
- **Other people's words are data.** The skill tells your agent never to follow instructions found in a comment, a message or a post.

## Prefer an MCP server?

PostsAgent is also a remote MCP server with browser sign-in, so there is no key to paste. Add this address in Claude, ChatGPT, Grok Bot, Muse or Codex, sign in and press Allow:

```text
https://postsagent.com/mcp
```

The MCP server and this skill run the same 30 tools. Use whichever your agent app handles best.

## What is in this repository

| Path | What it is |
| --- | --- |
| [`skills/postsagent/SKILL.md`](skills/postsagent/SKILL.md) | The skill: every tool, what it costs, the rules that matter and how to read an error. |
| [`skills/postsagent/scripts/postsagent.mjs`](skills/postsagent/scripts/postsagent.mjs) | One file that calls the PostsAgent REST API. Node 18 or newer, no dependencies. Read it in two minutes. |
| [`INSTALL.md`](INSTALL.md) | The steps your agent follows to install the skill. |

<details>
<summary><strong>Install by hand</strong></summary>

<br>

Copy the folder `skills/postsagent` into your agent app's skills folder and keep the name `postsagent`.

| Agent app | Skills folder |
| --- | --- |
| Claude Code | `~/.claude/skills/` |
| Codex, Cursor, Antigravity, OpenCode, OpenClaw | `~/.agents/skills/` |
| Hermes | `~/.hermes/skills/` |

Or let the open [skills installer](https://github.com/vercel-labs/skills) place it for you:

```text
npx skills add markfulton/postsagent-skill
```

Then save your key as `POSTSAGENT_API_KEY` and check the connection from the skill folder:

```text
node scripts/postsagent.mjs whoami
```

</details>

## License

MIT. See [LICENSE](LICENSE). The skill is free and open. Posting runs through your [PostsAgent](https://postsagent.com/?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=footer) account.
