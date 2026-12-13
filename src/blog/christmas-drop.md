---
title: "Is This Anything? Software, Games, Stuff 2026"
layout: blog.liquid
date: 2026-12-13
tags:
  - post
description: yes
---

Hello and happy holidays to all who celebrate.

Seeing as it is the gift giving season, I would like to present all of my various projects that I've done but have not exactly published for whatever reason. Most of these are heavily programmed with LLMs or tools that are basically just for myself. Some of them I still use, some of them not so much. But maybe there's something here you will get a kick out of, and if you're a recruiter checking out my website, maybe there's something here that will say "We should hire this one!".

# Prototoy

I created this app over the summer. It's just a little GUI and some bootstrapping for using with an agentic coding tool (I think by default it gives the command for Claude Code in its workspace folder, but you can just edit that command with your harness of choice). It's designed to quickly get up and running with clickable prototypes of mobile screens. You can also record .gifs and take screenshots to share with others. You will be the coolest person in slack when you convert your figma design to a fully realized live prototype and send a gif of it to your team! (It's true I've done this before).

![The Prototoy window: a sidebar of art assets and screens next to a phone preview, with Reset, Screenshot, Record and Open in Claude Code buttons](./media/christmas-drop/prototoy.png)

*Critics say...*  
*Slop: ★★★★★*  
*Fun: ★★★★☆*  
*Runs on: Mac, Linux*

<https://robog.net/spheres/prototoy/>

# Clarity

This was a little UX experiment in an always-on agent with the goal of using an affordable open weight model (DeepSeek) and allowing for self-hosting. It supports browser use, login storage, sub-agents, scheduling, emails, and preparing research documents. I think it's useful especially for things like checking upcoming movies, handling those one sentence back-and-forth scheduling time slot emails, and staying on top of your TODO list. The fundamental difference between the experience of Clarity and another always on agent app like Meta Muse, OAI Dots, or Claude Duet is that you start each day with a \<10 minute meeting where you go through everything you had in mind for the day. I found this to be way more useful than reading emails at the user, since more often than not I have a very specific priority list in my head that isn't entirely reflected in my various apps, so it's important to give it that context so it can do things that are actually useful and take something off of your plate. Honestly, I've since stopped using it since I've been a bit too busy to continue squashing bugs, but if you want to submit PRs they are always welcome! Even slop PRs are fine, the only thing about this app that was really done by hand was the icons/fonts/UI elements. Oh, also, you'll need to be able to self-host the backend, sorry I know that's kind of fussy, but the point is that this is an always on agent that you should be able to actually trust with sensitive information. It uses ZDR on OpenRouter (security experts debate whether that actually offers any protection, but it's better than nothing, maybe)?

![Three Clarity screens with sample data: an incoming call from Clarity, the morning meeting chat, and the Today page with a three step plan](./media/christmas-drop/clarity.png)

