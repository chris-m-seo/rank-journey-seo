---
title: "How to Use the AI Clicks Report in Google Search Console"
description: "GSC shows clicks from AI Overviews and AI Mode. Learn how to read the report, spot weak pages, and get more traffic from Google’s AI results."
pubDate: 2026-12-10
updatedDate: 2026-12-10
author: "Chris M"
type: guide
tags: ["seo"]
draft: false
thumbnail: "./ai-clicks-report-google-search-console.svg"
thumbnailAlt: "AI clicks in Google Search Console: how to read the report"
heroImage: "./how-to-use-the-ai-clicks-report-in-google-search-console.svg"
heroImageAlt: "How to use the AI clicks report in Google Search Console"
infographic: "./how-to-use-the-ai-clicks-report-in-google-search-console-infographic.svg"
infographicAlt: "Infographic: five takeaways for reading the AI clicks report in Google Search Console."
---

Your impressions in Search Console are going up, but clicks aren't following.

Sound familiar?

You've probably wondered whether Google's AI answers at the top of the page are to blame, and until now there was no proper way to check.

That changed on 1 December 2026, when Google [added AI clicks, click-through rate and query groups to Google Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights).

In this guide I'll explain what's new, show you where to look and what to write down, and translate Google's own advice into a short to-do list for a Shopify or WordPress site.

## What has Google added to Search Console?

For a while now, Search Console has shown how often your pages appear in Google's AI features. These are AI Overviews, the AI-written summary at the top of some results, and AI Mode, the chat-style search more akin to a typical AI / ChatGPT style interface.

The problem was that it only showed impressions, meaning how many times you were shown. It didn't show whether anyone clicked. This was kinda useful, but also not very useful at the same time.

Google has now added four things:

- **AI clicks and CTR.** The generative AI performance reports now show clicks and average click-through rate (CTR), which is the percentage of people who saw your link and clicked it. This covers Search results, which include AI Overviews and AI Mode, and Discover.
- **AI query groups.** The Insights report now groups the searches that showed your site in AI answers into topics.
- **Impression share.** For each query group, Google shows roughly how often AI answers for those searches included a link to you.
- **Social and video reporting.** If you've verified your YouTube, Instagram, TikTok or X account in Search Console, you can see how that content does in AI features too, and some accounts will see a combined "property group" view.

