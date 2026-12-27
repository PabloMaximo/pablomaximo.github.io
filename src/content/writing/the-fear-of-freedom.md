---
title: "The Fear of Freedom"
description: "On software engineering, artificial intelligence, and the uncomfortable consequences of getting what we wanted."
date: 2026-12-27
topic: "Software Engineering"
cover: "/art/the-opening.webp"
draft: false
---

There is something rather ironic about the current state of software engineering.

We have spent a considerable portion of our professional lives trying to find ways to write less code.

We created abstractions to avoid repeating ourselves. We developed increasingly sophisticated programming languages to distance ourselves from the underlying complexity of computers. We built frameworks to avoid solving the same problems over and over again. We invested enormous amounts of engineering effort into making other engineering efforts unnecessary.

We considered all of these things progress.

And yet, as we find ourselves capable of building software without having to personally write much of it, a rather uncomfortable question has emerged.

What exactly are we supposed to do now?

There are plenty of discussions about productivity, the future of employment and the deterioration of technical skills. All of them are worth having.

I do wonder, however, to what extent some of the discomfort we are experiencing comes from the possibility that we might actually get what we have spent decades asking for.

## The inconvenience of freedom

In 1941, Erich Fromm published *Escape from Freedom*, a book in which he explored what appears to be a contradictory aspect of human nature. Despite our historical struggle to emancipate ourselves from external authorities, under certain circumstances, we seem remarkably willing to surrender our individual freedom.

Fromm distinguished between two dimensions of freedom. The freedom from external constraints and the freedom to actively determine our own lives.

The distinction is important because achieving the former does not necessarily result in the latter.

The structures that constrain us also give us certainty, and losing them leaves us responsible for things that used to be decided for us.

There is a certain convenience in having limitations. They reduce the number of possibilities we have to consider and, occasionally, offer perfectly reasonable explanations for why we have failed to achieve something.

I think anyone who has worked in software engineering for a reasonable amount of time will recognize some variation of the following statements.

We don't have enough engineering capacity.

The implementation would be prohibitively expensive.

We simply don't have time to explore alternative solutions.

I have made all of these arguments myself, often with very good reasons.

But suppose, for a moment, that an idea that would have required several weeks of engineering effort can be sufficiently validated in an afternoon.

What happens when we have the resources to pursue an opportunity and still fail to recognize it?

There is a psychological cost to having fewer excuses.

## A profession built around complexity

I enjoy writing software.

I enjoy spending an unreasonable amount of time understanding how something works. I enjoy the process of gradually developing a mental model of a complex system and eventually arriving at a solution that, in retrospect, seems almost embarrassingly obvious.

There is an intellectual satisfaction in that process that I suspect is responsible for many of us choosing this profession in the first place.

A significant portion of my professional identity has been constructed around my ability to understand and navigate complexity.

I imagine I am hardly alone in this.

We have built entire career ladders around the increasing complexity of the problems an engineer is capable of solving. We have developed elaborate interview processes to evaluate those capabilities and established compensation structures around them.

There is an obvious economic dimension to the possibility of those capabilities becoming widely accessible. People have families to support and careers into which they have invested years of their lives.

But even if we could somehow guarantee that every software engineer would remain employed, with their compensation and working conditions intact, I suspect a significant amount of discomfort would remain.

There is something deeply unsettling about watching a machine accomplish in a matter of seconds something that took you years to learn how to do.

Particularly when you enjoyed being someone who knew how to do it.

One of the difficulties Fromm identified in the emancipation of the individual was that the structures that restricted what a person could do also provided them with an understanding of who they were.

I occasionally wonder how much of my own professional identity I expected to preserve while actively working towards eliminating the conditions under which I acquired it.

## The comfort of being told what to do

Throughout my career, both as an individual contributor and as an engineering manager, I have advocated for greater engineering autonomy.

I want engineers to participate earlier in product discovery, understand the business problems they are solving and have greater ownership over the outcomes of their work.

I have also come to appreciate how convenient it was to open a ticket and find out what we were supposed to do now.

Someone had already determined that the problem deserved to be solved. In many cases, someone had even determined what the solution should look like.

If, six months later, we discovered that very few people used the feature, we could quite reasonably argue that we implemented exactly what we were asked to implement.

I find myself thinking about how frequently we invoke our professional identities to establish the limits of our responsibility.

*I'm an engineer. That's a product decision.*

There are, of course, very good organizational reasons for distributing responsibilities among individuals with different areas of expertise.

But there is a meaningful difference between recognizing the limits of our authority and using those limits to absolve ourselves from exercising judgment.

If I could have spent an afternoon investigating the assumption on which the entire feature depended, how comfortable would I be making that same argument six months later?

## Escaping freedom, again

