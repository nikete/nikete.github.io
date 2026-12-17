---
layout: post
title: "The marginal product of the last human task"
permalink: /the-marginal-product-of-the-last-human-task/
math: true
---

Suppose I had an extra five minutes to improve the outcome of a market run by AI agents. Should I let the agents negotiate for another five minutes, or spend the time asking the buyers what they want?

In [Project Swap](https://www.anthropic.com/research/project-swap), people brought a book to work at Anthropic and had a short conversation with Claude about what they liked to read. Their agents then traded books with one another. The participants also ranked ten books by hand, which gave the experimenters a way to score the allocations against something other than the agents' opinions of how well they had done.

On a scale from zero for your last choice to one for your first, the decentralized market scored **0.55**. An economist with access to all the agents' inferred rankings, the ability to solve the assignment problem exactly, and dictatorial powers over the distribution of books could have got them to **0.60**. Give the economist the participants' own rankings and the score goes to **0.89**.

About 85% of the shortfall in this calculation came from getting the preferences wrong. There are qualifications. Some rankings had to be imputed, this is a particular way of turning ranks into welfare, and the experiment didn't randomize the use of my extra five minutes. Still, I'd spend them talking to the buyers.

I've been thinking about this experiment while reading [Chad Jones, Johannes Hermle, Ben Jones, Anton Korinek, Chris Tonetti and Peter McCrory](https://web.stanford.edu/~chadj/rsi.pdf). They think there's a better than even chance that by the end of 2028, absent further deliberate slowing, AI will be vastly better than the best humans at most cognitive tasks.

The word that interests me is *most*. What happens to the marginal product of the people doing the rest?

I tried to find these people in the US wage data. From 2022 to 2025 the jobs I picked out gained more in dollars and less in percentage terms than the rest. The most useful thing I did was to run the same calculation for the three years ending in May 2019.

## What we know about the rate of improvement

Anthropic's version of the Epoch Capabilities Index, the AECI, was rising by about 15 points a year until October 2025 and by about 32 points a year thereafter. It includes models that were available to researchers inside the lab before the public could use them. [METR's assessment inside Anthropic](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) attributes much of the acceleration by October 2026 to AI helping researchers. [Anthropic's December update](https://www.anthropic.com/dec-2026-aird-risk-update) puts the change in slope at 2.17 times, with a 95% confidence interval of 1.74 to 2.67. That's an estimate of the change in slope. The causal attribution is considerably harder.

One can get faster progress by buying more computers, hiring more researchers, or having each generation of models do more of the work of finding the next improvement. Whether the last effect can sustain acceleration on its own depends on how productive additional research inputs are, how easily compute can take over the remaining research tasks, and how much harder the next idea is to find.

[Tom Cunningham and coauthors](https://arxiv.org/abs/2609.15802) estimate the individual links in the feedback loop. Their September calibration puts it below the self-sustaining threshold and strengthening. Jones and coauthors work backwards from the observed acceleration. A one-time increase in the slope actually fits their historical data a little better than the continuously accelerating model. Extend that new slope and the index reaches 300 in June 2030.

In 69% of the cases in their main parameter grid it gets there by the end of 2028. That fraction goes from 39% to 96% as they vary the measured acceleration over its confidence interval. The authors are [explicit about the judgment involved](https://www.anthropic.com/research/acceleration-in-ai-capabilities). The grid gives each case equal weight. Nobody has yet calibrated a score of 300 against the best human in each profession.

For my purposes the most informative exercise is [Figure 11](https://web.stanford.edu/~chadj/rsi.pdf#page=23). Suppose productivity on some research tasks improves at half the initial average proportional rate. If those tasks account for 2% of initial research spending and are scattered across the tasks being automated, the index ends 2028 at **335**. Raise their share to 10% and it ends at **290**. Go back to 2% but put them all at the very end of the automation order and it ends at **260**.

I'd like to know the names of those tasks.

## A problem and a problem worth solving

In [my previous post](/next-elliptic-curve-breakthrough) I argued for paying attention to the interval between independently verified mathematical advances. We now also have a nice example where someone specified the denominator in advance.

Thomas Bloom selected [68 especially interesting Erdős problems](https://epoch.ai/benchmarks/frontiermath-erdos) that were open in August. Epoch gives an agent one attempt at each formal conjecture, up to 72 hours and $300, and checks the proofs in Lean. [GPT-6.2 Astra scored 10% and GPT-6.3 Astra scored 31%](https://epoch.ai/models/gpt-6-3-astra). The releases were 24 days apart. Solving a third of a collection like this is extraordinary. Bloom still chose the problems.

[METR tried both sides of this distinction](https://metr.org/blog/2026-11-20-q4-2026-capability-update/). Across 15 optimization contests, the strongest models they tested had median placements at the 96th to 98th percentiles. When METR asked agents to invent an evaluation that would help METR learn something important about model capabilities, the researchers found none of the proposed tasks useful enough to include in the report.

One is a competition with hundreds of contestants and the other is a small exercise judged by the people who commissioned it. I'd be very wary of declaring research taste a permanent human comparative advantage on this evidence. I'd pay quite a lot for a prospective test in which humans and agents each allocate a fixed experimental budget and we come back six months later to see what we learned.

## When does the price of a human hour rise?

Take a constant-returns production function with constant elasticity of substitution (CES) combining effective AI input $$A$$ and a scarce human input $$H$$. Write $$\sigma$$ for the elasticity of substitution, $$s_A$$ for the output elasticity of AI input, and $$\epsilon$$ for the absolute price elasticity of demand for the output. Holding the supply of the human input fixed, the value of its marginal product changes according to

$$
\frac{\partial \log(p\,MP_H)}{\partial \log A}
= s_A \left(\frac{1}{\sigma}-\frac{1}{\epsilon}\right).
$$

The first term comes from being able to accomplish more with an hour of human work. The second comes from selling the resulting output at a lower price. Locally, the human hour becomes more valuable when demand is more elastic than substitution between the inputs. Even a strong complement can disappoint if nobody wants much more of the final product. And if the remaining task takes a weekend to learn, new entrants can capture much of the opportunity before incumbents get a raise.

There is a wrinkle here. With strong complementarity and a *fixed* set of human tasks, output eventually runs up against that fixed input. Its marginal product can rise a great deal and still have a finite limit. A sequence in which one human bottleneck after another gets automated, concentrating the gains on a shrinking set of specialists, is a different proposition.

[Mert Demirer, Leon Musolff and Liyuan Yang](https://www.nber.org/papers/w35275) studied over half a million GitHub developers. Their matched event study estimates cumulative gains of 240% in commits, 80% in projects and 30% in releases as coding tools progressed to autonomous agents. Across four software marketplaces they find more new apps and no detectable increase in aggregate usage. Their estimate of the substitution elasticity between AI and human effort in software production is 0.23. I wouldn't extrapolate that number to the rest of the economy.

[Thomas Lyttelton, Maxim Massenkoff and Nathan Wilmers](https://www.anthropic.com/research/social-science-rct) randomly offered 400 social scientists two months of Claude Code. Six months in, the treated group had started 14% more empirical projects. The estimated effect on papers posted or submitted was positive but statistically indistinguishable from zero. Six months is a short time to wait for an economics paper. I'd like to see the follow-up.

## The wage gap was there in 2019

[Soumitra Shukla](https://soumitrashukla.github.io/Technology_Bottlenecks_Oct2026.pdf) asks almost exactly my question using 288 million US job postings. About 53% of the mention-weighted variation in his measure of pressure on work AI can't do comes from **the same task appearing in different occupations**. Asking a client what they want becomes much more consequential when you can produce the requested analysis in ten minutes.

Could I have picked out the beneficiaries by looking at their job descriptions? I gave myself the advantage of hindsight and used a [2026 assessment of AI capabilities](https://huggingface.co/datasets/MIT-WAL/evidence-grounded-ai-exposure) from seven models, calibrated against observed use. For 707 occupations in Shukla's public appendix I could match ratings to 10,694 core task descriptions in [O*NET](https://www.onetcenter.org/database.html). I don't have his individual job postings, so I gave each occupation equal weight and split it equally among its tasks.

Imagine two jobs that both involve interviewing a client. In one you spend the rest of the week writing a report. In the other you spend it repairing the client's roof. As AI gets better at writing reports, the first interview moves up my list. I used each task's score as the fraction of its weight I set aside as exposed. I sorted the remaining work by the average exposure of the surrounding job, then took the top fifth by weight.

I applied that same ranking to [US occupational wages](https://www.bls.gov/oes/tables.htm) going back to [2016](https://www.bls.gov/oes/oes-mb3-methods.htm). Here is the weighted average percentage growth in mean annual pay for the same 516 occupations, matched by code and title throughout. Each row runs from May to May.

<div style="overflow-x:auto;margin:1.2em 0">
<table style="width:100%;font-variant-numeric:tabular-nums;text-align:right;border-collapse:collapse">
<thead><tr style="border-bottom:2px solid currentColor"><th style="text-align:left;padding:.4em 0">Period</th><th style="text-align:right">Top fifth</th><th style="text-align:right">Rest</th><th style="text-align:right">Gap in points</th></tr></thead>
<tbody>
<tr><td style="text-align:left;padding:.35em 0;white-space:nowrap">2016–19</td><td>5.39%</td><td>7.59%</td><td>−2.20</td></tr>
<tr><td style="text-align:left;padding:.35em 0;white-space:nowrap">2019–22</td><td>9.29%</td><td>13.06%</td><td>−3.77</td></tr>
<tr style="border-top:1px solid currentColor"><td style="text-align:left;padding:.35em 0;white-space:nowrap">2022–25</td><td>10.74%</td><td>12.70%</td><td>−1.96</td></tr>
</tbody></table></div>

Had I started the series in 2019 I could have told a rather nice story about the arrival of ChatGPT and a 1.81 percentage point improvement in the relative fortunes of these workers. **Go back another three years and almost the entire improvement disappears.** Relative to 2016–19 the gain is 0.24 points, with a 95% interval from −0.97 to +1.46. The pandemic makes 2019–22 a particularly awkward baseline.

The dollar amounts make it particularly easy to fool oneself. Use all 629 occupations with mean pay available in 2022 and 2025. The top fifth gained **$9,713** against **$7,859** for the rest. It also started at $93,132 against $65,822. Comparing jobs in the same broad occupational family and allowing for starting pay, I get a growth advantage of **0.05 percentage points**, with a 95% interval from −1.29 to +1.38.

[Tianyu Fan and Pascual Restrepo](https://cowles.yale.edu/research/cfdp-2586-theory-partial-automation-will-jobs-be-commoditized-or-winner-take-all) suggest a reason to look inside the occupation. Automate the peripheral work and the best practitioners can spread their advantage over more output. Automate the particular thing that made them exceptional and the wage distribution compresses.

So I divided the 90th percentile wage by the median in each of the 599 occupations where I could do it in both 2022 and 2025. The ratio fell in both groups, by about 2% in the top fifth and 2.3% elsewhere. The difference was small enough that even its sign changed when I restricted the sample to occupations I could follow back to 2016.

These are wages for whole jobs. A person could have become much better paid for an hour of interviewing and lost most of what they used to earn writing reports. And the wage series ends before the models I'm most interested in arrived.

## The trouble with recording what happened

For each task I multiplied its remaining weight by the average exposure of its occupation. I added this up across jobs for each of 37 broad activities. Supervising people ranked second under the original GPT-4 ratings, second under [Gemini 3.1](https://huggingface.co/datasets/MIT-WAL/Gemini_3.1_202_Task_AI_Exposure_Scores) and first under the seven-model assessment. The biggest surprise was *documenting and recording information*. It went from **31st to 21st to fourth**.

I tried changing just the ratings for the surrounding jobs, keeping GPT-4's judgments about the tasks themselves. Documentation stayed 31st. Change just the judgments about the tasks themselves and it jumps to fourth. Even the choice of whether to give partial credit matters. Turn the panel scores into yes or no at a cutoff of 0.5 and it comes eighth.

Consider a law clerk whose job description includes attending court to hear arguments and record the facts of a case. O*NET puts that under documentation. How much time can I save the clerk? My first question would be whether I'm allowed to give the model a recording of the hearing.

I tried to improve on the ratings with actual performances by Gemini 4 Neon and Claude Fable 5.2. On [104 business tasks](https://businessbench.org/results) Neon passed 99 and Fable 93. On [finished freelance projects](https://labs.scale.com/leaderboard/rli) Fable met the professional standard 41% of the time and Neon 23%. I could link 50 of the business tests to parts of 200 task descriptions. None of those rows matched the IDs behind Shukla's 192 distinct examples of bottlenecks. In [two scenarios](/assets/task-wages.html) I moved the scores for those activities halfway toward each model's pass rate whenever that would raise them. The broad rankings came out identical under both scenarios. With so little coverage I'd be surprised if they differed much.

There's a much more interesting reversal on [Mercor's CoworkerBench](https://coworkerbench.mercor.com/results/). Give each agent three attempts at each of 100 tasks. Fable succeeds at least once on 81 tasks and Neon on 77. Require success all three times and Neon wins 46 to 36.

**Who gets to see the answer key?** To cash in on those 81 successes I need to recognize the good attempts. With a formal proof I can run Lean. If I ask an agent three times what a client really wants and get two different answers, I'm back to deciding how to spend my five minutes.

## What I'd expect to become scarce

**If reliable feedback remains essential**, I'd look for people who can design a cheap test of an expensive proposition. A good example is the researcher who can find a natural experiment that distinguishes two explanations consistent with all the data we have. Watch the share of discoveries for which the agent chose the question, designed the test and decided the result was worth acting on. [OpenAI's internal data](https://openai.com/index/research-acceleration-jagged-frontier/) show autonomous success on delegated four-to-eight-hour tasks rising from 13% to 35% between March and October. Whoever decided what to delegate has already done some of the interesting work.

**If AI becomes better at judgment given the same evidence**, I'd look for people who can change the evidence. A factory knows whether an order has actually shipped. A customer knows why they abandoned a purchase. A field researcher can go back and find out why all the observations from one village are missing. The relevant questions are who has access, what it costs them to find out, and what incentive they have to tell the truth.

There is a big difference between selling a lab what you know about factories and finding out what happened at a particular factory this morning. [Alberto Cavallo, Zoë Cullen and Andrew Koh](https://static1.squarespace.com/static/5efca972e541380b32c1ca30/t/6ad385ba660b5c7c539d2fa5/1792247226884/humanexpertisenote.pdf) followed 213,000 hires on a marketplace for AI training expertise. Hiring came in waves and posted pay tended to decline as buyers accumulated examples in a domain. This morning's shipment is a perishable fact. Of course, once the buyer gets direct access to the shipping system, the rent may go to its owner.

**If agents can also acquire and verify the evidence**, I'd look at who can authorize disclosure, commit resources, accept liability or decide among conflicting objectives. An agent can work out the terms under which two parties would benefit from a deal. Each party still has to give somebody authority to bind them. Delegation itself can become routine. In that case much of the return goes to the owners of the relevant rights and assets. There needn't be a highly paid human cognitive occupation left at the end of this argument.

## What to watch in 2027

I've [posted the calculations and the activity rankings](/assets/task-wages.html). I'd freeze the ranking now and follow both wages and the price of a specific service. For the law clerk I'd like to know what a firm will pay to get a reliable account of a hearing, how many hearings it now covers and who gets paid to check the account.

[Luis Garicano and Alex Imas](https://www.siliconcontinent.com/p/are-we-approaching-an-intelligence) have put down a useful marker. Track how many AECI points Anthropic gets per doubling of cumulative R&D expenditure. They expect about 14 to 15 if recent returns hold. Nine or ten would support the one-time jump interpretation. Sustained gains well above 15 would make me take accelerating feedback much more seriously. I'd also want to see the result survive changes in the benchmark mix and the lag between spending and usable models.

[Alur and coauthors](https://arxiv.org/abs/2410.08783) offer a way to look for information in expert judgments that a predictor cannot recover from its inputs.

My bet is that the premium for a second opinion on a fixed body of evidence will fall faster than the premium for getting a new, credible observation into the hands of somebody who can act on it. I'd change my mind if, across successive generations of models, the cost of obtaining those observations autonomously fell as fast as the cost of interpreting them.

In the book market I would have spent the extra five minutes asking a question. In a market where the answer affects the price the buyer pays, I'd first have to work out how to get an honest answer.
