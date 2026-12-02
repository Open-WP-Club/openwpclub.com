---
title: "How to Add llms.txt to WordPress (Free, in 5 Minutes)"
description: "A friendly guide to adding an llms.txt file and Markdown versions of your pages to WordPress with our free, open-source plugin."
date: 2026-12-02
author: "Open WP Club"
tags: ["guide", "wordpress", "open-source"]
---

AI assistants and search tools are reading the web more and more, and they read it best as clean text. That is the idea behind `llms.txt`: a small file at the root of your site that tells language models what your site is about and where your most useful content lives. Think of it as a friendly table of contents for machines.

Good news: you don't need to write it by hand. Here's how to get one on your WordPress site with [LLMs Txt For WP](/plugins/llms-txt-for-wp/), our free, open-source plugin.

## What is llms.txt?

`llms.txt` is a plain Markdown file served at `https://yoursite.com/llms.txt`. It follows the [llms.txt specification](https://llmstxt.org/) and usually contains:

- Your site name and a short description
- Sections (for example posts, pages or products) with links to your content
- Optional one-line descriptions next to each link

It is not a replacement for your sitemap or `robots.txt`. It is an extra, easy-to-read summary that AI tools can use.

## What you need

- WordPress 6.4 or higher
- PHP 8.2 or higher
- Composer, to install the plugin's dependencies

## Install the plugin

1. [Download the plugin](/plugins/llms-txt-for-wp/) and upload it to `/wp-content/plugins/`.
2. In the plugin folder, run `composer install --no-dev`.
3. Activate it from the **Plugins** menu.
4. Open **Settings > LLMs.txt** to configure it.

That's it. Visit `https://yoursite.com/llms.txt` and you should see your file.

## Choose what goes in

Under **Settings > LLMs.txt** you can decide:

- **Post types:** which content to include, such as posts, pages or custom types.
- **Taxonomies:** which categories or tags should become sections.
- **Posts per type:** a limit, so the file stays short and useful.
- **Link descriptions:** short text next to each link.
- **Custom header and description:** override your site title and tagline.
- **Cache duration:** how long generated content is kept.

## Better descriptions with your SEO plugin

For each link, the plugin looks for a description in order: the meta description from Yoast SEO, Rank Math or All in One SEO first, then the post excerpt. So if your meta descriptions are already good, your `llms.txt` will be too. If you use Rank Math, our [Rank Math Automation WP](/plugins/rank-math-automation-wp/) plugin can help you fill in missing ones in bulk.

## Markdown versions of every page

The plugin also gives you a Markdown version of any post or page. Add `.md` to the URL:

```
https://yoursite.com/sample-page.md
```

Or send a request with the `Accept: text/markdown` header. It can include Advanced Custom Fields data and custom taxonomies too.

## A quick checklist

- [ ] `https://yoursite.com/llms.txt` loads
- [ ] The sections match what you want to share
- [ ] A few `.md` pages look right
- [ ] Your SEO meta descriptions are filled in

## Why this is free

Like everything we build, this plugin has no premium tier and nothing is locked away. You can read the code, change it and use it on as many sites as you like. If you find a bug or have an idea, open an issue on [GitHub](https://github.com/Open-WP-Club/llms-txt-for-wp/issues). We'd love to hear how it works for you.
