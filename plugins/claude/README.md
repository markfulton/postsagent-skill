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

## What the server's tools can do in your name

These are the PostsAgent tools that send, publish, delete, pay or change access. They work on the accounts you connected.

- **Publish:** publish, schedule or draft a post, send a failed post again, and change the text of a published post on the networks that allow it. Change the details of a YouTube video, such as its title or who can see it.
- **Send:** write public comments and replies, answer Google Business reviews, and send direct messages. An Instagram comment automation keeps sending direct messages and public replies by itself until you pause or delete it.
- **Delete:** cancel a scheduled post or draft. Delete a published post, a comment, your reply to a review, a comment automation or an uploaded file. These deletions cannot be undone. It can also hide a comment and show it again.
- **Pay:** posts, replies, messages, results and made images use credits from your PostsAgent balance. To buy more credits, it gives you a checkout link and you pay on that page yourself. No tool charges your card.
- **Change access:** give you a link to connect a social account, and disconnect an account. You approve each new account on the network's own page.

Everything else only reads or prepares, such as listing your posts, reading comments, looking up results, uploading a file or checking a post before it goes out.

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
