---
name: review-results
description: Report how the user's social posts did with PostsAgent and what to do next. Use it when the user asks which posts worked, for a weekly or monthly social report, for a post's numbers, follower counts, Instagram reach and audience data, or how a Google Business location is doing.
---

# Review results

Results need a paid PostsAgent plan. If a tool answers `plan_required`, nothing was charged. Tell the user and stop. Each results call costs 1 credit, so say what you are about to read when it takes more than a few calls.

1. Call `accounts_list` and agree on the accounts and the date range. Default to the last 30 days.
2. For each account call `analytics_posts` with `from`, `to` and `sort_by`. Use `engagement` unless the user names a number they care about.
3. Show the three strongest and three weakest posts with their numbers and links.
4. Say what the strong ones have in common: the format, the first line, the subject, the day or the hour. Only name a pattern the numbers show. With fewer than about ten posts, say the sample is too small for a pattern.
5. Add `analytics_followers` for the follower count. For an Instagram professional account, `instagram_insights` gives reach and `instagram_demographics` gives the audience.
6. End with one or two things to try next, each tied to a number in the report. Offer to draft the first one with the `post` skill.

`analytics_post` gives one post in detail. `network_posts_list` lists an account's recent posts from the network itself, including the ones made in its own app.

For a Google Business location, `google_business_performance` gives views, calls, direction requests and website clicks, and `google_business_keywords` gives the words people searched for.

Networks report numbers late, some by up to 48 hours. Say so when a post is newer than that. When a network does not report a number, write "not reported" and never estimate it.
