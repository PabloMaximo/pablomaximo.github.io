---
title: "The Fear of Freedom"
description: "On software engineering, artificial intelligence, and the uncomfortable consequences of getting what we wanted."
date: 2026-12-27
topic: "Software Engineering"
cover: "/art/the-perch.webp"
draft: false
---

We’ve spent a good part of our professional lives as software engineers trying to find ways to write less code. We created abstractions to avoid repeating ourselves. As programming languages became more sophisticated, we could distance ourselves from the underlying complexity of computers. We built frameworks to avoid solving the same problems over and over again.

We invested enormous amounts of engineering effort in making other engineering efforts unnecessary. We considered all of this progress. And yet, now that we can build software without having to write much of it ourselves, I find myself asking an uncomfortable question.

What exactly are we supposed to do now?

We talk a lot about productivity, the future of employment and the deterioration of technical skills. All of those discussions are worth having. I do wonder, though, how much of our discomfort comes from the possibility that we might actually get what we’ve spent decades asking for.

## The inconvenience of freedom

In 1941, Erich Fromm published *Escape from Freedom*. One of the questions he explored was why, under certain circumstances, we seem so willing to surrender the very freedom we’ve spent much of our history struggling to win.

Fromm distinguished between freedom *from* external constraints and the freedom *to* determine the course of our own lives. Gaining the first doesn’t guarantee the second. The structures that constrain us also give us certainty, and losing them leaves us responsible for things that used to be decided for us.

Limitations can be convenient. They reduce the number of possibilities we have to consider and, occasionally, offer perfectly reasonable explanations for why we’ve failed to achieve something. I think anyone who’s worked in software engineering for a while will recognize some variation of the following arguments.

*We don’t have enough engineering capacity.*\
*The implementation would be prohibitively expensive.*\
*We simply don’t have time to explore alternative solutions.*

I’ve made all three arguments myself, often with very good reason. But suppose, for a moment, that it used to take several weeks of engineering work to validate an idea and we can now do it in an afternoon.

What happens when we have the resources to pursue an opportunity and still fail to recognize it? Having fewer excuses comes at a psychological cost.

## A profession built around complexity

I enjoy writing software.

I enjoy spending an unreasonable amount of time understanding how something works. I enjoy the process of gradually developing a mental model of a complex system and eventually arriving at a solution that, in retrospect, seems almost embarrassingly obvious. I suspect the intellectual satisfaction of doing that is what drew many of us to this profession in the first place.

I’ve built much of my professional identity around my ability to understand and navigate complexity. I imagine I’m hardly alone in this.

We’ve built entire career ladders around the increasing complexity of the problems an engineer is capable of solving. We’ve designed elaborate interviews to assess that ability, and we’ve tied compensation to it.

If those skills become widely accessible, people have good reason to worry about their livelihoods. They have families to support and careers they’ve spent years building.

But suppose we could somehow guarantee that every software engineer would keep their job, with their compensation and working conditions intact. I suspect a good deal of the discomfort would remain.

It’s unsettling to watch a machine do in seconds something that took you years to learn. Particularly when you enjoyed being someone who knew how to do it.

One of the difficulties Fromm identified was that the structures that restricted what a person could do also gave them a sense of who they were. I occasionally wonder how much of my own professional identity I expected to preserve while actively working to eliminate the conditions under which I acquired it.

## The comfort of being told what to do

Throughout my career, both as an individual contributor and as an engineering manager, I’ve advocated for greater engineering autonomy. I want engineers to participate earlier in product discovery, understand the business problems they’re solving and have greater ownership over the outcomes of their work.

I’ve also come to appreciate how convenient it was to open a ticket and find out what we were supposed to do now. Someone had already decided that the problem was worth solving. In many cases, someone had even decided what the solution should look like.

If, six months later, we discovered that very few people used the feature, we could quite reasonably argue that we’d implemented exactly what we’d been asked to implement. I find myself thinking about how often we invoke our professional identities to draw a line around what we’re responsible for.

*I’m an engineer. That’s a product decision.*

We have good reasons for dividing responsibilities among people with different areas of expertise. But even when a decision isn’t mine to make, I’m still responsible for exercising my own judgment.

If I could have spent an afternoon investigating the assumption on which the entire feature depended, how comfortable would I be making that same argument six months later?

