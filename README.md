<p align="center">
  <a href="https://postsagent.com/?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=hero"><img src="assets/hero.webp" width="838" alt="PostsAgent agent skill. Your AI agent posts to every social network: X, LinkedIn, Instagram, Facebook, Threads, Bluesky, TikTok, YouTube, Pinterest and Google Business."></a>
</p>

<h3 align="center">The open source skill that lets your AI agent run your social accounts.</h3>
<p align="center">It finds what is going viral in your niche, searches six networks for any topic, publishes and schedules on ten,<br>then answers the comments and shows you what is working. One small script. No packages to install.</p>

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
  <img alt="60 tools" src="https://img.shields.io/badge/Tools-60-4fa9ff?style=flat-square">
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

The skill teaches your agent 60 actions and what each one costs. Your agent checks each post against the network's rules and tells you the cost before anything goes out.

### One skill, six jobs

| Job | What your agent does | Tools |
| --- | --- | :---: |
| **Find what to post** | Reads the posts that went viral in your niche this week. Each one comes with its hook, its numbers, why it worked, an angle for your own post and a screenshot. | 1 |
| **Search any topic** | Searches public posts live on TikTok, Instagram, YouTube, LinkedIn, X and Threads, and returns the strongest ones with their numbers. | 1 |
| **Post** | Publishes, schedules and drafts on ten networks, and changes, retries or deletes a post. Sets what each network offers: Stories, trial reels, threads, polls, tags and the AI label. Every post is checked against the network's rules first. | 23 |
| **Reach a personal profile** | Fills the post box on a personal Facebook timeline in your own browser, where no API can post. You press Post. | 3 |
| **Answer** | Reads and answers comments on six networks, direct messages on Instagram and X, and Google Business reviews. Sends a direct message when an Instagram comment has your keyword. | 16 |
| **See what is working** | Results for each post, an account's posts ranked by a number you pick, follower counts, Instagram audience data and Google Business numbers. | 8 |

Eight more tools cover accounts, credits, prices and the activity feed. That is 60 in all, the same 60 the MCP server runs.

## Know what to post

**Weekly trends.** Every week PostsAgent collects the posts that went viral in seven niches: AI and tech, marketing and social media, small business and startups, real estate, health and fitness, personal finance, and self-improvement and productivity. Your agent reads the list for your niche, shows you two or three that fit, and writes an original post that uses the same idea. It never copies the words.

Each post in a list has:

- the hook, which is the first thing said, shown on screen or written, and which of those it is
- the views, likes, comments, shares and saves read on the post's page
- why it worked, and an angle for a post of your own
- the link and a screenshot, so you can check it against the live post

A niche's list costs 1 credit, and the free starting credits cover it.

