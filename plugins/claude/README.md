# PostsAgent for Claude

Ask Claude to post, and it goes out on ten social networks: X, LinkedIn, Instagram, Facebook, Threads, Bluesky, TikTok, YouTube, Pinterest and Google Business.

This plugin connects Claude to the PostsAgent server and adds four skills.

| Skill | What it does |
| --- | --- |
| `post` | Writes, checks, schedules and publishes a post, or saves a draft. Sets the AI label, trial reels, Stories and threads. Changes, retries or deletes a post. |
| `find-ideas` | Reads this week's viral posts in your niche and turns one idea into your own post. |
| `answer-comments` | Finds the comments and Google Business reviews that need an answer and drafts the replies. Sets up Instagram comment automations. |
| `review-results` | Shows which posts worked and what to try next. |

## Set up

1. Install the plugin. In Claude Code:
   ```
   /plugin marketplace add markfulton/postsagent-skill
   /plugin install postsagent@postsagent
   ```
2. Connect PostsAgent when Claude asks. Your browser opens, you sign in and press Allow. There is no key to paste.
3. Ask Claude to connect a social account. It gives you a link, and you approve the connection on that network's own page.

## Try it

- "Schedule this for LinkedIn and Threads tomorrow at 9 in the morning."
- "What is going viral in real estate this week? Write me a post from the best idea."
- "Which comments on my last Instagram post need an answer?"
- "Which of my LinkedIn posts worked this month?"

## What it needs

A PostsAgent account. A new account starts with 25 free credits and no card. One credit is one post to one network. X costs 2, or 10 with a link. Comments, reviews, comment automations, results and live search need a paid plan. Current prices are at https://postsagent.com/pricing.

## What it can and cannot do

- It acts only on the social accounts you connect, with the permissions you leave ticked when you press Allow.
- Direct messages are off unless you tick them. Instagram comment automations send direct messages, so they need the same tick.
- The skills show you a post or a reply before it goes out, unless you have already said exactly what to send.
- The plugin itself is text and one server address. It runs no program on your computer and stores nothing there.
- Your posts and media go to PostsAgent and the networks you choose. The privacy policy is at https://postsagent.com/privacy.
- To disconnect, open Your agent in the PostsAgent dashboard or remove the connection in Claude.

## Help

https://postsagent.com/support or support@postsagent.com

MIT license.
