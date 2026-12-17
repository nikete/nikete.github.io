---
layout: post
title: "Twenty-four hours after L[1/2]: follow-ups, barriers, and parallel methods"
date: 2026-12-17 05:00:00 +0000
permalink: /discrete-log-advances-after-zhang/
math: true
---

*December 17, 2026*

In [*The Slope, the Cliff, and the Clock*](https://www.nikete.com/curvesmash-bitcoin-post-quantum) and [*The cryptanalytic clock is speeding up*](https://www.nikete.com/next-elliptic-curve-breakthrough), I argued that Bitcoin's risk is governed by two distinct clocks: how fast solvers grind down concrete cost inside an existing attack, and how often genuinely new algorithmic families appear. Yesterday I put roughly even odds on seeing an independently checked, unconditional classical algorithm for general prime-field elliptic curves with worst-case deterministic time $$L_q[1/2, 3]$$ or better by the end of 2027.

Within roughly twenty-four hours of Kaiyi Zhang posting [his three redacted Codex research transcripts](https://github.com/kzoacn/math/tree/main/transcripts/en) and accompanying preprints, the public literature moved across every thread in those transcripts at once. Follow-up papers have already proposed lowering the general elliptic-curve constant from $$\sqrt{12} \approx 3.464$$ to $$2.0$$, cutting the special-family constant for curves like `secp256k1` to $$\sqrt{6} \approx 2.449$$, pulling the modeled crossover below generic square-root search from six figures of bits down to roughly $$8{,}600$$–$$13{,}700$$ bits, and extending polynomial-time discrete logarithms from characteristic two to every fixed odd prime characteristic.

Just as important, the first concrete audits also arrived on the same day—proving structural barriers inside Zhang's wave-interference paradigm that explain why 256-bit `secp256k1` remains untouched today even as the asymptotic frontier moves rapidly.

## What Zhang's three transcripts established—and left open

Each of the three English transcripts in [`kzoacn/math/transcripts/en`](https://github.com/kzoacn/math/tree/main/transcripts/en) marks both a claimed breakthrough and an explicit frontier left open at the end of the session:

| Transcript | Problem | Headline result and verification scope | Left open in transcript |
|---|---|---|---|
| [`01-lattice-gaussian-sums.md`](https://github.com/kzoacn/math/blob/main/transcripts/en/01-lattice-gaussian-sums.md) | General finite fields $$\mathbb{F}_q^\times$$ ($$q = p^m$$) | Deterministic $$L_q[1/2, 2\sqrt{6}]$$ ($$c \approx 4.899$$) bit time, $$(\log q)^{O(1)}$$ space, unconditional, no smoothness tests ([`hexagon:2612.01628v2`](https://hexagonmath.org/2612.01628v2), Dec 13). Lean 4 covers correctness and weighted count. | Lowering $$c$$, breaking $$L[1/2]$$ without smoothness, and integer factorization (where Zhang noted he got nowhere). |
| [`02-polytime-bin.md`](https://github.com/kzoacn/math/blob/main/transcripts/en/02-polytime-bin.md) | Binary fields $$\mathbb{F}_{2^n}^\times$$ | Deterministic $$\widetilde{O}(n^{14})$$ time and $$\widetilde{O}(n^9)$$ space via cyclic elliptic-curve isogeny, quartic plane sections, and two-round interpolation ([`hexagon:2612.02048v1`](https://hexagonmath.org/2612.02048v1) / [`2612.02475v1`](https://hexagonmath.org/2612.02475v1), Dec 14–16). Lean 4 proves single-tape polynomial time with huge existential exponent $$2^{2^{1139}}$$. | Unverified end-of-session hand derivations toward $$n^{9.8+o(1)}$$ time (or $$n^{13.2+o(1)}$$ in $$\widetilde{O}(n^4)$$ space); odd characteristics. |
| [`03-ecdlp.md`](https://github.com/kzoacn/math/blob/main/transcripts/en/03-ecdlp.md) | Elliptic curves $$E/\mathbb{F}_q$$ | Prose single-tape $$L_q[1/2, \sqrt{12}]$$ via elliptic nets, spheres, Tate deformation, and lattice Gaussian sums ([`hexagon:2612.02490v1`](https://hexagonmath.org/2612.02490v1), Dec 15–16); unconditional Lean 4 + Nanoda/con-leche proof of single-tape $$L_q[1/2, c]$$ for existential $$c > 0$$ ([`ec-dlog-lean-v1`](https://github.com/kzoacn/math/releases/tag/ec-dlog-lean-v1)); end-of-transcript polynomial-time draft for **supersingular** curves over $$\mathbb{F}_{2^m}$$. | Phase 2 ($$L_q[1/3, O(1)]$$), Phase 3 (quasipolynomial), and Phase 4 (polynomial) for general and ordinary curves. |

All of Zhang's preprints disclose that they are primarily AI-generated (OpenAI Codex / GPT-6.3 Astra) and await independent human peer review. That same caveat applies to most of the follow-ups below.

## Elliptic curves: one day of follow-ups, and a newly proved wall

Within a day of Zhang's elliptic-curve preprints, four distinct lines of follow-up work landed in public repositories. Together they show both how quickly an AI-assisted ecosystem compresses a new construction and why concrete constants inside Zhang's framework hit a hard architectural floor.

### Eike Kiltz's $$L_q[1/2, 2]$$ construction via four theta functions on $$E^4$$

In [*Elliptic Curve Discrete Logarithms in $$L[1/2, 2]$$ Time*](https://hexagonmath.org/2612.03048v1) (December 16, AI-generated with OpenAI Codex 6.3 and not yet human-checked or formalized in Lean), Eike Kiltz replaces Zhang's elliptic-net sphere weights with an abelian-variety construction on $$E^4$$. Given $$P$$ and $$Q = [x]P$$, the algorithm forms a subgroup $$H \subset E^4$$ of order $$\ell^2$$ encoding $$x$$, sums a product of four theta functions over $$[\ell]Z + H$$, and extracts four linear equations from the zeros on small torsion grids to reconstruct a polynomial determining $$x$$. Splitting that sum into two nested sums of length $$\ell$$ lets consistent scaling preserve cancellation while evaluating the outer sum with only $$2^{O(\sqrt{\log \ell})}$$ inner sums.

That cuts the general leading constant for arbitrary $$E/\mathbb{F}_q$$ from $$\sqrt{12} \approx 3.464$$ down to **$$2.0$$**:

- Deterministic $$L_q[1/2, 2]$$ worst-case bit time using $$2^{O(\sqrt{\log q})}$$ working bits when given a prime factorization of $$\#E(\mathbb{F}_q)$$ or $$\mathrm{ord}(P)$$.
- Las Vegas expected $$L_q[1/2, 2]$$ time and at most $$L_q[1/2, 1/2]$$ working bits without order information.
- Deterministic $$L_\ell[1/2, 2]$$ time and $$2^{O(\sqrt{\log \ell})}$$ space in a known prime-order-$$\ell$$ subgroup when $$\log q = (\log \ell)^{O(1)}$$.

Does this already settle the $$L_q[1/2, 3]$$ benchmark forecast from my previous post? **Not yet.** The paper is brand-new, unreviewed by humans, and has no Lean formalization, and its deterministic $$L_q[1/2, 2]$$ guarantee relies on supplied order or factorization inputs rather than running unconditionally on arbitrary unfactored curves. Kiltz also notes explicitly that large hidden constants keep the method impractical for NIST P-256 and `secp256k1`.

### CM/GLV $$\sqrt{6}$$ reductions on `secp256k1` and the "seesaw lock"

For curves with small complex multiplication—specifically ordinary $$j = 0$$ curves such as Bitcoin's `secp256k1` ($$y^2 = x^3 + 7$$) and $$j = 1728$$ curves—two independent notes posted on December 16 by Raullen Chai and Xinxin Fan ([`raullenchai/open-research/secp256k1-lhalf`](https://github.com/raullenchai/open-research/tree/main/secp256k1-lhalf)) and Panu Horsmalahti ([`panuhorsmalahti/ecdlp-cm-lhalf-improvements`](https://github.com/panuhorsmalahti/ecdlp-cm-lhalf-improvements), [PR #6 on `kzoacn/math`](https://github.com/kzoacn/math/pull/6)) use the CM/GLV Frobenius matrix annihilator

$$\pi_p - 1 = (A - 1)I + BJ, \qquad |A|, |B| = O(\sqrt{p}),$$

on rank-4 paired columns $$(P, \phi(P), Q, \phi(Q))$$ to cut the scalar height in half. Rebalancing block parameters lowers Zhang's asymptotic constant for those families from $$\sqrt{12}$$ to **$$\sqrt{6} \approx 2.449$$**, which drops the *bare* 256-bit leading term $$\exp(c\sqrt{\ln q \ln\ln q})$$ from roughly $$2^{151.5}$$ to $$2^{107.1}$$.

Crucially, [Chai and Fan](https://github.com/raullenchai/open-research/blob/main/secp256k1-lhalf/paper/secp256k1_lhalf_short_note.pdf) did not stop at the bare leading term. They audited the full nested loop count $$D_* \times \text{leading term}$$ at 256 bits, introduced hexagonal digit grids and a faster lattice-sum base ($$6^2$$ per dimension) that shrinks `secp256k1` internal lattice dimension from $$1{,}059$$ to $$64$$ and modeled 256-bit operations from $$\sim 2^{7971}$$ down to $$\sim 2^{1490}$$ (using $$\sim 2^{203}$$ bits of memory)—and then **proved an architectural seesaw lock** inside Zhang's wave-interference pipeline:

- Choosing small digit blocks to keep the outer polynomial and carry loops below Pollard's $$\rho$$ forces a 128-bit GLV key split across many blocks, driving the coupled lattice dimension above $$131$$–$$156$$ and causing lattice summation to explode.
- Choosing large blocks to keep the lattice dimension near $$64$$ blows the outer polynomial and carry tables past $$2^{330}$$.
- Even if an adversary got CRT primes, carry shifts, and interval smoothing completely for free, the bare seesaw floor at 256 bits stays above **$$2^{570.7}$$ operations**—and above **$$2^{234.7}$$ operations** even with an idealized $$2^r$$-time lattice oracle, over $$2^{108}$$ times slower than Pollard's $$\rho$$ ($$\sim 2^{126.5}$$–$$2^{128}$$ group operations).

### Concrete crossover compression (`ecdlp-golf`) and formalization PRs

Separately, Cypher Stack and Freeman Slaughter's [`ecdlp-golf`](https://github.com/cypherstack/ecdlp-golf) release (December 16, synthesizing fourteen follow-up studies by AI agents alongside Python verification suites) reduces Zhang's rank-$$s$$ lattice mass factor from $$2304^s$$ to $$16^s$$ via positive Gaussian masses. That pulls the modeled crossover against square-root search down from Zhang's $$122{,}080$$–$$266{,}925$$ bits to **$$8{,}608$$–$$13{,}728$$ bits**, while still leaving 256-bit `secp256k1` at $$2^{701.2}$$–$$2^{885.9}$$ modeled bit operations—and proving unconditional structural barriers against sign recovery by products, linear integration over scales, and single-relation isogeny parametrization. Elsewhere, Oscar Riveros's [Lemma 6.1 refinement](https://github.com/maxtuno/riveros_obras_completas/blob/main/Disjoint_Cover_Lemma_6_1_Riveros.pdf) trims weight-table support from $$O(hB^2)$$ to $$O(hB)$$ in verified cases, while unmerged pull requests on `kzoacn/math` now claim a Lean 4.37 arithmetic-cost proof of $$\sqrt{12}$$ ([PR #4](https://github.com/kzoacn/math/pull/4)) and a full single-tape `TM0` Lean 4 formalization of Theorem 1.2's $$\sqrt{12}$$ bound ([PR #7](https://github.com/kzoacn/math/pull/7)).

| ECDLP method | Asymptotic bound | Modeled 256-bit cost | Modeled crossover vs. $$\sqrt{q}$$ | Verification status |
|---|---|---|---|---|
| Pollard's $$\rho$$ / GLV | $$O(\sqrt{q})$$ | $$\sim 2^{126.5}$$–$$2^{128}$$ EC ops | Baseline | Classical textbook |
| Zhang (`ec-dlog-lean` + `ec-dlog-sqrt12`) | $$L_q[1/2, c]$$ (Lean); $$L_q[1/2, \sqrt{12}]$$ (prose) | Bare $$2^{151.5}$$; modeled $$\sim 2^{7971}$$ ops (Chai–Fan) | $$122{,}080$$–$$266{,}925$$ bits | Existential $$c$$ checked in Lean 4; $$\sqrt{12}$$ PRs pending |
| Chai–Fan / Horsmalahti (CM $$j = 0, 1728$$) | Proposed $$L_q[1/2, \sqrt{6}]$$ | Bare $$2^{107.1}$$; modeled $$\sim 2^{1490}$$ ($$\ge 2^{234.7}$$ oracle floor) | Never beats $$\rho$$ at 256 bits | Python checks; unreviewed |
| Cypher Stack (`ecdlp-golf`) | $$L_q[1/2, \sqrt{12}]$$ (improved $$D_*$$) | $$2^{701.2}$$–$$2^{885.9}$$ bit ops | $$8{,}608$$–$$13{,}728$$ bits | Python + mutant tests; unreviewed |
| Kiltz (`E^4` theta functions) | $$L_q[1/2, 2]$$ (order/factorization input or Las Vegas) | Impractical (hidden constants unquantified) | Asymptotic only | AI-generated; unreviewed |

## The other two transcripts: odd characteristic, general finite fields, and factoring

Progress has been just as rapid on the finite-field and factoring threads from Transcripts 01 and 02—again via both direct extensions and completely different methods:

- **Fixed odd characteristic joins binary fields in polynomial time.** In [*Deterministic Polynomial-Time Discrete Logarithms in Finite Fields of Fixed Odd Characteristic: With Large Constants*](https://hexagonmath.org/2612.02168v3) (December 14–15, generated primarily by GPT-6.3 Astra), an anonymous author extends Zhang's $$\mathbb{F}_{2^n}^\times$$ technique to every fixed odd prime characteristic $$p$$ in deterministic $$(pn)^{O(1)}$$ bit operations—polynomial in input size whenever $$p \le n^{O(1)}$$—by constructing curves with two rational 2-torsion points on the quotient. Unlike the binary-field paper's unformalized multitape exponent, its top-level theorem (`EndToEnd.verified`) is machine-checked end to end in Lean 4.19 / Mathlib using only standard axioms ([`Mehrak25519/odd-dlog-lean`](https://github.com/Mehrak25519/odd-dlog-lean)).
- **Sub-quasipolynomial small characteristic via index calculus.** Working along the classical Frobenius-representation descent lineage (Barbulescu–Gaudry–Joux–Thomé, Kleinjung–Wesolowski, Lido) rather than elliptic-quartic interpolation, Google's Cogentic multi-agent system announced on November 25 a zero-error Las Vegas algorithm for fixed-characteristic finite fields in expected time $$(pn)^{o(\log n)}$$ ([`google-research/cogentic_research_papers/discrete_logarithm`](https://github.com/google-research/google-research/tree/master/cogentic_research_papers/discrete_logarithm)).
- **General finite-field DLP without smoothness.** Heuristic NFS/FFS/TNFS already runs in $$L_q[1/3]$$, so Zhang's $$L_q[1/2, 2\sqrt{6}]$$ is notable specifically for being deterministic, unconditional, polynomial-space, and free of smoothness conjectures. An independent deterministic polynomial-space baseline comes from Diana Sulmone ([`hexagon:2612.00587v1`](https://hexagonmath.org/pdf/2612.00587v1), [`Palomar`](https://palomar-registry.org/entry?id=PALOMAR-2026-12-07-000047&version=1), Dec 4–7), whose Lean 4.35-verified Turing machine runs in $$2^{O(b/\sqrt{\log b})}$$ across every finite field via counting methods.
- **Integer factorization (where Zhang's transcript stalled).** Two separate non-Gaussian lines reported asymptotic breakthroughs this fall: Google's Cogentic ([`hexagon:2611.01427v1`](https://hexagonmath.org/2611.01427v1), [repository](https://github.com/google-research/google-research/tree/master/cogentic_research_papers), Nov 25) claims **unconditional** randomized $$L_N[1/3, O(1)]$$ factoring (with a theoretical constant around $$105$$, improving Lenstra–Pomerance's rigorous $$L[1/2, 1]$$) and unconditional deterministic $$L_N[3/4, o(1)]$$ factoring (improving Harvey's $$N^{1/5}$$), while an October 28 [Palomar entry](https://palomar-registry.org/entry.html?id=PALOMAR-2026-10-28-000015&version=1) proves a deterministic $$N^{o(1)}$$ factoring machine in Lean 4 using Schönhage–Strassen check networks and the October 2026 3-SAT counting engine.

## Four genuinely different classical paradigms for elliptic curves

In [*The cryptanalytic clock is speeding up*](https://www.nikete.com/next-elliptic-curve-breakthrough), I stressed tracking the **mathematical dependency graph**: a hundred tweaks inside one family are not a hundred independent breakthroughs. Stepping back, classical elliptic-curve cryptanalysis now spans four genuinely distinct paradigms (with quantum Shor arithmetic forming a fifth, hardware-gated track):

1. **Generic group search and kernel engineering:** Pollard's $$\rho$$ and stored-leaf birthday algorithms, including [`CurveSmash`](https://www.yukon.org/curvesmash?track=secp256k1-ecdlp)'s memory-blind `secp256k1-ecdlp` frontier (down near `122.57` bits using up to $$2^{140}$$ bytes of unpenalized memory), all bounded below by the generic $$\sqrt{n}$$ square-root barrier.
2. **ETH-refutation tensor-network contraction:** Triggered by October's claimed refutations of the Exponential Time Hypothesis—[Akshima et al.](https://eprint.iacr.org/2026/3187) ([`bochum-crypto/subexponential-ecdl`](https://github.com/bochum-crypto/subexponential-ecdl)) in expected $$2^{O(b/(\log b)^{1/4})}$$ time, followed by deterministic variants from [Liu, Zhang & Ren](https://eprint.iacr.org/2026/3020), [Saroha](https://eprint.iacr.org/2026/3145) (fixing parameter thresholds below $$2^{2^{524279}}$$ and extending to arbitrary curves), and [Sulmone](https://hexagonmath.org/2612.00740v2) ([Palomar](https://palomar-registry.org/entry?id=PALOMAR-2026-12-07-000062&version=1)) in $$2^{O(b/\sqrt{\log b})}$$ time.
3. **Index calculus with Semaev summation polynomials:** [Kaarel Kaarelson's `fast-ecdlp`](https://github.com/kaarelkaarelson/fast-ecdlp) (Oct 31 / Nov 1) combines Semaev's decomposition with a Lean-verified $$p^{o(1)}$$ ETH-counting solver to reach Las Vegas expected time $$p^{2/m+o(1)}$$ for any fixed $$m \ge 2$$—beating Pollard's $$\rho$$ for $$m \ge 5$$, though its current base-case crossover sits around $$\log_2 \log_2 p \ge 6.292 \times 10^7$$.
4. **Global wave interference (elliptic nets, theta functions, and lattice Gaussian sums):** Zhang's $$\sqrt{12}$$ construction, Chai–Fan / Horsmalahti's CM $$\sqrt{6}$$ adaptation, Cypher Stack's `ecdlp-golf`, and Kiltz's $$E^4$$ theta-function $$L[1/2, 2]$$ algorithm.

Meanwhile, quantum circuit compilers remain a separate track: recent resource estimates ([`ePrint 2026/2014`](https://eprint.iacr.org/2026/2014) at $$(5/2)n + o(n)$$ logical qubits and $$\widetilde{O}(n^2)$$ Toffoli gates, [`arXiv:2606.02235`](https://arxiv.org/html/2606.02235v1), and [`arXiv:2612.13694`](https://arxiv.org/html/2612.13694v1)) continue shrinking gate and distributed-QPU budgets while still awaiting fault-tolerant hardware.

## Where the next vertical cliff would have to come from

Because Chai–Fan's seesaw lock and `ecdlp-golf`'s structural barriers show why incremental constant-chasing inside Zhang's exact sphere-summation loop hits a concrete wall far above $$2^{128}$$, the real mathematical cliff to watch is whether any of four open gaps gives way:

1. **Auditing Kiltz's $$E^4$$ theta-function scheme:** Does replacing elliptic-net sphere shells with two nested theta sums over $$E^4$$ bypass the Chai–Fan seesaw floor, and can CM/GLV structure push Kiltz's $$c = 2$$ down toward $$\sqrt{2}$$—and survive formal verification in Lean?
2. **Breaking `03-ecdlp`'s Phase 2 ($$L_q[1/3]$$) via a non-wave-interference method:** Every $$L[1/2]$$ construction so far sums complex waves across all candidate exponents simultaneously rather than harvesting sparse relations point by point. A genuine cliff would either turn higher-dimensional theta zeros into a relation-harvesting / descent engine, pair Semaev summation polynomials or Weil descent with a structured algebraic solver rather than a generic ETH-counting machine, or solve **ordinary** elliptic curves over $$\mathbb{F}_{2^m}$$ in polynomial time (where Zhang's transcript reached only supersingular curves).
3. **Bridging small-to-medium characteristic:** Both Zhang ($$\mathbb{F}_{2^n}^\times$$) and `Mehrak25519` ($$\mathbb{F}_{p^n}^\times$$) cost $$(pn)^{O(1)}$$ with large constants; cutting the concrete polynomial degree well below $$n^{9.8}$$–$$n^{14}$$ or weakening the polynomial dependence on $$p$$ would test how far the curve-interpolation paradigm travels.
4. **Unconditional $$L_q[1/3]$$ for general finite fields and smoothness-free factoring:** Transferring Kiltz's two-sum cancellation or Cogentic's unconditional $$L_N[1/3]$$ machinery across the discrete-log / factoring boundary.

None of these public results compromises Bitcoin's 256-bit keys today. In fact, the rapid appearance of the seesaw barrier is a textbook example of why separating *asymptotic discoveries* from *concrete key-recovery costs* prevents unnecessary panic. Yet watching an open problem generate an $$L_q[1/2, 2]$$ paper, independent $$\sqrt{6}$$ CM reductions, a 14-paper crossover synthesis, an odd-characteristic polynomial-time Lean proof, and external Theorem 1.2 formalization PRs inside roughly twenty-four hours reinforces the thesis of the previous two posts: the bottleneck in cryptanalysis is shifting from years of human derivation to days of parallel AI search and machine-checked verification, and Bitcoin's migration governance cannot rely on slow mathematical timelines.

---

**Sources and verification notes**

- [Kaiyi Zhang, redacted English research transcripts (`01-lattice-gaussian-sums.md`, `02-polytime-bin.md`, `03-ecdlp.md`)](https://github.com/kzoacn/math/tree/main/transcripts/en) and [releases](https://github.com/kzoacn/math/releases) (Dec 13–16, 2026)
- [Eike Kiltz, *Elliptic Curve Discrete Logarithms in L[1/2, 2] Time* (`hexagon:2612.03048v1`)](https://hexagonmath.org/2612.03048v1) (Dec 16, 2026)
- [Raullen Chai & Xinxin Fan, `secp256k1-lhalf` (`L[1/2, √6]` and 256-bit seesaw lock)](https://github.com/raullenchai/open-research/tree/main/secp256k1-lhalf) (Dec 16, 2026)
- [Panu Horsmalahti, `ecdlp-cm-lhalf-improvements`](https://github.com/panuhorsmalahti/ecdlp-cm-lhalf-improvements) and [`kzoacn/math` PR #6](https://github.com/kzoacn/math/pull/6) (Dec 16, 2026)
- [Cypher Stack & Freeman Slaughter, `ecdlp-golf` (14 studies and structural barriers)](https://github.com/cypherstack/ecdlp-golf) (Dec 16, 2026)
- [Oscar Riveros, *Disjoint Cover for Lemma 6.1*](https://github.com/maxtuno/riveros_obras_completas/blob/main/Disjoint_Cover_Lemma_6_1_Riveros.pdf) (Dec 16, 2026)
- [`kzoacn/math` PR #7 (single-tape `TM0` Theorem 1.2 formalization)](https://github.com/kzoacn/math/pull/7) and [PR #4 (Lean 4.37 arithmetic cost model)](https://github.com/kzoacn/math/pull/4) (Dec 16–17, 2026)
- [Anonymous, *Deterministic Polynomial-Time Discrete Logarithms in Finite Fields of Fixed Odd Characteristic* (`hexagon:2612.02168v3`)](https://hexagonmath.org/2612.02168v3) and [`Mehrak25519/odd-dlog-lean`](https://github.com/Mehrak25519/odd-dlog-lean) (Dec 14–15, 2026)
- [Google Cogentic research papers (`discrete_logarithm`, `integer_factorization`, `deterministic_factoring_l34`)](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) and [`hexagon:2611.01427v1`](https://hexagonmath.org/2611.01427v1) (Nov 25, 2026)
- [Diana Sulmone, general finite-field DLP (`hexagon:2612.00587v1` / Palomar)](https://palomar-registry.org/entry?id=PALOMAR-2026-12-07-000047&version=1), [every-curve ECDLP (`hexagon:2612.00740v2` / Palomar)](https://palomar-registry.org/entry?id=PALOMAR-2026-12-07-000062&version=1), and [Palomar deterministic `N^{o(1)}` factoring entry](https://palomar-registry.org/entry.html?id=PALOMAR-2026-10-28-000015&version=1)
- [Kaarel Kaarelson, `fast-ecdlp` (Semaev index calculus + ETH counting engine)](https://github.com/kaarelkaarelson/fast-ecdlp) (Oct 31–Nov 1, 2026)
- [Akshima et al. (`ePrint 2026/3187`)](https://eprint.iacr.org/2026/3187), [Liu, Zhang & Ren (`ePrint 2026/3020`)](https://eprint.iacr.org/2026/3020), and [Saroha (`ePrint 2026/3145`)](https://eprint.iacr.org/2026/3145)
- Quantum ECDLP circuit updates: [`ePrint 2026/2014`](https://eprint.iacr.org/2026/2014), [`arXiv:2606.02235`](https://arxiv.org/html/2606.02235v1), and [`arXiv:2612.13694`](https://arxiv.org/html/2612.13694v1)
- Prior posts: [*The Slope, the Cliff, and the Clock*](https://www.nikete.com/curvesmash-bitcoin-post-quantum) and [*The cryptanalytic clock is speeding up*](https://www.nikete.com/next-elliptic-curve-breakthrough)

Most of the December 13–17 preprints and follow-up studies cited above are explicitly labeled as primarily AI-generated and await independent human peer review; I have not personally re-run every Lean formalization or Python verification suite. Nothing cited above establishes a practical classical break of `secp256k1` or deployed 256-bit elliptic curves.

*Disclosure: I hold a short position in Strategy (MSTR).*