**Live search.** When your topic is not in the weekly lists, your agent searches public posts on TikTok, Instagram, YouTube, LinkedIn, X or Threads for any phrase, for this week, this month or any time. It gets back the strongest posts with their opening text, author, link and numbers. A search costs 2 credits, and nothing when it finds no posts. Live search comes with a [paid plan](https://postsagent.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=search-plans).

## Post to a personal Facebook profile

Facebook has no API for personal profiles, so posting tools stop at Pages. This skill goes the rest of the way to the timeline.

Say "put this on my personal Facebook profile" and the agent opens Facebook in the browser where you are already signed in. It clicks the post box on the timeline and puts in the text and the image. Then it shows you a screenshot of the finished post. You check it and press Post (on some accounts the button says Next first).

- Before it adds a word, the agent checks that the open composer is the personal timeline. It refuses a group composer or a Page composer.
- You stay signed in the way you already are. The agent never sees a password.
- A profile post costs 0 credits.
- Facebook's terms restrict automated activity on personal accounts, so keep it to posts you would write yourself, at the pace you would post them.
- In an agent app with no browser control, the agent hands over the final text and the image, ready to paste.

## See what is working

Your agent reads the results of what you posted and tells you which posts to repeat.

| Ask for | What comes back |
| --- | --- |
| One post's results | Impressions, reach, likes, comments, shares, saves, clicks and views, in total and for each network. |
| An account's posts, ranked | Every post in a date range with its numbers, sorted by likes, comments, impressions, views, shares, saves, clicks or engagement. |
| Follower count | The current count on Facebook, Instagram, LinkedIn company pages, YouTube, Pinterest and Bluesky. |
| Instagram account numbers | Reach, views, accounts engaged and interactions, for a range of up to 90 days. |
| Instagram audience | The age, city, country and gender of your followers. |

Each of these costs 1 credit and comes with a paid plan. Your [dashboard](https://postsagent.com/dashboard/analytics) also charts every connected account over time: followers, engagement rate, and the likes, comments and views a post gets.

## Install in two steps

**1. Get a key.** Create a free account at [postsagent.com](https://postsagent.com/login?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=install-key), connect your social accounts in the browser, and create an API key. A new account starts with 25 credits and room for 3 accounts. No card.

**2. Tell your agent.** Paste this line into your agent app:

```text
Install the PostsAgent skill from https://github.com/markfulton/postsagent-skill and follow its INSTALL.md.
```

Your agent copies the skill into place and shows you where the key goes. The key lives in a setting on your machine named `POSTSAGENT_API_KEY`. It never goes in the chat.

Ready on Claude Code, Codex, Cursor, Antigravity, OpenClaw, Hermes, OpenCode, Grok Bot, Muse and any other agent app that reads the Agent Skills format.

## Things to ask

Find what to post:

- "What is going viral in marketing this week? Draft a post for us from the best one."
- "Show me this week's real estate posts that went viral on TikTok, with their hooks."
- "Search TikTok for home workout posts from this week. What do the top three have in common?"

Post it:

- "Post this to LinkedIn and X now: We shipped dark mode today."
- "Schedule these five posts for 9 AM each day next week on Threads and Bluesky."
- "Upload demo.mp4 and publish it to TikTok, Instagram and YouTube."

Answer and review:

- "Show me the comments on yesterday's LinkedIn post and draft a reply to each."
- "Rank last month's Instagram posts by engagement. What do the top three have in common?"
- "How did Tuesday's launch post do on each network?"
- "Who follows us on Instagram? Give me the age groups and the top cities."

## Networks

| Network | Publish, schedule, draft | Live search | Comments | Direct messages | Follower count |
| --- | :---: | :---: | :---: | :---: | :---: |
| X | ✓ | ✓ | ✓ | ✓ | |
| LinkedIn | ✓ | ✓ | ✓ | | ✓ |
| Instagram | ✓ | ✓ | ✓ | ✓ | ✓ |
| Facebook | ✓ | | ✓ | | ✓ |
| Threads | ✓ | ✓ | ✓ | | |
| Bluesky | ✓ | | | | ✓ |
| TikTok | ✓ | ✓ | | | |
| YouTube | ✓ | ✓ | ✓ | | ✓ |
| Pinterest | ✓ | | | | ✓ |
| Google Business | ✓ | | | | |

Post results cover impressions, reach, likes, comments, shares, saves, clicks and views, in total and for each network.

Posting, scheduling, drafts and the weekly trends work on every account. Live search, comments, direct messages, reviews, comment automations and results come with a [paid plan](https://postsagent.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=postsagent-skill&utm_content=networks-plans).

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

The MCP server and this skill run the same 60 tools. Use whichever your agent app handles best.

<details>
<summary><strong>All 60 tools</strong></summary>

<br>

| Job | Tools |
| --- | --- |
| Find what to post | `trends_list`, `search_posts` |
| Post | `post_options`, `post_validate`, `post_create`, `post_schedule`, `post_update`, `post_retry`, `post_edit`, `post_delete`, `post_get`, `posts_list`, `post_cancel` |
| Media and captions | `media_upload_url`, `media_upload_status`, `media_delete`, `image_create`, `caption_write` |
| Network lookups | `pinterest_boards`, `instagram_audio_search`, `tiktok_creator_info`, `linkedin_company_lookup`, `youtube_playlists`, `youtube_video_get`, `youtube_video_update` |
| Personal profile | `profile_post_stage`, `profile_post_update`, `profile_posts_list` |
| Comments | `comments_list`, `comment_reply`, `comment_hide`, `comment_delete` |
| Direct messages | `messages_list`, `messages_get`, `message_send` |
| Instagram comment automations | `comment_automations_list`, `comment_automation_posts`, `comment_automation_create`, `comment_automation_update`, `comment_automation_delete`, `comment_automation_runs` |
| Google Business reviews | `reviews_list`, `review_reply`, `review_reply_delete` |
| Results | `analytics_post`, `analytics_posts`, `analytics_followers`, `network_posts_list`, `instagram_insights`, `instagram_demographics`, `google_business_performance`, `google_business_keywords` |
| Accounts and credits | `whoami`, `accounts_list`, `accounts_connect`, `accounts_disconnect`, `credits_balance`, `credits_buy`, `pricing`, `activity_list` |

</details>

## Use Claude? There is a plugin

The PostsAgent plugin is in Claude's plugin directory. It connects the MCP server and adds four skills. To add it from this repository in Claude Code instead, send Claude these two lines:

```
/plugin marketplace add markfulton/postsagent-skill
/plugin install postsagent@postsagent
```

## What is in this repository

| Path | What it is |
| --- | --- |
| [`skills/postsagent/SKILL.md`](skills/postsagent/SKILL.md) | The skill: every tool, what it costs, the rules that matter and how to read an error. |
| [`skills/postsagent/scripts/postsagent.mjs`](skills/postsagent/scripts/postsagent.mjs) | One file that calls the PostsAgent REST API. Node 18 or newer, no dependencies. Read it in two minutes. |
| [`skills/postsagent/references/facebook-profile-staging.md`](skills/postsagent/references/facebook-profile-staging.md) | The steps your agent follows to fill the post box on a personal Facebook timeline. |
| [`skills/postsagent/scripts/facebook-composer.js`](skills/postsagent/scripts/facebook-composer.js) | The page script for those steps. It checks the composer and inserts the text. It clicks nothing and sends nothing anywhere. |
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
