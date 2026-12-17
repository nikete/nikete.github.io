---
layout: post
title: "What's the last hour worth?"
permalink: /the-marginal-product-of-the-last-human-task/
math: true
---

Suppose you pay me $1,000 to find out why you lost a customer. I spend an hour on the phone with her and nine hours going through the correspondence, checking what she told me against your records and writing it up.

Now suppose AI does the last nine hours for free, as well as I do them. For the sake of the argument she’ll still talk to me and won’t talk to a machine.

**How much will you pay me for the phone call?**

Say we settle on $200. At that price you send me thirty cases a month instead of ten. My hourly rate has doubled, from $100 to $200. **My monthly income has fallen from $10,000 to $6,000.** I have seventy extra hours a month to write blog posts.

I think about this arithmetic when I read [Chad Jones and coauthors](https://web.stanford.edu/~chadj/rsi.pdf). Their [best guess](https://www.anthropic.com/research/acceleration-in-ai-capabilities) is that, barring deliberate efforts to slow things down, there’s a better than even chance that by the end of 2028 AI will outperform even the best people by a wide margin on most cognitive tasks.

The word I keep coming back to is *most*. If they’re right, some of the people doing the remaining tasks could become extraordinarily productive. I wanted to know which people, and whether there was any sign in the wage data that we’d started paying them accordingly.

I almost convinced myself I could see the effect of ChatGPT in the data. All I had to do was start in 2019.

## A very convenient starting date

[Soumitra Shukla](https://soumitrashukla.github.io/Technology_Bottlenecks_Oct2026.pdf) has a nice way of identifying the people to look at. Consider two jobs that involve interviewing a client. In one you spend the rest of the week preparing a report. In the other you spend it repairing the client’s roof. Once reports take a minute to produce, the first firm can take on another job as soon as somebody has time for an interview. The second firm still needs somebody to get up on the roof.

Shukla mapped 288 million US job postings to task descriptions. His hiring evidence is observational. About 53% of the variation in his measure of pressure on the tasks left to people comes from *the same task turning up in different occupations*, weighting by how often it’s mentioned. This is a good reason to be suspicious of lists of AI-proof skills.

Shukla used GPT-4-era ratings. I tried a version of his idea with a [2026 assessment by seven models](https://huggingface.co/datasets/MIT-WAL/evidence-grounded-ai-exposure), calibrated against observed AI use. I could match 10,694 [task descriptions](https://www.onetcenter.org/database.html) across 707 occupations in his public appendix. I don’t have his job postings, so I gave each occupation equal weight and divided it equally among its tasks.

The ratings ask whether AI could halve the time a task takes at the same quality. For a task with a score of 0.8 I counted 20% of its weight as remaining human work. That conversion is an assumption. Nobody timed the interview. Then I sorted that work by how much of the surrounding job AI could help with. I took the highest fifth by weight. That’s where I’d go looking for the people left making the phone calls.

Here’s what I got for the 516 occupations I could follow by code and title all the way from [2016](https://www.bls.gov/oes/oes-mb3-methods.htm) to [2025](https://www.bls.gov/oes/tables.htm). The numbers are weighted averages of the percentage change in each occupation’s mean annual wage, in current dollars. I held the task ranking fixed throughout. Each row runs from May to May.

<div style="overflow-x:auto;margin:1.2em 0">
<table style="width:100%;font-variant-numeric:tabular-nums;text-align:right;border-collapse:collapse">
<thead><tr style="border-bottom:2px solid currentColor"><th style="text-align:left;padding:.4em 0">Period</th><th style="text-align:right">Highest fifth</th><th style="text-align:right">Rest</th><th style="text-align:right">Gap in points</th></tr></thead>
<tbody>
<tr><td style="text-align:left;padding:.35em 0;white-space:nowrap">2016–19</td><td>5.39%</td><td>7.59%</td><td>−2.20</td></tr>
<tr><td style="text-align:left;padding:.35em 0;white-space:nowrap">2019–22</td><td>9.29%</td><td>13.06%</td><td>−3.77</td></tr>
<tr style="border-top:1px solid currentColor"><td style="text-align:left;padding:.35em 0;white-space:nowrap">2022–25</td><td>10.74%</td><td>12.70%</td><td>−1.96</td></tr>
</tbody></table></div>

Read the last two rows. The group I picked out was falling behind by 3.77 percentage points. In the three years that included the launch of ChatGPT the gap narrowed to 1.96. That’s a relative gain of **1.81 percentage points**.

Now read the first row. Before the pandemic the gap was 2.20 points. Against that baseline the gain shrinks to **0.24 points**, with a 95% interval from −0.97 to +1.46. I have very little faith in the labor market during Covid as a guide to what would have happened without ChatGPT.

There’s another way to get an encouraging answer. Take all 629 occupations with mean wages available in 2022 and 2025. My group gained **$9,713** a year against **$7,859** for the rest. It also started at $93,132 against $65,822. Compare occupations in the same broad family with similar starting pay and the difference in growth is 0.05 percentage points, with a 95% interval from −1.29 to +1.38.

Perhaps the gains went to a handful of people. [Tianyu Fan and Pascual Restrepo](https://cowles.yale.edu/research/cfdp-2586-theory-partial-automation-will-jobs-be-commoditized-or-winner-take-all) make a useful distinction here. If I’m unusually good at getting a customer to tell me why she left, automating the paperwork lets me use that talent much more often. If I’m unusually good at spotting inconsistencies in the paperwork, I’ve just lost the thing that made me special.

I looked at the ratio of the 90th percentile wage to the median within each of 599 occupations. From 2022 to 2025 it fell by about 2% in my group and 2.3% elsewhere. Even the sign of that small difference flips when I use only occupations I can follow back to 2016.

[You can change the ratings, the wage measure and the comparison period here.](/assets/task-wages.html)

I can’t tell you from this exercise how much the phone call is worth. I observe pay for whole occupations, and the wage series ends before the models I’m using to rank them arrived. What I can tell you is that this way of picking the likely beneficiaries of AI also picks out a group whose wages grew unusually slowly long before ChatGPT.

## How many investigations will you buy?

At $200 a case I need fifty cases a month to get back to my old income. I can handle a hundred in the hours I used to work. Somewhere between the thirty cases you’re buying and the hundred I could do is quite a lot of room for disagreement about what AI has done for me.

For the industry as a whole, ask how much one more hour of human work would produce. Multiply by the price the extra output would fetch. That’s the *value of the marginal product* of a human hour. More AI can raise the first number and lower the second.

In a simple model with a fixed supply of human hours, it’s a race between two elasticities. How much more will customers buy as the service gets cheaper? How readily can firms replace the remaining human work with AI? **The value of the hour rises when the first elasticity is larger.**

<details>
<summary>The economics in one line</summary>
<div markdown="1">

For a constant-returns CES production function combining effective AI input $$A$$ and human hours $$H$$, with output price $$p$$ determined by demand,

$$
\frac{\partial \log(p\,MP_H)}{\partial \log A}
= s_A \left(\frac{1}{\sigma}-\frac{1}{\epsilon}\right).
$$

Here $$MP_H$$ is the extra output from another human hour, $$s_A$$ is the output elasticity of AI input, $$\sigma$$ is the elasticity of substitution between the inputs and $$\epsilon$$ is the absolute price elasticity of demand. The first term is the productivity gain. The second is the loss from selling the extra output at a lower price. The expression describes the local change in the value of the marginal product. What the worker can bargain for is a further question.

</div>
</details>

There’s also a limit to how much more productive I can get this way. If every investigation takes an hour on the phone, once everything else is free I can do one investigation an hour. Give me a million times as much compute and I can still do one. To get another jump, something about the call itself has to change.

[Demirer, Musolff and Yang](https://www.nber.org/papers/w35275) followed more than half a million GitHub developers. Their matched comparisons across successive generations of coding tools give cumulative estimates of **240% more commits, 80% more projects and 30% more releases**. I’d have been delighted with the last number. Imagine forecasting it from the first.

[Lyttelton, Massenkoff and Wilmers](https://www.anthropic.com/research/social-science-rct) randomly offered social scientists two months of Claude Code. The treated group started 14% more empirical projects. Six months in there was no statistically clear increase in papers posted or submitted. Six months is a short time to wait for an economics paper. I’m more interested in what the researchers said was holding them up. They needed data and time to write.

## Is writing things down easy to automate?

The most stable result I got was supervision. I ranked 37 activities by adding up, across occupations, the weight of the work left to people multiplied by the AI exposure of the job it belonged to. Guiding and directing other people came second under GPT-4, second under [Gemini 3.1](https://huggingface.co/datasets/MIT-WAL/Gemini_3.1_202_Task_AI_Exposure_Scores) and first under the seven-model assessment.

The biggest surprise was *documenting and recording information*. It went from **31st to 21st to fourth**. I thought writing things down was one of the first things we’d automated.

Consider a judicial law clerk. One of the tasks that counts as documentation is attending court to hear arguments and record what happened. The question I’d ask before rating the model is whether I can give it a recording of the hearing.

I tried swapping the ratings one piece at a time. Keep GPT-4’s judgments about the individual tasks and update the exposure of the surrounding occupations. Documentation stays 31st. Do the reverse and it jumps to fourth. Even rounding the panel’s scores to yes or no moves it back to eighth. That’s a lot of movement to get out of how one asks the question.

I’d rather see the models do the work. Gemini 4 Neon passed 99 of [104 business tasks](https://businessbench.org/results) and Claude Fable 5.2 passed 93. On [complete freelance projects](https://labs.scale.com/leaderboard/rli) Fable met the professional standard 41% of the time and Neon 23%. I could link 50 of the business tests to parts of 200 of my task descriptions. None of those 200 rows matched the task IDs behind the 192 distinct examples in Shukla’s two tables of bottlenecks. In [two what-if calculations](/assets/task-wages.html) I gave each model partial credit for passing related tests. The broad rankings agreed exactly, which tells you more about how little I could change than about the relative merits of the models.

Here’s a comparison I find more revealing. [Mercor](https://coworkerbench.mercor.com/results/) gave each agent three attempts at each of 100 workplace tasks. Fable got at least one attempt right on 81 tasks and Neon on 77. Require all three attempts to be right and Neon wins 46 to 36.

**Who gets to see the answer key?** To take advantage of Fable’s 81 successes I need to be able to pick them out. If the agent gives me three formal proofs I can run Lean. If it gives me three plausible explanations for why a customer left, I may have to call her.

## The last hour in an AI lab

There’s one industry where the identity of the remaining tasks matters rather a lot to the rest of us. If AI takes over nine tenths of the work of building the next AI, how much sooner does the next one arrive?

[Anthropic estimates](https://www.anthropic.com/dec-2026-aird-risk-update) that the rate of improvement on its version of the Epoch Capabilities Index a little more than doubled around October 2025. [METR found evidence inside Anthropic](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) that AI itself was contributing to the speedup. There’s quite a distance between that observation and a prediction of continuing acceleration. You can hire more researchers and buy more computers. You can also run out of easy ideas. [Tom Cunningham and coauthors](https://arxiv.org/abs/2609.15802) tried to estimate the individual links in the feedback loop. In September they put it below the threshold for self-sustaining acceleration, though getting stronger.

Jones and coauthors ask what it would take to get from roughly 186 on that index to 300, their admittedly speculative marker for extraordinary capabilities. At the new constant pace that happens in June 2030. Allow for feedback and 69% of the cases in their main grid get there by the end of 2028. How much probability to put on each case is a separate judgment.

I’d spend more time on [Figure 11](https://web.stanford.edu/~chadj/rsi.pdf#page=23). Take a set of research tasks accounting for just 2% of the initial budget. Let productivity on them improve at half the initial average rate. Scatter them through the sequence of tasks getting automated and the index ends 2028 at **335**. Make those same slow tasks the last ones to be automated and it ends at **260**.

What might be in that last 2%?

Take [68 Erdős problems](https://epoch.ai/benchmarks/frontiermath-erdos) that were open in August. Epoch gives a model one attempt at each, up to $300 and 72 hours, with the proofs checked in Lean. [GPT-6.2 Astra solved 10% and GPT-6.3 Astra solved 31%](https://epoch.ai/models/gpt-6-3-astra). The releases were 24 days apart. Thomas Bloom had already done something quite valuable for the agents. He’d picked out 68 problems worth solving.

[METR has tried asking agents to design a useful test of other agents](https://metr.org/blog/2026-11-20-q4-2026-capability-update/). The researchers didn’t find one they wanted to use in their report. It’s a small exercise on which to base a theory of human research taste. I’d like to see what happens when humans and agents each get to allocate the same experimental budget, and we come back in six months to see which group found out something that changed anyone’s mind.

## Why would she talk to me?

I’ve been rather generous to myself in assuming that the customer will talk to me and refuse to talk to a machine.

Maybe I’m good at knowing which question to ask next. That seems a precarious advantage. Maybe she knows me well enough to tell me something she’d rather her old supplier didn’t find out. In that case you have an awkward problem. The very thing that makes me useful to you is that she trusts me to keep my mouth shut.

My favorite example of how much the quality of the information matters is [a book swap at Anthropic](https://www.anthropic.com/research/project-swap). Employees told Claude what they liked to read and let their agents trade books. Separately, they ranked ten books by hand. The agents never saw those rankings. This gave the researchers a way of scoring the trades.

Give people one point for getting their first choice and zero for their last, with equal steps in between. The agents averaged **0.55**. Replace all the bargaining with the best possible assignment given what Claude thought people wanted and the score rises to **0.60**. Give the same optimizer the readers’ own preferences and it rises to **0.89**. Some rankings had to be imputed. Even so, on this calculation getting the preferences right was worth nearly six times as much as fixing the trading mechanism.

There’s some consolation for those of us who studied mechanism design at the end of the write-up. **Some people never got their books.** Anthropic hadn’t kept track of who brought in a book or who took one off the shelf.

They could compute an optimal assignment for the 115 people in San Francisco. They couldn’t always tell whether a particular book had changed hands. I’d expect the value of that observation to accrue to whoever can cheaply make it credible. That might be a person. It might be the owner of a locker with a barcode scanner.

In 2027 I’d track what firms pay for a second opinion on an existing customer file, what they pay to find out something new from the customer, and how many of each they buy. My bet is that the first price falls faster.

Which brings me back to the phone call. Before I quote you a price I’d like to know one thing. If she tells me you were too expensive, are you going to offer her a discount?

Because if she knows you will, I can save you the $200. I already know she’d like to pay less.