*Critics say...*  
*Slop: ★★★★☆*  
*Fun: ★☆☆☆☆ (it's mostly for scheduling)*  
*Runs on: Android, Linux homelab*

<https://github.com/robog-two/clarity/releases>

# Plop

I'm actually using Plop to write this post. It's pretty interesting, I just started it today, it's a minimalist word processor with one special feature. You can drop PDFs, ePUBs, or any other plain text files into the main window to be indexed with semantic search. As you type, it will pull related passages from the articles/books/etc. that you have attached, and put them in bubbles next to what you are currently typing. You can use this to easily find relevant quotes, check if your argument is consistent with the source material, and focus on writing first and easily fact-check after. It's pretty fun but I don't know if it's all that revolutionary, I am still in the early stages of developing the idea.

![The Plop window, a plain white page with the Plop logo hanging off the top right corner, showing the opening of this blog post](./media/christmas-drop/plop.png)

*Critics say...*  
*Slop: ★★★★☆*  
*Fun: ★★★☆☆*  
*Runs on: Mac only (sorry)*

<https://github.com/robog-two/plop/releases>

# Stack Game

I actually made this forever ago in Processing. Some time last year I ported it to p5.js, and a couple months back I added one of the tracks I made with p5.js to it. It's a clone of this old Ketchapp game where you have to time your presses to line up blocks in a stacking tower to see how high you can get. It's actually pretty fun and the code and music are 100% written by hand. I just don't usually do games on this website so it felt out of place. Bookmark it for a rainy day!

![A purple tower on a green background labeled 11 blocks, with the next block sliding in from the left](./media/christmas-drop/stack-game.png)

*Critics say...*  
*Slop: ☆☆☆☆☆*  
*Fun: ★★★★★*  
*Runs on: All things with browsers*

<https://robog.net/spheres/stack-game/>

# Mermaid Compiler Rust

I made this for my project in databases class (see previous blog post: <https://robog.net/blog/give-me-your-passwords/>) because I couldn't get the regular `mmdc` to run on my computer. So, instead, I had Claude Code loop for literally 2 weeks until it could match the output of `mmdc` using rust with minimal dependencies in a single binary. It is the `mmdc` that I currently have installed on my computer and I use it to build all of my diagrams. It's actually far more legit than I thought it would have been, I'm giving it 3/5 on the slop scale because even though I haven't looked at the code, the results truly speak for themselves. You can find screenshots on the GitHub page (I wrote the readme because slop readmes are like evil).

![Six diagrams rendered by the Rust mmdc: a flowchart, sequence diagram, entity relationship diagram, Gantt chart, mind map and Sankey diagram](./media/christmas-drop/mermaid-gallery.png)

*Critics say...*  
*Slop: ★★★☆☆*  
*Fun: ★★★★★ (If you don't see how a diagramming tool can be fun just try it with `watch -n 1` and do some live diagram editing on an airplane...it's oddly satisfying)*  
*Runs on: All things with rust compilers*

<https://github.com/robog-two/mermaid-compiler-rust>

# YouTube as Articles Extension

I wanted to stop watching so much YouTube all of the time but blocking it doesn't really work for me because there's just so much great stuff on there. I wanted a way to be able to spend less time with it while still absorbing the information from my favorite channels. I realized that I really just wanted to consume YouTube like my favorite news websites, especially because I can skim through things faster as text and browse in public without headphones. I created this extension which I somehow got approved on the firefox addons page! It uses transcripts, keyword filters for different topics (like, "Science" or "Food"), and a paragraph splitting heuristic that makes things easier to read. It works on Desktop and mobile but it doesn't really work on mobile if I'm being honest, because the videos sometimes still play in the background (if you're using uBlock origin you can just block googlevideo.com to fix this) and it also doesn't have the newer homepage layout that you can see on desktop (but you can just go into desktop mode and back to get that). I honestly use this on both my phone and my desktop and it has been very effective at cutting my video time without that intense FOMO.

![A YouTube video shown as an article, with a Technology label, headline, byline, 3 min read estimate and paragraphs of transcript](./media/christmas-drop/yt-as-article.png)

*Critics say...*  
*Slop: ★★★★★*  
*Fun: ★☆☆☆☆ (It's not supposed to be fun, but it is a little cute if I'm being honest)*  
*Runs on: Firefox, Firefox for Android*

<https://addons.mozilla.org/en-US/firefox/addon/yt-as-article/>

# Budgetinator

When I became club treasurer for a student org at Ithaca College, I actually vomited when I saw the old messy spreadsheet that you are supposed to fill out. I basically just put it into Claude and was like, "make app". (Okay, my prompt was a little more advanced than that, it uses Jetpack Compose Multiplatform from JetBrains, a functional core imperative shell architecture, Material 3, and I had to get an Apple developer cert and get it notarized). It's definitely not extensively tested, but so far I have really loved it for just quickly going through and popping out budget requests. If you're at Ithaca College in a club you should email me with your student email and I'll send you the download link.

![The Budget items step in Budgetinator with sample items for a movie night and a running total of $184.00](./media/christmas-drop/budgetinator-items.png)

*Critics say...*  
*Slop: ★★★★★*  
*Fun: ★★☆☆☆*  
*Runs on: Mac*

Reach out with your student email

# Ozymandias Sweeper

I made this as a creative project for my AP Literature class about 2.5 years ago when I was a high school senior. It's basically minesweeper, but it's styled to represent excavating artifacts of Ozymandias, from the Percy Bysshe Shelley poem.

![A partly cleared minesweeper board over a wireframe desert, with the timer at 3686 B.C.](./media/christmas-drop/ozymandias-sweeper.png)

*Critics say...*  
*Slop: ☆☆☆☆☆*  
*Fun: ★★★★☆*  
*Runs on: All things with browsers*

<https://old.robog.net/ozy/>

# Bonus Opinion

If you haven't already, you really should listen to Sting's 2026 album "The Night Watch," it's an acoustic take on some of his most famous songs. Pairs well with gruyere and kalamata olives.

Thanks for checking these out! As always feel free to email me with any bugs, issues, questions, or words of praise.

*Checked for accuracy and typos by Claude Opus 5.5.*