---
layout: post
title: "The cryptanalytic clock is speeding up"
permalink: next-elliptic-curve-breakthrough
math: true
---

*December 16, 2026*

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

Nevertheless, the sequence is remarkable.

We are seeing progress on a mathematical problem that resisted sustained research for decades, using several increasingly distinct approaches, with AI systems contributing substantially to the discovery and verification process.

The question is whether we are observing an exceptional cluster of discoveries or the emergence of a new research regime.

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

## Why Bitcoin is an unusually interesting case

Bitcoin creates an extraordinary economic incentive for advances in cryptanalysis.

A successful attack on its underlying signature scheme would not simply constitute a publishable result or qualify for a conventional security bounty. It could affect control over assets worth billions of dollars.

The precise value that could actually be realized would depend on market repricing, protocol responses and the ownership structure of the affected funds.

Nevertheless, Bitcoin creates a substantial implicit reward for undermining its own cryptographic assumptions.

The financial incentive to invest in cryptanalytic research exists independently of whether researchers believe the entire system can be broken.

Meanwhile, the defensive response requires collective action.

Individual holders can migrate to safer cryptographic arrangements. Large custodians are already demonstrating that substantial operational exposure can be reduced.

But holders who migrate remain economically exposed to the fate of holders who cannot or will not migrate.

The problem of dormant coins is therefore not eliminated by solving the technical problem of introducing better signatures.

If existing signatures cease to provide reliable evidence of ownership, Bitcoin faces a choice between recognizing potentially illegitimate spending, extinguishing potentially legitimate property rights, or introducing another mechanism for adjudicating ownership.

These choices are politically and economically different. None follows automatically from a mathematical theorem.

The time Bitcoin needs to resolve this disagreement may be considerably longer than the interval between future cryptanalytic discoveries.

That is the dangerous mismatch.

## The strongest argument against this interpretation

We should be extremely careful about inferring acceleration from a small, selected set of research successes.

The December papers may represent months of work released within a short interval. We do not know how many unsuccessful AI-assisted research attempts preceded them. Several results are correlated, and formal verification of a theorem is not equivalent to verification that the theorem answers the intended cryptographic question.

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
