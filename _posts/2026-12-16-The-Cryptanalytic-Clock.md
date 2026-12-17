---
layout: post
title: "The cryptanalytic clock is speeding up"
permalink: next-elliptic-curve-breakthrough
math: true
---

*December 16, 2026*

**[December 17 update](#did-kiltz-already-resolve-this)** · Yesterday I gave even odds that someone would get the constant down to 3 by the end of 2027 and have the result independently checked. Eike Kiltz posted a paper yesterday claiming 2. I’m leaving the bet open.

**[Follow-up: Bitcoin's property rights are stuck](https://www.nikete.com/bitcoin-property-rights-impasse).** The contrast is not just between fast cryptanalysis and slow migration, but between accelerating mathematical research and an unresolved ownership impasse.

The most important number in elliptic curve cryptography right now may not be the number of operations required to break a key. It may be the number of days between independently verified mathematical breakthroughs.

These are different quantities. The first tells us how secure a cryptographic system is against the algorithms we currently know. The second tells us something about how long we should expect to remain in possession of that particular set of algorithms.

For decades, we have had fairly good reasons to be comfortable with both. The best general classical attacks on elliptic curves were prohibitively expensive, and progress towards fundamentally better algorithms was remarkably slow.

The second reason for confidence is beginning to disappear.

## A change in the process that produces mathematics

Consider the sequence of recent developments.

| Date | Development |
|---|---|
| October 28 | Conditional subexponential approaches to elliptic curve discrete logarithms emerge following advances in Boolean tensor computation. |
| November 23 | Liu, Zhang and Ren extend this line of research to deterministic algorithms. |
| December 2 | Akshima and colleagues publish a classical subexponential algorithm for prime-field elliptic curves. |
| December 13 | Kaiyi Zhang publishes AI-assisted research on discrete logarithms in multiplicative groups of finite fields. |
| December 15–16 | Zhang releases a substantially different subexponential approach to general elliptic curve discrete logarithms, accompanied by machine-checked proofs. |
| December 16 | An independent researcher reports rebuilding the formalization and successfully verifying it with multiple proof checkers. |

The relevant interval here is not simply the time between papers. Several of these results share mathematical dependencies, and publication dates need not correspond to discovery dates.

The [Financial Times](https://www.ft.com/content/aa0e90d2-8ab7-462c-8989-cec716f91d23) picked up the story this afternoon. The number that caught my eye was ten hours. In [Zhang’s own account](https://www.kaiyizhang.com/articles/discrete-logarithms.html), that was the time to come up with a new algorithm for the multiplicative group of a finite field. He says it was slower than existing methods.

For elliptic curves we have something much more interesting than a recollection. We can [read the redacted research conversation](https://github.com/kzoacn/math/blob/main/transcripts/en/03-ecdlp.md#research-goal).

At **+00:00:00** Zhang gives Codex a target, permission to use a conjecture and a pointer to his earlier finite-field draft. At **[+05:42:38](https://github.com/kzoacn/math/blob/main/transcripts/en/03-ecdlp.md#first-research-draft)** Codex reports a first proof draft that it says dispenses with the conjecture. The conversation continues.

Five hours and change measures the distance from a well-chosen question to a draft in one successful run. It leaves out the work that went into choosing the question, the earlier paper sitting there at time zero and the subsequent independent checks. Zhang says he enabled 32 subagents. We know elapsed time. We don’t know the cost of all the unsuccessful attempts per verified discovery.

What I find striking is that the output of one of these conversations can be an input to the next one. Even a slower algorithm can be worth discovering.

## From expensive answers to cheap search

The economic significance of AI-assisted mathematical research is not necessarily that a model can solve a previously impossible problem in a single attempt.

It is that many more attempts become economically feasible.

Historically, exploring a promising mathematical approach required scarce specialists to spend substantial portions of their careers understanding the relevant literature, attempting proofs, checking intermediate results and communicating them to other researchers.

Much of that work can now be delegated, parallelized or partially automated.

There are at least four potentially complementary mechanisms:

- **Exploration:** more mathematical approaches can be investigated simultaneously.
- **Cross-domain transfer:** techniques from apparently unrelated areas can be brought into cryptanalysis.
- **Verification:** formal proof systems can eliminate substantial classes of errors without consuming proportional amounts of expert attention.
- **Accumulation:** successful intermediate results become reusable computational research infrastructure.

The fourth mechanism may be the most important.

When a mathematical result is expressed as a substantial, reusable formal development, the next researcher inherits more than a PDF. They inherit a collection of precisely specified mathematical objects and verified relationships between them.

The next AI-assisted research effort can begin from that state rather than reconstructing the entire intellectual journey.

## Evidence that the process is already cumulative

On December 13, Zhang published [Deterministic discrete logarithms in finite fields via lattice Gaussian sums](https://hexagonmath.org/2612.01628v1).

Two days later came the elliptic curve results.

The latter formalization contains substantial material adapted from the former project. Some statements and proofs are identical across the two developments.

This is more informative than simply observing two papers appearing within two days of one another.

It demonstrates a mechanism by which mathematical progress in one domain reduces the cost of investigating another.

The underlying finite-field and elliptic curve problems remain distinct. Success on one does not automatically imply success on the other. But their formal developments can share useful mathematical infrastructure.

There is also an increasingly credible verification process. On December 16, an independent researcher [reported rebuilding and checking Zhang's formalizations](https://github.com/kzoacn/math/issues/2) using multiple independent proof-checking implementations.

This does not establish that every informal claim in the papers is correct. In particular, the explicit asymptotic constant in the companion elliptic curve result remains incompletely formalized.

But it changes the character of the evidence considerably. We are not merely counting plausible-looking mathematical prose produced by language models.

We are beginning to observe an externally verifiable research process.

## Two clocks

In my [previous article](https://www.nikete.com/curvesmash-bitcoin-post-quantum), I examined the rate of improvement in the best reported attacks on Bitcoin's elliptic curve.

The CurveSmash frontier has improved only modestly over the past week. Between December 7 and December 15, its best published secp256k1 score declined from 122.671 to 122.576 bits, a claimed computational improvement of approximately 7%. Both leading results remained awaiting review.

This is hardly evidence of imminent practical key recovery.

But CurveSmash measures one clock: progress towards reducing the computational expenditure required by an attack.

There is another clock: progress towards discovering fundamentally different mathematical approaches.

The clocks need not move together.

A new algorithm can improve asymptotic complexity enormously while being completely irrelevant at currently deployed key sizes. Its first implementation may be hopelessly inefficient. Its proofs may establish existence without providing useful practical parameters.

Nevertheless, it can open a research direction that was previously unavailable.

The first clock might barely move while the second accelerates.

And then the first clock can jump.

## What should we actually measure?

Rather than fitting a straight line through cryptanalytic benchmark scores and extrapolating a date on which Bitcoin becomes insecure, I would establish an observatory of mathematical progress.

Its central statistic would be the waiting time between substantive, independently verified advances.

For every result, record:

| Variable | What it measures |
|---|---|
| Discovery and publication dates | Observable research chronology |
| Independent verification date | Delay between claim and credible evidence |
| Mathematical dependency graph | Whether an advance is genuinely distinct |
| Strength of the theorem | What security assumption has actually weakened |
| AI contribution | Which parts of the research process were automated |
| Research expenditure | Whether progress is becoming cheaper |
| Reusable formal infrastructure | What subsequent researchers inherit |

In particular, we should distinguish four categories:

1. An improvement to the implementation of an existing algorithm.
2. A substantive improvement within an established mathematical approach.
3. An independently verified result introducing a new algorithmic family.
4. A demonstrated practical reduction in the cost of attacking deployed cryptography.

These categories should not be combined into one leaderboard.

A hundred variants of an existing construction are not a hundred independent discoveries. A single genuinely different mathematical approach may contain considerably more information about future research productivity.

The most interesting thing to observe over the next year will be whether the intervals between advances in the third category become shorter, and whether advances in that category increasingly produce results in the fourth.

## An economic model of cryptanalytic progress

Suppose meaningful mathematical discoveries arrive at some underlying rate λ.

If discoveries were independent and arrived according to a constant-rate Poisson process, the probability of at least one new discovery during an interval of length T would be

$$1-e^{-\lambda T}.$$

This is not a realistic model of mathematical research. Discoveries are dependent, research effort changes, and publication is selective.

But it illustrates why the discovery rate matters.

| Average interval between breakthroughs | Probability of another within one year |
|---|---:|
| Five years | 18% |
| Two years | 39% |
| One year | 63% |
| Six months | 86% |
| Three months | 98% |

These are illustrative probabilities, not estimates inferred from the recent papers.

More interestingly, there are reasons to believe that λ is itself endogenous.

An independently verified mathematical breakthrough can create reusable research infrastructure. That infrastructure can make the next breakthrough cheaper. Better AI systems increase the number of feasible experiments, while formal verification reduces the cost of checking their outputs.

Research effort can also increase in response to promising results.

Consequently, the arrival rate of discoveries may depend on the history of previous discoveries.

That would make mathematical cryptanalysis partly self-reinforcing.

It would also make the absence of recent practical attacks much less informative about the absence of future ones.

## Bitcoin’s accidental bug bounty

[What happens if you run this experiment tens of thousands of times?](https://x.com/nikete/status/2133273005195399546)

If every run starts from the same paper, follows the same promising idea and gets stuck at the same lemma, very little. I’d much rather know how many *different* dead ends the first thousand runs encounter than how many tokens they consume. And if one of them gets past a common obstacle, what fraction of the other 999 can use the result?

Bitcoin adds a peculiar incentive to this experiment. Think of the early coins often attributed to Satoshi. We don’t need to know exactly which coins were his, or even whether anyone still has the keys, to see the problem.

A conventional bug bounty pays you to tell the people who can fix the bug. Here the largest private reward might go to whoever keeps quiet. The face value of the coins wildly overstates what someone could count on realizing. The market could reprice them as soon as they moved, and the network could dispute the transfer. Both reactions depend on what people expect everyone else to do.

Now suppose I’ve moved every bitcoin I own to a new signature scheme. Tomorrow, after a credible cryptanalytic breakthrough, a large block of coins from 2009 moves under the old rules. **What do I want my node to do?**

Accept the spend and I may be recognizing a theft. Reject it and I may be confiscating the savings of someone who waited seventeen years to spend them. A signature that either party could have produced can’t settle the disagreement. Moving my own coins bought me no protection against that choice.

This is the race I worry about. A research group can start another experiment this evening. Bitcoin users have to agree on what evidence of ownership they’ll accept while they can still make that decision without knowing who stands to win from a particular transfer.

## The strongest argument against this interpretation

We should be extremely careful about inferring acceleration from a small, selected set of research successes.

The transcript narrows one uncertainty about the December cluster. It tells us how quickly one draft appeared once the prior work was in place. It tells us little about how long it took to create those starting conditions. We do not know how many unsuccessful AI-assisted research attempts preceded them. Several results are correlated, and formal verification of a theorem is not equivalent to verification that the theorem answers the intended cryptographic question.

There is also a considerable difference between asymptotic improvement and practical efficiency.

The best-known classical attacks against deployed 256-bit elliptic curves remain far beyond demonstrated practical feasibility. Zhang's new asymptotic result does not currently change that conclusion.

Mathematical research could plateau again. Promising techniques could encounter mathematical obstacles that absorb years of additional work. The computational costs omitted from asymptotic notation could remain prohibitive.

These are serious objections.

They are why I would not estimate the future discovery rate by simply dividing the number of recent preprints by the number of days since October.

But they do not justify treating the historical discovery rate as an immutable characteristic of the mathematical problem.

The technology used to investigate the problem has changed.

## A prediction I would be willing to score

I retain the prediction from my earlier draft: by December 31, 2027, I assign approximately even odds to the appearance of an independently checked, unconditional classical algorithm for general prime-field elliptic curves with a deterministic worst-case bound of $L_q[1/2,3]$ or better, under comparable computational assumptions.

This is a subjective research forecast, not a claim of calibrated statistical inference.

I would separately track the emergence of another genuinely distinct, independently verified mathematical approach to classical elliptic curve cryptanalysis.

These predictions are deliberately different from predicting a practical Bitcoin key recovery.

We could see several substantial mathematical breakthroughs in 2027 while deployed Bitcoin cryptography remains beyond anyone's demonstrated computational reach.

My belief in further breakthroughs has increased substantially more than my belief in an immediate practical attack.

## Did Kiltz already resolve this?

*December 17, 2026*

I gave the field a little over a year. The interval between [Zhang’s preprint](https://hexagonmath.org/2612.02490v1) and [Kiltz’s](https://hexagonmath.org/2612.03048v1) was about a day.

Zhang claimed a leading constant of √12, about 3.46. My cutoff was 3. Kiltz claims **2**. This is the constant in an asymptotic running time. It tells you very little by itself about the cost of recovering a Bitcoin key today.

There’s an ambiguity in my forecast that I wish I’d caught yesterday. What do you get for free when you’re handed the problem?

| What the algorithm gets | What Kiltz claims at constant 2 |
|---|---|
| The prime factorization of the order of the base point or of the curve group | Deterministic worst-case time |
| Neither factorization | Randomized algorithm with the bound in expectation |

The distinction is in [Corollary 1.2, on the first page](https://hexagonmath.org/pdf/2612.03048v1#page=1). A base point of publicly known prime order comes with its factorization for free. That’s a very natural case to care about. But I wrote “general prime-field elliptic curves” and “under comparable computational assumptions.” Zhang’s general problem makes the algorithm do more of the work.

**On the known-prime-order reading, independent verification could settle the bet today. On the stricter reading, even a perfect proof of Kiltz’s paper as written would leave it open.** I’ll keep the stricter reading for scoring and report both. I’ve left the original wording above.

### What would count as an independent check?

I’d want someone independent to check that the argument works for every input it promises to handle and that the full computation fits the claimed worst-case bit bound, including any preprocessing. For the stricter reading I’d also need a deterministic guarantee at constant 3 or better without being handed either factorization. There’s room between 2 and 3. Nobody has to defend the last decimal place of the stronger claim to resolve mine.

There’s a useful example of how easy it is to overcount the evidence in [Sussman’s Lean project](https://github.com/jacobalansussman/ec-dlog-lhalf2-lean). The two headline theorems take a substantial piece of algebraic geometry as a hypothesis, called `FourfoldSumBridge`. Lean can check the implication while leaving the hypothesis open. An independent review needs to cover that mathematics too. A careful human proof check would count.

The [separate pull request for Zhang’s explicit bound](https://github.com/kzoacn/math/pull/7) concerns √12. Even if it checks out completely, we’re still on the wrong side of 3.

### How many discoveries was that?

Kiltz [credits several proposals for special families of curves](https://hexagonmath.org/pdf/2612.03048v1#page=3). Their proposed √6 is already below 3, but the restriction to those families matters. Meanwhile, [another project](https://github.com/LucBefpon/elliptic-logarithms-lean#timeline) reports publishing a hash of a draft nearly eight hours before Zhang’s elliptic-curve release commit. It also credits Zhang’s earlier finite-field work. The timestamps are evidence of overlapping work, weak evidence of priority and even weaker evidence of independence.

[Cypher Stack’s finite-size study](https://github.com/cypherstack/ecdlp-golf) asks the other question. At 256 bits their cost models for Zhang’s approach still put it far behind conventional methods. Kiltz says his own result is impractical at that size too.

[Scott Aaronson has also weighed in](https://scottaaronson.blog/?p=10496), raising related concerns about the implications of AI-assisted cryptanalysis and the urgency of migration.

So we have one observation for the clock I proposed yesterday. It took about a day for a paper claiming a substantially better bound to appear. **The clock measuring time to an independently checked improvement is still running.**

## Watch the interval

Cryptographic security is generally described in units of computational expenditure.

That remains necessary. But it is becoming insufficient.

Security estimates are conditional on a state of mathematical knowledge. If the process generating that knowledge changes, our uncertainty about future security changes with it.

The interesting development of December 2026 is not that a classical computer can presently break Bitcoin.

It is that we may be witnessing the emergence of an AI-assisted process for producing, verifying and accumulating mathematical advances in cryptanalysis at a pace that would have been difficult to imagine even a year ago.

The most revealing observation may be how long we have to wait for the next independently verified breakthrough.

And whether the wait after that is shorter.

---

**Sources and verification notes**

- [Akshima et al., A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm](https://opencryptology.org/2026/3187.pdf)
- [Liu, Zhang and Ren, A Deterministic Subexponential-time Algorithm for the Discrete Logarithm Problem](https://opencryptology.org/2026/3020.pdf)
- [Kaiyi Zhang, research releases and Lean formalizations](https://github.com/kzoacn/math/releases)
- [Independent formal-verification report, December 16](https://github.com/kzoacn/math/issues/2)
- [Zhang's finite-field discrete logarithm research and AI provenance statement](https://hexagonmath.org/2612.01628v1)
- [Zhang's elliptic curve preprint](https://hexagonmath.org/2612.02490v1)
- [CurveSmash secp256k1 leaderboard](https://www.yukon.org/curvesmash?track=secp256k1-ecdlp)
- [The Slope, the Cliff, and the Clock](https://www.nikete.com/curvesmash-bitcoin-post-quantum)

The formal verification discussed above was reported by independent researchers; I have not personally reproduced it. The available evidence does not establish a practical break of secp256k1. The discovery-rate model is illustrative and does not constitute an empirically fitted forecast.

*Disclosure: I hold a short position in Strategy (MSTR).*
