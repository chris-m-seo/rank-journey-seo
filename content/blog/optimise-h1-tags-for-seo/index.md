---
title: "How to Write and Optimise H1 Tags for SEO"
seoTitle: "H1 Tags for SEO: Best Practices and Title Examples"
description: "What makes a good H1 tag for SEO? Learn techniques how to write one, what to avoid, and examples for your site."
pubDate: 2026-09-05
updatedDate: 2026-12-15
author: "Chris M"
type: guide
tags: ["seo"]
draft: false
thumbnail: "./h1-tags-for-seo.svg"
thumbnailAlt: "How to write and optimise H1 tags for SEO"
heroImage: "./how-to-write-and-optimise-h1-tags-for-seo.svg"
heroImageAlt: "How to write and optimise H1 tags for SEO"
infographic: "./how-to-write-and-optimise-h1-tags-for-seo-infographic.svg"
infographicAlt: "How to write and optimise H1 tags for SEO"
---

## Introduction

It sucks working hard to create a new landing page full of your best content, only to see the page fail to get traffic. 

Something that can help bring more visitors to your site is having an optimised H1 tag.

An H1 tag for SEO doesn’t mean a lot to most people. But to search engines, they are an important part of your landing page.

Having a clear and well written H1 helps search engines understand the topic of the page. A good H1 also assures readers they are in the right place.

In this article, you will learn what to avoid, as well as what to do when creating your H1 tags.

You will also learn how to research and write your own search engine optimised page H1 headers, using only competitor research and some investigative nuance.

**Side note:** I’ll flip between saying “tag” and “header” throughout this page, they’re interchangeable, and I mean the same thing.

## Is the H1 important for SEO?

Yes. It’s one of the clearest signals of what your page is about, though it is not a magic ranking button.

A good title tag can get people to click through from search results. Once they land on your page, the H1 confirms they’re in the right place. 