## Escaping freedom, again

I’m struck by how easily we can use artificial intelligence to surrender the very independence it gives us as software engineers.

Say you ask an AI agent to implement a feature. It examines the existing codebase and proposes an implementation strategy. By the time you sit down to review the changes, it’s also produced a comprehensive set of tests. You ask for a few changes and eventually approve the implementation.

At what point in that process did you develop your own understanding of the problem?

You may have understood it perfectly well before you started the conversation. Perhaps working through it with the agent helped you understand it better than you would have on your own. Or maybe the agent’s interpretation of the problem made enough sense to you that you adopted it without ever seriously considering whether it was correct.

That last possibility worries me more than the agent occasionally getting the implementation wrong. If we’re wrong about the problem, we can carry that mistake into both the implementation and the criteria we use to evaluate it. Everything can be internally consistent. We can do a thorough job of validating the wrong thing.

The agent can also explain its decisions. So we can find ourselves in the peculiar position of being able to justify, quite convincingly, a decision we never really made.

Fromm described a mechanism he called *automaton conformity*. We gradually adopt the patterns of thought and behavior expected of us, often while remaining convinced that those thoughts are our own. I wonder what he would have made of an authority that’s available twenty-four hours a day and can make an articulate case for almost anything, including our own misconceptions.

## Who gets to be free?

Being able to get more done doesn’t guarantee us any more freedom. If an engineer can accomplish in a day what previously required a week, who owns the remaining four days?

We’ve spent years trying to quantify engineering productivity, with varying degrees of success. I’d be genuinely surprised if artificial intelligence didn’t give us a whole new collection of things to measure. And since I’m occasionally the person deciding what to measure, I find it difficult to think about this exclusively from the perspective of the person being measured.

## The fear of other people’s freedom

I spend a good deal of time thinking about how to build more autonomous engineering teams. I want engineers to develop their own judgment and take responsibility for the consequences of their decisions.

I would also very much like them to make good decisions.

Preferably the ones I would have made myself.

I was working on a feature led by one of our engineers. I’d explicitly told them I was there to help and support them.

I disagreed with how they’d divided up the work. I kept most of those opinions to myself. I had, after all, just told them they were leading the initiative.

We went through user acceptance testing with zero reported bugs.

I find it amusing that, in telling this story, I felt compelled to include that last detail. Had we encountered several bugs during user acceptance testing, I would still have considered the experience successful.

What if those bugs had been a direct consequence of the very decisions I’d disagreed with?

Something about Fromm’s account of authoritarianism feels familiar here. He regarded both the desire to submit to an external authority and the desire to dominate another individual as expressions of the same need to escape freedom. The person exercising control can become dependent on having someone to control.

I don’t have much trouble advocating for autonomy when the people exercising it keep arriving at conclusions I agree with. How many times can you intervene before the organization learns that autonomy consists of correctly anticipating what you would have wanted them to do?

As engineers become capable of taking on larger projects independently, more can ride on any one person’s judgment. I can see how tempting it would be to introduce additional controls.

## What do we want to be free for?

I don’t know what software engineering will look like ten years from now. I do know that I still enjoy writing code. I’d be lying if I said it didn’t bother me to think I might spend less time doing something I’ve enjoyed for most of my professional life.

Fromm did have an answer to the question of what we might want to be free for. He associated positive freedom with what he called *spontaneous activity*, the expression of an individual’s personality in its entirety. He devoted particular attention to love and to work, understood in its creative capacity, as ways of connecting with the world while preserving our individuality.

I’m still unsure how far I’d take that argument. I do find myself getting excited about exploring ideas I’d previously dismissed because of the time or engineering capacity they would have required.

It’s also a little terrifying to realize how many of the things I’ve wanted to do might soon depend more on my willingness to pursue them than on my ability to pull them off. I’ve had plenty of time to imagine what I’d do if only I had the opportunity. I’m not sure how comfortable I’ll be finding out what I actually do once I have it.

What exactly are we supposed to do now?

It took me a while to notice the *supposed to*. Somewhere in that question is the assumption that someone else is going to tell me.

Perhaps we’ve spent so much time thinking about everything we wanted to be free from that we’ve given very little thought to what we wanted to be free for.