There is a particularly interesting contradiction in the way we are beginning to incorporate artificial intelligence into software development.

The same technology that expands our capacity to act independently provides us with an extraordinarily convenient mechanism for surrendering that independence.

Consider a relatively ordinary engineering problem.

You ask an AI agent to implement a feature. It examines the existing codebase and proposes an implementation strategy. By the time you sit down to review the changes, it has also produced a comprehensive set of tests.

You request some modifications and eventually approve the implementation.

At what point in that process did you develop your own understanding of the problem?

Perhaps you had already done so before opening the conversation. Perhaps the interaction with the agent helped you develop a better understanding than you would have arrived at independently.

Both are entirely plausible.

There is, however, a third possibility.

The agent provided you with a sufficiently coherent interpretation of the problem that you adopted it without ever seriously considering whether the interpretation itself was correct.

I find this possibility considerably more concerning than the occasional incorrect implementation.

A mistake in the conceptual framework through which we understand a problem can influence both the implementation and the criteria we subsequently use to evaluate the result.

Everything can be internally consistent.

We can be remarkably thorough in validating the wrong thing.

And because these systems are also quite capable of explaining their decisions, we can find ourselves in the peculiar position of being able to articulate a convincing justification for a decision we never meaningfully made.

Fromm described a mechanism he called *automaton conformity*, through which individuals gradually adopt the patterns of thought and behavior expected of them, often while retaining the conviction that those thoughts are entirely their own.

I wonder what he would have made of an authority that is available twenty-four hours a day and can produce a remarkably articulate argument in favor of almost anything.

Including our own misconceptions.

## Who gets to be free?

There is, of course, no guarantee that increasing our productive capabilities will result in greater individual freedom.

If an engineer can accomplish in a day what previously required a week, who owns the remaining four days?

We have spent years attempting to quantify engineering productivity, with varying degrees of success.

I would be genuinely surprised if artificial intelligence didn't introduce an entirely new collection of measurements into that conversation.

And as someone who is occasionally responsible for establishing some of those measurements, I find it difficult to discuss this exclusively from the perspective of the person being measured.

## The fear of other people's freedom

I spend a good deal of time thinking about how to build more autonomous engineering teams. I want engineers to develop their own judgment and take responsibility for the consequences of their decisions.

I would also very much like them to make good decisions.

Preferably the ones I would have made myself.

I was working on a feature led by one of our engineers. I had explicitly told them I was there to help and support them.

I disagreed with how they’d divided up the work. I kept most of those opinions to myself. I had, after all, just told them they were leading the initiative.

We went through user acceptance testing with zero reported bugs.

I find it somewhat amusing that, in telling this story, I felt compelled to include that last detail.

Had we encountered several bugs during user acceptance testing, I would still have considered the experience successful.

There is, however, a slightly more uncomfortable question.

What if those bugs had been a direct consequence of the very decisions I had disagreed with?

There is an aspect of Fromm's account of authoritarianism that I recognize here. He regarded both the desire to submit to an external authority and the desire to dominate another individual as manifestations of the same mechanism of escape from freedom. The individual exercising control can become remarkably dependent on having someone to control.

It is relatively easy to advocate for autonomy when the people exercising it consistently arrive at conclusions you agree with.

How many times can you intervene before the organization learns that autonomy consists of correctly anticipating what you would have wanted them to do?

As individual engineers acquire the ability to initiate and execute larger bodies of work independently, the potential consequences of their decisions grow alongside their capabilities.

And so does the temptation to introduce additional controls.

## What do we want to be free for?

I don't know what software engineering will look like ten years from now.

I do know that I still enjoy writing code.

I would be lying if I said that the possibility of a future in which I spend less time doing something I have enjoyed for most of my professional life doesn't bother me.

Fromm did have an answer to the question of what we might want to be free for.

He associated positive freedom with what he called *spontaneous activity*, the expression of an individual's personality in its entirety. He devoted particular attention to love and to work, understood in its creative capacity, as ways in which individuals could establish a connection with the world while preserving their individuality.

I am still unsure how far I would take that argument.

I do find myself drawn to the possibility of exploring ideas that I would have previously dismissed because of the amount of time or engineering capacity required to pursue them.

There is something genuinely exciting about that.

There is also something slightly terrifying about realizing how many of the things I have wanted to do might soon depend considerably more on my willingness to pursue them than on my ability to execute them.

It is relatively easy to imagine what we would do if only we had the opportunity.

It is considerably harder to discover what we actually do once we have it.

What exactly are we supposed to do now?

It took me a while to notice the *supposed to*.

Somewhere in that question is the assumption that someone else is going to tell me.

Perhaps we have spent so much time thinking about everything we wanted to be free from that we have given remarkably little thought to what we wanted to be free for.