If you want to tighten the title and description side of things first, take a look at the page on [meta tags for SEO](https://www.rankjourneyseo.com/articles/meta-tags-for-seo/).

## What to avoid with SEO H1 tags

Let’s first cover what inspired this page.

I worked for a company on their SEO. One of the first things I did was run an audit on the site. 

The audit found that nearly all of the blog pages had multiple H1 headers.

I asked the design team why they made every header an H1. They looked at me blankly and asked, *“Isn’t that what you’re supposed to do?”*.

This is how most website owners and well-meaning designers publish a page. Choosing headers by style and not structure.

To understand why this isn’t best practice when it comes to SEO, I want you to imagine a book. 

Picture the front cover with the title written proudly on the front. It clearly tells you the subject of the book. You feel confident this book is on the exact topic you want to read. 

You flick through the pages until you find the first chapter. But when you get there, you find another book cover, with a different title. 

This title is kind of similar to the first, but not exactly the same. You question whether this book is what you’re looking for after all, and wonder, “Is the book about this or about that?”.

That’s what happens when a search engine finds multiple H1 headers on a page. The main topic appears diluted, with no real outline, and loses some of its relevance. 

Search engines don’t necessarily penalise you for having multiple H1 headers, and in some rare cases it’s useful. But as a rule of thumb, give each page only one H1 header.

## What is an H1 tag

The H1 tag is the visible on-page heading you see at the top of the page (so for this page it’s “How to Write and Optimise H1 Tags for SEO”). It tells the reader what the topic is about.

On your CMS (Content Management System), you will likely see a text box called “Page Title”, or “SEO Title”, or something similar. 

It’s important to know that the H1 header and the title tag are not the same thing.

The title tag lives in your landing page’s HTML head section, and you won’t see it on your page. 

The title tag is what you see in your browser tab, and it’s also the blue link headline that appears on a search engine results page (referred to as a “SERP”).   

The title tag in your landing code looks like this:

```html
<title>Title here</title>
```

On your landing page, in the HTML code, the H1 tag looks like this:

```html
<h1>Heading here</h1>
``` 

They can use similar wording or phrases when you write them, in fact, it’s a good idea to use your target keyword in both, but they are two different elements doing two different things.

When you edit your page, make sure you check:

* **The Page Title / SEO Title text box:** This controls the browser tab text and search link text.  
* **The header at the top of your page:** This should be the one and only H1 header on your page.

Once you have added your H1 header, make sure to use H2s and H3s for the rest of your page underneath.

Don’t assume that your CMS has added an H1 header to your page because you have added a page title. Some themes will copy the page title into the H1, while others will leave you with a title tag and no H1.

### Duplicate H1 headers

Avoid using the same H1 header on two separate pages. 

Because the H1 header highlights the page topic, having two URLs with the same H1 tells search engines that both pages are about the same thing. (And hopefully they're not.)

If the content on the two pages heavily overlaps, then search engines may decide to pick only one of them to rank. Or even worse, use neither.

It isn’t a “duplicate penalty” as such, it’s more about clarity. 

If one H1 could work unchanged on both pages, then you should combine the two pages into one. Or better yet, give each page a tighter angle and a unique H1 header.

### Keyword Stuffing

We’re not in 2010 anymore. (And it wasn’t great then.)

Don’t stuff your H1 header with keywords. If your page topic is about air fryer recipes, that’s all you need to say, with a little context added for clarity. 

Something like: *“11 Easy Air Fryer Recipes for Quick Weeknight Meals”*.

Don’t cram keywords into your H1, and make it say something like: “The Best Air Fryer Recipes Ever! These Air Fryer Recipes are so Good, They Put all Other Air Fryer Recipes to Shame.” (That’s awful to write even as a joke.)

Keep your H1 length to a short sentence, add your target keyword naturally, and you're close to a solid header.

## How to set up an H1 tag for SEO

In the main body area of your page editor (where the bulk of your written text goes, like what you’re reading right now!), you will see options to format text into headers, usually a button labelled “headings”. 

Simply highlight the text you want to use as the on-page header, and select H1 on the list of choices.

Usually, on the far right of the same row where you find “Headings”, you will find a button called “Source Code”.

When you click this button, the text will change and display the HTML version of your content. 

Here, you will see things like your paragraph HTML tags (`<p></p>`), like so:

```html
<p>Text goes between the tags here</p>
```

You’ll find similar for additional heading tags, like H2, H3, eg:

```html
<h2>Header here</h2>
```

(swapping h2 for h3 to add H3 headers, and so on).

What you are checking for here in the source code is that the text you highlighted and made your ‘Heading 1’ now has H1 tags either side of the text. I.e:

```html
<h1>Header Here</h1>
```

Going deep into HTML is beyond the scope of this page. But remember, one H1 header at the top of your page is all you need to optimise your content for relevance, clarity and page hierarchy (i.e. most to least important page sections). 

Sticking to one H1 header, then using H2s and H3s afterwards is considered SEO best practice.

## H1 tag examples for SEO

Seeing a few before-and-afters usually makes best practices click faster than another list of do’s and don’ts. The below are some H1 examples for different pages you may have on your website.

### Homepage H1 example

* **Before:** Welcome  
* **After:** Runners Journal: Practical Running Guides and Tips

The good version tells the reader and the search engine what the website offers. 

The main theme is obvious to both, and you have a degree of confidence about what you will find when you click through to the site. 

There is also more in terms of keywords in the good example for search engines to use and know when to show your website in search results.

### Blog post H1 example

**Before:** Air Fryer Recipes  
**After:** 11 Easy Air Fryer Recipes for Quick Weeknight Meals

The longer version still reads like a normal heading, but it adds the context and benefit (Quick Weeknight Meals) that people are searching for.

**Before:** Running Tips  
**After:** 3 Running Workouts to Build Your VO2 Max

Same idea again. The good version is specific enough that you know exactly what the page will cover when you click through.

### Product or category page H1 example

**Before:** Footwear  
**After:** Men’s Waterproof Walking Boots

In my experience, long-tail keywords (4 words and over) are better for product/category pages.  

The keyword “walking boots” could be an informational intent search, or transactional. 

Searchers could be looking for walking boot reviews and guides, or a reputable place to buy. 

The fact is, it’s hard to know. And short-tail keywords are usually extremely competitive to rank for.

On the other hand, when someone types in “Men’s Waterproof Walking Boots”, that’s a searcher who is further down the funnel, knows what they want, and is starting to look for a place to purchase. 

A search term like this is typically someone comparing products or looking for somewhere to buy. These are search terms you want your commercial/transactional pages to rank for. 

## How to write an H1

So we’ve established that you only need one H1 header for your page. We’ve also covered some do’s and don’ts, and looked at some SEO H1 examples. Great.

But how exactly do you write a search engine optimised H1 header?

I’ll use this article as an example to explain my process for optimising header tags for SEO.

First, I saw a need for a page to be written explaining how to optimise H1 headers. 

If there is a need for a page, there are almost certainly people searching for answers online. 

So what are they searching for? 

What questions do they ask search engines or AI to get the information they need? 

The initial answer to get the ball rolling is, what would you type into a search engine if you were looking for answers?

To begin my research for this page I entered, “How do I optimise an H1 tag for SEO?”

If there are already pages that exist for your topic that answer the very question you’re thinking of creating content for, that's good. It means there is demand out there for what you’re thinking of writing.

Next, read the titles and pages that your competition has written. This gives you a feel for what they cover on their pages. 

Chances are it’s exactly what your audience wants, and there’s a reason they show up high in the search results.

By analysing what your competition has written on their page, you find the topics that readers want to know.

Let’s say that during my initial search, “How do I optimise an H1 tag for SEO?”, I notice there are results on page 1 using that query for their headers. 

But, the first three positions go a bit deeper, and have the title, “How to write and keyword optimise an H1 tag for SEO.”

My original search didn’t mention anything about keywords. But it appears on the pages that rank in the first three spots. So it must be an important factor. 

This is something you should take into consideration when writing your header tags.

Just make sure you have thorough on-page content to back up your H1. 

Don’t add something to your H1 tag purely to rank higher if you don’t have the content on your page to back it up. 

Search engines are clever, and won’t hesitate to disregard your page if they suspect you are trying to game the system.

After reading the header examples from your competitor research, you will now be in a solid place to create your SEO H1 header.

Let’s say you have some ideas for your new page header, and you have a first draft that you’re happy with. Something like, “H1 Tags: How to Write and Optimise Your H1 for Maximum Traffic”. 

How do you know if that is a suitable header in order to compete with the pages you found during your research?

A good place to start is entering your new H1 header into a search engine and analysing the search results you get.

If you see the same or similar pages that appeared during your research for your new H1, then you're in the right ballpark with your header. 

That does not mean your header will rank straight out of the box. It means the H1 header you wrote maps to the topic of your page, and that you’re off to a good start. 

Continue to tighten your H1 header until you’re happy with what you’ve written, and it’s specific to your page. Then, write the body copy so it delivers the promise your heading has made.

## How to check your H1 tag

Once you’ve written your H1 and published your page, it’s worth double-checking the header is correct and set up exactly as you wanted.

Some good ways to check your H1 header:

* Right-click the page and choose “View Page Source”, then search for `<h1>`. You’ll see the exact heading (and whether there’s more than one).  
* Use a free SEO browser extension that shows the heading structure on the page (a good starting point is the Detailed SEO Extension for Chrome).  
* Run a quick crawl with [Screaming Frog](https://www.screamingfrog.co.uk/seo-spider/) (the free version covers up to 500 URLs) and look at the H1 column. Screaming Frog is a great SEO tool, and is something I’d recommend taking some time to get comfortable using for your site to find issues and make improvements.

Any of those will tell you in seconds whether the page has a clear single H1.

## Key takeaways

Things to remember for your next landing page:

* Only use one H1 header on each landing page on your site.  
* Use H2s, H3s, etc thereafter for clarity and page structure.  
* Don’t use the same H1 on two different URLs.  
* Do not keyword stuff your H1 or make it longer than a short sentence.  
* The title tag and the H1 tag are not the same thing.  
* To create your SEO header, start with what you would search to find the answer.  
* Research your competitors and read their headers and pages to understand what is currently working.  
* Brainstorm and create your own H1 header taking inspiration from top performing pages.  
* Enter your new H1 header in a search engine and check for similar pages that you saw during your research.

## Final Words

Armed with the information in this article, you are now ready to start writing H1 headers that please both your audience and search engines. 

You don’t need expensive tools and subscriptions to get there. All you need is a little empathy and some investigative work. 

Soon, you will be well on your way to satisfying both people and spiders with your H1 headers.

If you enjoyed this page then [follow Rank Journey SEO on X](https://x.com/RankJourneySEO) for more SEO news, guidance, and to be notified when I release more educational content.

<figure class="infographic">
	<img
		src="/media/optimise-h1-tags-for-seo/how-to-write-and-optimise-h1-tags-for-seo-infographic.svg"
		alt="How to write and optimise H1 tags for SEO"
		width="1600"
		height="2000"
		loading="lazy"
	/>
</figure>

**About the author**

*Chris is a search engine optimisation expert who has worked with businesses to grow the organic performance of their site. Chris is the founder and main contributor for Rank Journey SEO. As well as traditional SEO, Chris specialises in creating advanced SEO workflows that drive efficiency and organic page performance.*

**Disclaimer:** *This article is for general education only. It is not professional advice for your website, business, or campaign, and it is not a personal recommendation to implement any tactic on a specific site. Search engines change how they crawl, index, and rank pages. What is accurate at the time of writing may not stay accurate. Results depend on your site, your market, your competition, and how the work is carried out. Nothing on this page is a promise or guarantee of traffic, rankings, revenue, or any other outcome. You are responsible for checking the advice against your own pages, your platform, and current search guidance before you use it. Rank Journey SEO and the author accept no liability for loss or damage arising from use of, or reliance on, this content. If you need advice for a particular site, speak to someone who can review that site directly.*