[Search Engine Land's write-up](https://searchengineland.com/google-search-console-adds-ai-click-data-query-groups-impression-share-more-503204) is a good summary if you want the news version.

## What do AI clicks, query groups and impression share mean?

### AI clicks and CTR

AI clicks and CTR is the number of people who clicked through to your site from an AI Overview or AI Mode answer.

If a Shopify candle shop shows up in 2,000 AI answers in a month and gets 40 clicks, its AI CTR is 2%.

You can toggle clicks, impressions and CTR above the chart and filter the data, just like in the main Performance report.

### Query groups

People type longer, more conversational questions into AI search, and lots of them are one of a kind. Think about how you personally use AI to give you an idea of what your customers ask to find your business.

Google says it [can't show those individual searches and still protect people's privacy](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), so it bundles similar ones together into query groups instead.

You'll see them in the Insights report, under "Queries leading to your site", on a new Generative AI features card. Groups are sorted into top, trending up and trending down.

For example, a plumber in Leeds might see a group about "boiler pressure dropping" rather than fifty slightly different questions about it.

### Impression share

Impression share is the percentage of AI answers for a query group that included at least one link to your site.

It's shown as a band, not an exact number: 0–20%, 20–40%, 40–60%, 60–80% or 80–100%. And it only appears for query groups with more than 100 impressions.

So if our plumber in Leeds saw "20–40%" next to "boiler pressure dropping", it means that for every five AI answers on that topic, they were linked in roughly one or two.

### A couple of things to keep in mind

The report groups AI Overviews and AI Mode together, so you're looking at AI search as a whole rather than each feature on its own.

Google also says that among sites with daily impressions in its AI features, half see a higher CTR from those features than from Search overall. That's Google's own figure and it hasn't been independently checked, so I would take that with a pinch of salt for now, and wouldn't measure yourself against it.

Query groups and impression share are also still [gradually rolling out to users](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights), so don't worry if you can't see them on your Google Search Console dashboard yet.

## How to check your AI Overviews clicks

Thankfully, you don't need to spend hours here tracking numbers instead of running your business. Twenty minutes once a month is plenty.

### Step 1: Open the generative AI performance report

In Google Search Console, find the generative AI features performance report and switch on clicks, impressions and CTR.

Set the date range to the last three months so one odd week doesn't throw you.

### Step 2: Look at the Pages table

This tells you which pages are being shown in AI answers and which ones are getting clicked.

**If you're on Shopify,** compare your product and collection pages with your blog posts. Shopping questions and "how do I …" questions behave very differently in AI answers, so it's worth knowing which kind of page is pulling its weight.

**If you're on WordPress,** compare your service pages with your blog posts in the same way. If you normally check Google Search Console through a plugin dashboard, I'd look in Search Console first for this, at least until you are sure the numbers are correct.

### Step 3: Open the Insights report

Scroll to "Queries leading to your site" and open the Generative AI features card, if you have it.

Note your top query groups and anything trending up.

### Step 4: Write it down

Keep a simple note each month, in a spreadsheet or something similar:

- AI clicks, impressions and CTR for the month
- Your top three pages in AI answers
- Your top three query groups and their impression share band
- Anything trending up or down

After three or four months you'll have a good picture of how your pages are performing in Google’s AI results.

## Google's five Search Console checks

On 2 December 2026 Google updated its [guide to optimising for generative AI features](https://developers.google.com/search/docs/appearance/ai-features) with five ways to use this data. Here's what each one means for a small business.

### 1. Look at your pages with a high CTR

Google says to study pages that get a relatively high click-through rate and see what you can learn from them.

In practice, open your best-performing page and ask what it does well. Does it answer the question straight away? Does it cover the follow-up questions people usually have? Use what you learn to improve your weaker pages.

### 2. Check which pages consistently get traffic

Use Compare mode to put this period next to the previous one and see which pages keep earning clicks and which ones spike and fade.

As an example, for a gift shop, Christmas pages spiking in December is normal. A core product page declining month after month is worth a closer look.

### 3. See what's trending up

Query groups that are trending up show what your audience is starting to ask about.

These are some of the best content ideas you'll get, because they come from people who already found you.

### 4. Check your impression share on topics that are important to your business

If your share is low for a topic that's central to what you sell, Google suggests checking whether your content is up to date or whether you need a page that answers the question properly.

A low share on a side topic doesn't matter much. Whereas a low share on your main service does.

### 5. Verify your social and video channels

If you post on YouTube, Instagram, TikTok or X, you can add those accounts to Search Console and see how your social media profiles show up in AI answers too.

## Do I need to change my website for AI search?

Probably less than you think or have been told.

Google's guide says that optimising for AI search is still SEO. You'll see terms like AEO (answer engine optimisation) and GEO (generative engine optimisation), but from [Google's point of view](https://developers.google.com/search/docs/appearance/ai-features) they're the same job.

Actionable insights from Google:

- **Non-commodity content.** That means something only you could write, such as your own experience, your own photos or your own prices, rather than a "7 tips" list anyone could produce.
- **Accurate, up-to-date pages.** Check your prices, opening hours and product details. If they're wrong, AI answers may repeat them.
- **Clear structure.** Short paragraphs and headings that match the questions people ask.
- **Real images and video** where they help.

There's one thing to avoid. It can be tempting to write a separate page for every version of a question. Google says doing that mainly to manipulate results breaks its scaled content abuse policy, and a pile of near-identical pages won't make your site better.

If your AI CTR is low on a page that's shown a lot in results, start with the basics. Your title and description still help people decide whether to click. You can read our page on [meta tags for SEO](https://www.rankjourneyseo.com/articles/meta-tags-for-seo/) to tighten them up across your website, with templates you can use and edit to get you started.

Once someone clicks through, your H1 has to reassure them they're in the right place, and our page on [how to optimise H1 tags](https://www.rankjourneyseo.com/articles/optimise-h1-tags-for-seo/) covers how you can do that.

## What not to panic about

If your site is small, you might see very little AI data, or no query groups at all. Impression share only shows for groups with more than 100 impressions, so that's normal.

One month of numbers isn't a trend. So give it a few months before you make any big changes to your site.

## Key takeaways

- Since 1 December 2026, Search Console shows clicks and CTR from AI Overviews and AI Mode.
- Query groups bundle similar AI searches into topics.
- Impression share is a band, not an exact figure, and only shows for groups with more than 100 impressions.
- AI Overviews and AI Mode are reported together.
- Google says optimising for AI search is still SEO.
- A few months of notes tell you more than a single month.

## Final words

For the first time, you can see whether Google's AI answers are actually sending you visitors.

That doesn't mean you need to rewrite your site. It means you can stop guessing, spot the pages and topics that are working, and spend your time where it counts.

Check it once a month, write down what you see, and let the numbers guide your next page.

Follow [Rank Journey SEO on X (@RankJourneySEO)](https://x.com/RankJourneySEO) for short, practical tips, and to keep up to date as search engines continue to roll out new reports and features.

<figure class="infographic">
	<img
		src="/media/google-search-console-ai-clicks/how-to-use-the-ai-clicks-report-in-google-search-console-infographic.svg"
		alt="Infographic: five takeaways for reading the AI clicks report in Google Search Console."
		width="1600"
		height="2000"
		loading="lazy"
	/>
</figure>

**About the author**

*Chris is a search engine optimisation expert who has worked with businesses to grow the organic performance of their site. Chris is the founder and main contributor for Rank Journey SEO. As well as traditional SEO, Chris specialises in creating advanced SEO workflows that drive efficiency and organic page performance.*

**Disclaimer:** *This article is for general education only. It is not professional advice for your website, business, or campaign, and it is not a personal recommendation to implement any tactic on a specific site. Search engines change how they crawl, index, and rank pages. What is accurate at the time of writing may not stay accurate. Results depend on your site, your market, your competition, and how the work is carried out. Nothing on this page is a promise or guarantee of traffic, rankings, revenue, or any other outcome. You are responsible for checking the advice against your own pages, your platform, and current search guidance before you use it. Rank Journey SEO and the author accept no liability for loss or damage arising from use of, or reliance on, this content.*
