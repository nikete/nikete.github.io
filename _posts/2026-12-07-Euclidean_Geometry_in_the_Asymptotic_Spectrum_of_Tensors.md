---
layout: post
title: "What AI Math Is Like When It Actually Invents a New Lego Brick"
permalink: euclidean-tensor-spectrum
math: true
---

In his December 7 essay on OpenAI's sub-<em>n</em> log <em>n</em> integer multiplication algorithm, [*What AI math is like*](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html), Vitalik Buterin examined the September 23, 2026 [integer multiplication preprint](https://github.com/openai/math/blob/main/preprints/Integer-multiplication-below-n-log-n-September-23-2026/paper.pdf) and drew a sharp conclusion: modern AI excels at superhuman recombination of existing mathematical "lego bricks" (fast Fourier transforms, prime-factor / Chinese Remainder Theorem hyper-rectangles, Rader's and Bluestein's algorithms, and batched hypercube Walsh transforms) into towering constructions that no human had the patience to assemble, rather than inventing genuinely new primitives. Yet almost a week before Vitalik's essay, researchers — including Stanford mathematician [Jared Duker Lichtman](https://x.com/jdlichtman/status/2127576567090188736) and Hugging Face chief scientist [Thomas Wolf](https://x.com/Thom_Wolf/status/2127591628366053807) — were already highlighting a far more consequential paper from OpenAI's November 24, 2026 [`openai/math`](https://github.com/openai/math) release that *does* look like genuine theory-building outside math's "convex hull": a brand-new lego brick.

That paper is the 86-page anchor of Family 379, [*Euclidean geometry in the asymptotic spectrum of tensors*](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) — the same release that triggered Scott Aaronson's [*HOLY SHIT HOLY SHIT HOLY SHIT HOLY SHIT*](https://scottaaronson.blog/?p=10379) reaction, a rapid [MathOverflow dissection](https://mathoverflow.net/questions/518206/what-is-the-main-new-idea-in-euclidean-geometry-in-the-asymptotic-spectrum-of-t), an entry on [Wolfram MathWorld](https://mathworld.wolfram.com/AsymptoticSpectrumofTensors.html), and human follow-up preprints within days (e.g. Huanyi Zhou, [`arXiv:2611.38525`](https://arxiv.org/abs/2611.38525)). What makes this paper extraordinary is not just that it proves a clean, unexpected theorem about tensors, nor even that its core finite-dimensional machinery is [machine-checked in Lean 4](https://github.com/openai/math/blob/main/lean/docs/379.md). It is that one single new mathematical object — **a Euclidean geometry living secretly inside Volker Strassen's asymptotic spectrum of tensors** — unlocks a whole wave of famous open problems across complexity theory and combinatorics:

- Optimal lower bounds of $$\Omega(N\sqrt{\log N})$$ for the Discrete Fourier Transform and matching $$n(\log n)^{1/2+o(1)}$$ bounds for multitape integer multiplication ([FFT paper](https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/paper.pdf), [tapes paper](https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/paper.pdf));
- The exact matrix multiplication exponent $$\omega = 9/4$$ over every field ([$$\omega=9/4$$ lower bound](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf), matching OpenAI's October 2 complex [upper bound](https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf) and its subsequent extension to every field by Lü and Amanov–van den Berg–Zuiddam);
- Complete separation of Valiant's arithmetic complexity hierarchy, $$\mathrm{VF} \subsetneq \mathrm{VBP} \subsetneq \mathrm{VP} \subsetneq \mathrm{VNP}$$, over every field, plus superpolynomial circuit lower bounds for directed Hamiltonian cycle and the permanent ([Valiant paper](https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf), [permanent paper](https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf));
- An exponential bound $$M_r(k) \le C_r^k$$ for the Erdős–Rado sunflower conjecture ([sunflower paper](https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/paper.pdf)).

The goal of this post is to explain what this new lego brick *actually is*, why nobody before November 2026 knew it existed, how a wild self-referential contradiction proves it must exist in every dimension, and how — once you hold it in your hand — those landmark results snap into place.

---

## 1. The Lego Brick: Pricing Information by Euclidean Geometry

Imagine you have a finite set of **sites** $$S = \{A, B, C, \dots\}$$ sitting in ordinary Euclidean space $$\mathbb{R}^d$$ (or a real Hilbert space). Think of each site as a room, or a wire port on a circuit board, holding a vector space over a field $$F$$. A **tensor** on $$S$$ is just an array of numbers indexed by one label per site — equivalently, a multilinear computation or quantum state shared across the rooms.

Now ask: how do you prove a *lower bound* showing that one tensor $$T$$ (say, a Fourier transform or a matrix multiplication) **cannot** be built out of fewer than $$R$$ rank-1 pieces, or out of a small circuit?

In 1988, Volker Strassen ([*The asymptotic spectrum of tensors*](https://doi.org/10.1515/crll.1988.384.102)) showed that every asymptotic lower bound on tensor computation comes from **spectral points** — functions $$\phi$$ that assign a nonnegative real number to every tensor on a fixed set of sites $$S$$ and obey four clean rules: monotonicity under local linear maps, multiplicativity under tensor products ($$\phi(T \otimes U) = \phi(T)\phi(U)$$), additivity under direct sums ($$\phi(T \oplus U) = \phi(T) + \phi(U)$$), and normalization $$\phi(0) = 0$$, $$\phi(1) = 1$$ (which forces any $$q$$-state diagonal broadcast $$\Delta_S(q)$$ across all of $$S$$ to have $$\phi(\Delta_S(q)) = q$$).

It is much easier to think in geometric bit-lengths, so fix a positive scale factor $$c > 0$$ for the site set $$S$$ (below, $$c$$ will be the mean width $$W(S)$$) and define the **price** of a tensor as the scaled logarithm $$H(T) = c \log_2 \phi(T)$$, with $$H(0) = -\infty$$. Then a valid pricing rule $$H$$ satisfies:

1. **Monotonicity under local work:** If you can turn tensor $$U$$ into tensor $$T$$ using arbitrary linear maps inside each room (without sending signals between rooms), then $$H(T) \le H(U)$$. Local computation is free.
2. **Additivity for independent parallel tasks:** Running two independent tensors side by side adds their prices: $$H(T \otimes U) = H(T) + H(U)$$.
3. **Scaled log-sum-exp for branching (direct sums):** Because $$\phi(T \oplus U) = \phi(T) + \phi(U)$$ and $$\phi(T) = 2^{H(T)/c}$$, a direct sum obeys $$2^{H(T \oplus U)/c} = 2^{H(T)/c} + 2^{H(U)/c}$$. In particular, an ordinary or direct sum of $$R$$ tensors of price at most $$P$$ on $$S$$ has total price at most $$P + c \log_2 R$$.
4. **Calibration:** A trivial scalar (and any nonzero rank-1 tensor) costs $$H(1) = 0$$, while a $$q$$-state shared diagonal $$\Delta_S(q)$$ broadcast across all of $$S$$ costs $$H(\Delta_S(q)) = c \log_2 q$$.

If you own a single valid pricing rule $$H$$, lower bounds become effortless arithmetic: decomposing a target tensor $$T$$ into $$R$$ rank-1 terms (restricting from $$\Delta_S(R)$$) requires $$c \log_2 R \ge H(T)$$, i.e., $$R \ge 2^{H(T)/c}$$ — and more generally, writing $$T$$ as a sum of $$R$$ terms of price at most $$P$$ requires $$R \ge 2^{(H(T) - P)/c}$$. Likewise, building $$T$$ from $$m$$ parallel tensor-product copies of a gadget costing $$p_{\text{gadget}}$$ requires at least $$m \ge H(T) / p_{\text{gadget}}$$ copies.

For almost forty years, however, the cupboard of universal spectral points was shockingly bare. For 3-way tensors over $$\mathbb{C}$$, mathematicians knew the three flattening ranks (cutting one site off from the other two), Strassen's support functionals (which only work on restricted families), and the [quantum functionals](https://ir.cwi.nl/pub/27873) of Christandl, Vrana, and Zuiddam (2018) — which are built out of convex combinations of Shannon/von Neumann entropies across bipartitions. Those tools live inside a simplex of cut weights. They are fundamentally *one-dimensional* along cuts.

Here is the main theorem of [*Euclidean geometry in the asymptotic spectrum of tensors*](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf) (Theorem 1.1):

> **Theorem (Euclidean Spectral Prices).** Over *every* field $$F$$, you can place your sites anywhere in a real Hilbert space $$\mathcal{H}$$ (in particular, in $$\mathbb{R}^d$$ for any finite $$d$$), and there exists a compatible assignment of prices $$H(T; x)$$ to every tensor $$T$$ with its indices placed at sites $$x$$, of the form $$H(T; x) = W(S)\log_2 \phi_S(T)$$ for a spectral point $$\phi_S$$ on each finite site set $$S$$ (and unchanged when enlarging $$S$$), such that:
> 1. **A single bit shared between two sites $$x, y$$** (a "wire" $$\Delta_{\{x,y\}}(2) = e_0 \otimes e_0 + e_1 \otimes e_1$$) costs *exactly* their Euclidean distance:
>
>    $$H\bigl(\Delta_{\{x,y\}}(2)\bigr) = \lVert x - y \rVert_2.$$
> 2. **A single bit broadcast across any finite set of sites $$S \subset \mathcal{H}$$** (the diagonal tensor $$\Delta_S(2) = \sum_{i \in \{0,1\}} \bigotimes_{x \in S} e_i$$) costs *exactly* the **mean width** $$W(S) = W(\operatorname{conv}(S))$$ of the convex hull of $$S$$, normalized so that a segment $$[x, y]$$ has mean width $$\lVert x - y \rVert_2$$.

Pause and let that sink in.

In two dimensions, the normalized mean width of any convex polygon is **half its perimeter** $$P / 2$$ (by Cauchy's surface area formula: averaging a segment's projected width $$L \lvert \cos\theta \rvert$$ over directions gives $$\frac{2}{\pi} L$$, while a convex polygon's average directional width is $$P/\pi$$, so dividing by $$\frac{2}{\pi}$$ gives $$P/2$$).

Try it on a concrete **3–4–5 right triangle** with vertices $$A = (0,0)$$, $$B = (4,0)$$, $$C = (0,3)$$:

- **One shared bit broadcast to $$A, B, C$$** ($$\Delta_{\{A,B,C\}}(2) = e_0^{\otimes 3} + e_1^{\otimes 3}$$): its price is half the perimeter, $$(3 + 4 + 5) / 2 = 6$$.
- **Even wilder — free interior copying:** Drop a fourth site $$z$$ anywhere *inside* the triangle $$ABC$$ and broadcast the exact same shared bit to $$z$$ as well. Because $$z$$ lies inside the convex hull $$\operatorname{conv}(A,B,C)$$, the hull doesn't grow, so the price stays **exactly 6**. Adding an interior copy costs **0 bits**. Move $$z'$$ outside the triangle, however, and the hull stretches like a rubber membrane — you immediately pay half the extra perimeter.
- **Three independent wires around the triangle** (the $$2 \times 2$$ matrix multiplication tensor $$T_2 = \sum_{i,j,k \in \{0,1\}} e_{ik} \otimes e_{ij} \otimes e_{jk}$$): wire $$i$$ spans $$AB$$ (cost 4), wire $$j$$ spans $$BC$$ (cost 5), wire $$k$$ spans $$CA$$ (cost 3). Because prices add across tensor products, the total price is $$3 + 4 + 5 = 12$$ — **exactly double** the cost of a shared bit.

<figure>
  <img src="/images/euclidean-tensor-spectrum/fig1_triangle_and_membrane.svg" alt="Left panel: a 3-4-5 right triangle where one shared bit costs half the perimeter (6) and an interior copy at z is free while an exterior point z' stretches the convex hull. Right panel: three independent wires around the same 3-4-5 triangle (matrix multiplication T_2) cost the full perimeter (12), an exact 2x ratio." />
  <figcaption><strong>Figure 1.</strong> On a 3&ndash;4&ndash;5 right triangle in the Euclidean plane, a single shared bit &Delta;<sub><i>S</i></sub>(2) behaves like a taut convex membrane whose price is half the perimeter (<i>P</i>/2 = 6), making interior copies at <i>z</i> completely free. Three independent wires (the matrix multiplication tensor <i>T</i><sub>2</sub>) add up to the full perimeter (<i>P</i> = 12).</figcaption>
</figure>

Wait: on any triangle in $$\mathbb{R}^2$$, the ratio of three independent wires to one shared bit is always $$P / (P/2) = 2$$, which recovers the trivial lower bound $$\omega \ge 2$$. So why is this Euclidean metric so much more powerful than old cut ranks?

**Because it sees angles, diagonals, and Pythagoras — all at once, inside a single spectral point.**

---

## 2. Why Naïve Cut Averages Die Immediately

Before seeing how the proof works, it is worth feeling *why* you cannot build Euclidean tensor prices out of classical cut ranks.

Suppose you place four sites at the corners of a unit square and try to price tensors by averaging two flattening ranks: take the geometric mean $$\sqrt{\operatorname{rank}_{\text{vert}}(T) \cdot \operatorname{rank}_{\text{horiz}}(T)}$$, which in log-space is the average of the vertical-cut bit count and the horizontal-cut bit count.

Test this on two tiny tensors:
- Let $$U$$ be a single horizontal wire across the top edge. The vertical cut slices it (rank 2), the horizontal cut misses it (rank 1). Geometric mean: $$\sqrt{2 \cdot 1} = \sqrt{2} \approx 1.414$$.
- Let $$V$$ be a single vertical wire down the left edge. The vertical cut misses it (rank 1), the horizontal cut slices it (rank 2). Geometric mean: $$\sqrt{1 \cdot 2} = \sqrt{2} \approx 1.414$$.

Now take their **direct sum** $$U \oplus V$$. Matrix rank adds across direct sums, so the vertical cut has rank $$2 + 1 = 3$$ and the horizontal cut has rank $$1 + 2 = 3$$. Their geometric mean jumps to $$\sqrt{3 \cdot 3} = 3$$ — strictly larger than $$\sqrt{2} + \sqrt{2} = 2\sqrt{2} \approx 2.828$$.

<figure>
  <img src="/images/euclidean-tensor-spectrum/fig2_two_cut_failure.svg" alt="Horizontal wire U has cut ranks (2,1) and geometric mean sqrt(2). Vertical wire V has cut ranks (1,2) and geometric mean sqrt(2). Their direct sum U oplus V has cut ranks (3,3) and geometric mean 3, violating additivity (3 .= 2*sqrt(2)) and giving an L1 Hamming metric that fails CAT(0)." />
  <figcaption><strong>Figure 2.</strong> Why you cannot fake a 2D geometry by averaging cut ranks. Even on a 4-corner square, the geometric mean of vertical and horizontal cut ranks breaks direct-sum additivity (3 &ne; 2&radic;2) and induces an &ell;<sub>1</sub> Hamming metric whose squared diagonals exceed its four squared sides.</figcaption>
</figure>

Two fatal things broke simultaneously:
1. **Algebraic death:** By Cauchy–Schwarz / Minkowski's inequality, any nontrivial geometric average of different cuts is *super-additive* on direct sums, violating Strassen's direct-sum additivity $$\phi(U \oplus V) = \phi(U) + \phi(V)$$.
2. **Geometric death:** Even on pure wires, averaging cuts produces an $$\ell_1$$ (Manhattan) metric, not $$\ell_2$$ (Euclidean). On the unit square with sides $$1/2$$ and diagonals $$1$$, the sum of squared diagonals is $$1^2 + 1^2 = 2$$, strictly exceeding the sum of the four squared sides $$4 \cdot (1/2)^2 = 1$$.

In metric geometry, a space where triangles are "at least as thin as Euclidean triangles" (and every quadrilateral with sides $$a, b, c, d$$ and diagonals $$p, q$$ satisfies $$p^2 + q^2 \le a^2 + b^2 + c^2 + d^2$$) is called a **$$\mathrm{CAT}(0)$$ space** (non-positively curved). Cuts only know $$\ell_1$$. Something completely new has to force $$\ell_2$$ curvature.

---

## 3. Part I of the Proof: Why Only $$\ell_2$$ Can Survive

Here is the first miracle of the paper. Instead of *guessing* a formula for a Euclidean spectral point, the authors flip the question upside down:

> Suppose you already have *any* metric space $$X$$ embedded inside the asymptotic spectrum (meaning a valid pricing rule $$H$$ on $$X$$ where wire cost equals distance $$d(x, y)$$). **What geometries are even algebraically allowed?**

Their answer (Part I, Sections 3–5): **Every spectral metric space is automatically $$\mathrm{CAT}(0)$$, and every normed plane that embeds in the spectrum MUST be Euclidean ($$\ell_2$$).**

How could an abstract algebraic identity on tensors possibly know the Pythagorean theorem?

### The Shifted Crossing Identity

Look at two crossing wires on four terminals: a horizontal wire of bit-width $$nt$$ connecting $$X_+$$ to $$X_-$$, and a vertical wire of bit-width $$nu$$ connecting $$Y_+$$ to $$Y_-$$. Set $$S = t^2 + u^2$$ (in this section $$S$$ is this number, as in the paper, and not the site set) and choose any shift parameter $$\delta \in (-S, S)$$.

**Theorem 4.1 (Shifted Crossing Identity)** splits that pair of crossing wires as an *ordinary sum* of two tensors over the integers $$\mathbb{Z}$$:

$$\text{Wire}_{nt}(X_+, X_-) \otimes \text{Wire}_{nu}(Y_+, Y_-) = T_+ + T_-,$$

where:
- $$T_+$$ factors across the **left/right** cut $$(X_+ Y_+ \mid X_- Y_-)$$ through a single internal bridge wire of bit-width at most $$n\sqrt{S + \delta} + o(n)$$;
- $$T_-$$ factors across the **top/bottom** cut $$(X_+ Y_- \mid X_- Y_+)$$ through a single internal bridge wire of bit-width at most $$n\sqrt{S - \delta} + o(n)$$.

(In a remarkable footnote to the AI-math ecosystem of late 2026, the paper explicitly cites earlier unshifted crossing decompositions by [Claude (Anthropic)](https://hexagonmath.org/2610.00577v1) (Appendix B) and [Kirill Khoruzhii](https://lemmata.iol.berlin/crossing-decomposition), building on Khoruzhii's integral exterior-algebra/fermionic construction over $$\mathbb{Z}$$ — which already specializes to every field — and extracting a shifted coefficient to add the $$\delta$$-shift knob that trades the two energy bounds by equal and opposite amounts)

Now watch this algebraic identity act like a guillotine on non-Euclidean norms.

### Killing the $$\ell_\infty$$ Square in Three Lines

Place the four terminals in a normed plane $$(\mathbb{R}^2, \lVert \cdot \rVert)$$ at $$X_\pm = (\mp 1, 0)$$ and $$Y_\pm = (0, \mp 1)$$ (the midpoints of the sides of the $$\ell_\infty$$ unit square), with equal wire widths $$t = u = 1$$ and $$\delta = 0$$. Then $$S = 1^2 + 1^2 = 2$$, so the crossing's total cost is $$2 + 2 = 4$$, and the internal bridge in both $$T_+$$ and $$T_-$$ has bit-width $$\sqrt{2}$$.

Because the crossing equals $$T_+ + T_-$$, the scaled sum rule implies that **at least one** of $$T_+$$ or $$T_-$$ must have per-$$n$$ price $$\ge 4 - o(1)$$. (Summing two tensors adds at most a constant, the mean width of the site set, to the total price, and that constant vanishes when we divide by $$n \to \infty$$.)

Now remember: the two internal hubs of $$T_+$$ are dummy sites — you are allowed to place them *anywhere* in the plane to make $$T_+$$ as cheap as possible. Start with both hubs at the origin $$(0, 0)$$, where the 4 outer wires have length 1 each (total cost 4) and the bridge has length 0. Now pull the two hubs apart along the $$45^\circ$$ diagonal so that the bridge between them has **norm-length $$\varepsilon$$**. Because the bridge carries $$\sqrt{2}$$ bits, **the bridge always costs $$\sqrt{2}\,\varepsilon$$**. What do we *save* on the four outer wires?

- **In the $$\ell_\infty$$ square norm:** The $$45^\circ$$ vector of $$\ell_\infty$$-length $$\varepsilon/2$$ reaches $$(\varepsilon/2, \varepsilon/2)$$. Every one of the four outer wires shrinks by $$\varepsilon/2$$ (from $$1$$ to $$1 - \varepsilon/2$$). Total outer saving: $$4 \cdot (\varepsilon/2) = 2\varepsilon$$.
  Net change in cost: $$\sqrt{2}\,\varepsilon - 2\varepsilon \approx -0.586\,\varepsilon < 0$$.
  By symmetry, pulling the hubs of $$T_-$$ along the anti-diagonal saves the exact same $$0.586\,\varepsilon$$. So **both** $$T_+$$ and $$T_-$$ cost strictly less than 4 — **contradiction.** The $$\ell_\infty$$ plane cannot exist in the spectrum.
- **In the $$\ell_2$$ Euclidean circle:** The $$45^\circ$$ vector of $$\ell_2$$-length $$\varepsilon/2$$ only reaches $$\bigl(\frac{\varepsilon}{2\sqrt{2}}, \frac{\varepsilon}{2\sqrt{2}}\bigr)$$. Each of the four outer wires shrinks by $$\frac{\varepsilon}{2\sqrt{2}} + O(\varepsilon^2)$$. Total outer saving: $$4 \cdot \frac{\varepsilon}{2\sqrt{2}} = \sqrt{2}\,\varepsilon.$$
  Net change in cost: $$\sqrt{2}\,\varepsilon - \sqrt{2}\,\varepsilon = 0$$. **Exact tie — zero margin to spare.**

<figure>
  <img src="/images/euclidean-tensor-spectrum/fig3_exterior_and_crossing.svg" alt="Left: Shifted Crossing Identity splitting two crossing wires into T_+ (left/right bridge of width sqrt(S+delta)) plus T_- (top/bottom bridge of width sqrt(S-delta)). Right: On the L-infinity square, separating hubs by norm-length epsilon saves 2*epsilon on outer wires while paying only sqrt(2)*epsilon on the bridge, killing L-infinity; on the L2 circle, outer saving sqrt(2)*epsilon exactly ties bridge cost sqrt(2)*epsilon." />
  <figcaption><strong>Figure 3.</strong> The Shifted Crossing Identity (Theorem 4.1) forces Euclidean curvature. Tuning the shift &delta; turns the non-cheating inequality into the dual parallelogram law, killing every non-Euclidean norm and forcing every complete geodesic spectral space to be CAT(0).</figcaption>
</figure>

When you vary the wire widths $$(t, u)$$ and tune the shift $$\delta$$ to its sharpest value, that same "neither $$T_+$$ nor $$T_-$$ can cheat" inequality becomes the **dual parallelogram law**:

$$\lVert tf + ug \rVert_*^2 + \lVert tf - ug \rVert_*^2 \le 2(t^2 + u^2)$$

for all unit dual vectors $$f, g$$. By Jordan–von Neumann, the norm *must* come from an inner product. Apply the same crossing gadget to triangles and their midpoints, and every complete geodesic spectral space is forced to be **$$\mathrm{CAT}(0)$$**.

### Bonus: The Hexagon Squeeze (Why a Shared Bit Costs Half the Perimeter)

Once you *do* have a Euclidean plane in the spectrum, why must a shared bit on a triangle $$T$$ cost exactly half its perimeter $$P/2$$? (In this subsection $$T$$ is a triangle, and $$\delta(\cdot)$$ is the paper's notation for the price of one shared bit on a set of sites; it is unrelated to the shift $$\delta$$ above.) The paper gives a jewel of a proof (Section 5, Theorem 5.3; formalized in [`SpectralFlatLaw.lean`](https://github.com/openai/math/blob/main/lean/OAI/LinearAlgebra/SpectralBooks/SpectralFlatLaw.lean)):

1. **Upper bound ($$\delta(T) \le P/2$$):** Using Behrend's progression-free set trick — the same trick Coppersmith–Winograd used for fast matrix multiplication — three $$n$$-dimensional edge wires (total cost $$P \log_2 n$$) restrict to a shared diagonal of size $$n^{2-o(1)}$$ on $$T$$, giving at most $$P/2$$ per shared bit: $$\delta(T) \le P/2$$ (and identically $$\delta(-T) \le P/2$$ for the reflected triangle $$-T$$).
2. **Minkowski subadditivity from geodesic convexity:** After rescaling so $$\delta$$ is positively homogeneous (Lemma 5.1), joint convexity along geodesics makes $$\delta$$ subadditive under **Minkowski sums**: give a single diagonal one leg per vertex pair $$(x_i, y_j)$$ of $$K \times L$$, then slide each leg halfway from $$x_i$$ to $$y_j$$ to reach the midpoint placement $$\frac{1}{2}(K + L)$$. Joint convexity and homogeneity immediately give $$\delta(K + L) \le \delta(K) + \delta(L)$$. And the Minkowski sum of any triangle $$T$$ (with oriented edges $$e_1 + e_2 + e_3 = 0$$) and its reflection $$-T$$ is the centrally symmetric **hexagon** tiled by three parallelograms:

   $$T + (-T) = [0, e_1] + [0, e_2] + [0, e_3].$$
3. **Segment additivity pins the hexagon's price to $$P$$:** Applying the copying-a-common-label inequality (intersecting submodularity, Proposition 5.2) $$m$$ times along any vector $$v$$ gives $$m\lVert v \rVert \le \delta(K + [0, mv]) \le \delta(K) + m\bigl(\delta(K + [0, v]) - \delta(K)\bigr)$$. Letting $$m \to \infty$$ and combining with subadditivity locks in **segment additivity**, $$\delta(K + [0, v]) = \delta(K) + \lVert v \rVert$$. Applying this three times to $$[0, e_1] + [0, e_2] + [0, e_3]$$ fixes the hexagon's exact price to $$\lVert e_1 \rVert + \lVert e_2 \rVert + \lVert e_3 \rVert = P$$.

Now chain the inequalities together:

$$P = \delta\bigl(T + (-T)\bigr) \le \delta(T) + \delta(-T) \le \frac{P}{2} + \frac{P}{2} = P.$$

Every inequality locks tight: $$\delta(T) = P/2$$. Because the support functions of triangles span a uniformly dense subspace of continuous functions on the sphere (Lemma 5.4 / Schneider's theorem), approximating any polytope's support function by linear combinations (differences of Minkowski sums) of triangles forces $$\delta(V) = W(V)$$ for *every* nonempty finite set $$V$$ in $$\mathbb{R}^d$$.

<figure>
  <img src="/images/euclidean-tensor-spectrum/fig4_hexagon_squeeze.svg" alt="Triangle T with oriented edges e1, e2, e3 plus reflected triangle -T equals a centrally symmetric hexagon tiled by three parallelograms, equal to the Minkowski sum of three line segments [0,e1]+[0,e2]+[0,e3]. Because segment additivity fixes the hexagon cost to P while Behrend gives delta(T) <= P/2, every inequality locks tight at delta(T) = P/2." />
  <figcaption><strong>Figure 4.</strong> The Hexagon Squeeze. Taking the Minkowski sum of triangle <i>T</i> with its reflection &minus;<i>T</i> (bounded via geodesic midpoint convexity) produces a zonotope hexagon whose exact cost is the perimeter <i>P</i> = &#8214;<i>e</i><sub>1</sub>&#8214; + &#8214;<i>e</i><sub>2</sub>&#8214; + &#8214;<i>e</i><sub>3</sub>&#8214; by segment additivity, locking the triangle's shared-bit price to exactly <i>P</i>/2.</figcaption>
</figure>

---

## 4. Parts II & III: Proving Euclidean Space Actually Exists (By Breaking Computer Science)

Pause and appreciate the catch. Part I showed that *if* a normed space lives in the asymptotic spectrum, it must be Euclidean, and *if* you have a Euclidean flat, its shared-bit prices equal mean width. It has **not yet proved** that even a 2-dimensional Euclidean plane exists in the spectrum. For all Part I knows, the asymptotic spectrum could consist only of 1-dimensional lines and trees (which are trivially $$\mathrm{CAT}(0)$$).

This is where the paper executes one of the wildest arguments in modern mathematics — a proof by contradiction straight out of [Ryan Williams's "algorithms imply lower bounds" playbook](https://doi.org/10.1137/10080703X), fused with [Mendel–Naor nonlinear spectral calculus](https://arxiv.org/abs/1207.4705) and Strassen duality.

Here is the bold assumption we are going to blow up:

> **Assume for contradiction** that over some **finite prime field** $$F$$, the asymptotic spectrum contains Euclidean flats up to some *finite* maximum dimension $$k \ge 1$$, and **no** $$(k+1)$$-dimensional Euclidean flat.

(We already have $$k \ge 1$$ for free, because a single line of flattening cuts is a 1-dimensional Euclidean flat.)

What happens if $$k+1$$ dimensions never appear? By $$\mathrm{CAT}(0)$$ geodesic interpolation and zooming in (blowing up a sequence of increasingly Euclidean $$(k+1)$$-cubes would produce a $$(k+1)$$-flat in the limit), **every spectral space over $$F$$ must uniformly exclude $$(k+1)$$-dimensional Euclidean cubes.** That is, no matter how you try to embed a $$(k+1)$$-cube into a spectral metric space, it is forced to buckle by at least a fixed geometric defect $$\eta > 0$$.

Now comes the twist: **excluding $$(k+1)$$-cubes turns into an impossible universal super-compression algorithm for circuits.** The proof runs two tracks in parallel and smashes them together in a diagonalization contradiction:

### Left Track: Global Tensor-Network Compression (Part III, Sections 11–14)

Think of an arbitrary computation as a bounded-degree **tensor network** (a graph whose vertices are small trivalent gates and whose edges are bit-wires). Because every spectral space is $$\mathrm{CAT}(0)$$ and excludes $$(k+1)$$-cubes, the authors import **Mendel–Naor nonlinear spectral calculus for Hadamard spaces** ([arXiv:1207.4705](https://arxiv.org/abs/1207.4705), [arXiv:1306.5434](https://arxiv.org/abs/1306.5434)): on an expander-augmented port graph, the average squared distance between all pairs of vertices is controlled by the average squared edge length.

Combined with cube exclusion and Strassen's Positivstellensatz (duality between spectral lower bounds and asymptotic tensor decompositions), any large tensor network is forced to admit a **fixed wire-replacement motif** that shrinks its volume — *provided* we have cheap routing gadgets ("tagged-permutation gates") to move bits around inside the $$k$$-dimensional flat.

### Right Track: Local Catalyst Routing (Part II, Sections 8–10)

Where do those cheap tagged-permutation gates come from? From the exact same hypothesis that no $$(k+1)$$-th perpendicular direction exists.

Thread long **catalyst wires** $$I$$ along the $$k$$ coordinate axes $$\pm M e_1, \dots, \pm M e_k$$ of a $$k$$-dimensional flat. Place a tiny local probe tensor at the origin. Because there is no $$(k+1)$$-th Euclidean direction for the probe's ports to escape into, the catalyst axes force the ports to line up cleanly along the $$k$$ coordinates. Dropping low-spending terms in the resulting spectral decomposition builds an approximate tagged-permutation gate for $$2^h$$ records with $$h$$-bit addresses and $$h$$-bit payloads using only $$O(2^h h^{1+\varepsilon})$$ trivalent gates (Theorem 10.1), whose error $$X - f \otimes I$$ has spectral price strictly below the catalyst cost: $$H(X - f \otimes I) \le H(I) - D$$.

### The Crash: Lens Estimate + Diagonalization (Sections 15–16)

Now tile a universal RAM computation onto a $$k$$-dimensional grid with catalyst rails running from $$-R e_j$$ to $$+R e_j$$ (the **Lens Estimate**, Lemma 15.2 in Section 15). Feeding the cheap local permutation gates from the Right Track into the global wire-replacement compressor from the Left Track compresses *any* size-$$V$$ step ("tick") of a universal computation down to an **amortized network of size $$V / (\log V)^A$$** (Theorem 15.1), producing an approximate tensor $$\widehat{Z}(a)$$ whose error against the exact tensor $$Z(a)$$ obeys the strict spectral inequality:

$$H\bigl(Z - \widehat{Z}\bigr) < H(I).$$

Now pull the Ryan Williams diagonalization trigger (Section 16): because the compressor is explicit and uniform, **program the exact size-$$V$$ grid machine to simulate its own compressed version $$\widehat{Z}(a)$$ and deliberately add the catalyst wire $$I$$ on top**:

$$Z(a) := \widehat{Z}(a) + I.$$

Since $$V / (\log V)^A \ll V$$, the exact grid machine has *more* than enough budget to evaluate $$\widehat{Z}(a)$$ and add $$I$$. Subtract the two sides: the error is literally $$Z(a) - \widehat{Z}(a) = I$$. Plug that into the error bound:

$$H(I) = H\bigl(Z - \widehat{Z}\bigr) < H(I) \quad \Longrightarrow \quad \text{contradiction}$$

<figure>
  <img src="/images/euclidean-tensor-spectrum/fig5_contradiction_engine.svg" alt="Flowchart of the contradiction engine in Parts II and III. Step 1 assumes a finite maximum flat dimension k over a finite prime field F, uniformly excluding (k+1)-cubes. Left Track (Part III) uses Mendel-Naor spectral calculus and Strassen duality for global compression. Right Track (Part II) threads catalyst wires along k axes to build cheap tagged-permutation gates. Step 4 tiles them on a k-grid (Lens Estimate) for amortized size V/(log V)^A with error price H(Z - Z_hat) < H(I). Step 5 diagonalizes by computing Z(a) = Z_hat(a) + I, yielding H(I) < H(I), contradiction." />
  <figcaption><strong>Figure 5.</strong> The contradiction engine of Parts II &amp; III. If Euclidean space in the asymptotic spectrum ever topped out at a finite dimension <i>k</i>, you could compress arbitrary computations by a polylogarithmic factor on a <i>k</i>-grid and diagonalize against yourself.</figcaption>
</figure>

Read that again, because it is breathtaking. **The reason high-dimensional Euclidean geometry exists inside the asymptotic spectrum of tensors is that if it stopped at any finite dimension $$k$$, you could super-compress universal computation and break diagonalization.**

Once Euclidean flats $$\mathbb{R}^d$$ exist for *every* finite dimension $$d$$ over every finite prime field, field-extension and ultraproduct transfer (Lemma 7.1) handle arbitrary fields (including characteristic zero), and Gaussian concentration / compactness (Section 6) lift finite-dimensional $$\mathbb{R}^d$$ to an infinite-dimensional real Hilbert space $$\mathcal{H}$$.

Notice how completely non-constructive this existence proof is. Nobody wrote down an explicit formula for a 2-dimensional Euclidean spectral point — we know it exists the same way Cantor knew transcendental numbers exist or Ryan Williams knew $$\mathsf{NEXP} \not\subseteq \mathsf{ACC}^0$$, because a universe without it implodes under self-reference.

---

## 5. Four Snaps: Watching Open Problems Collapse

Once you have the Euclidean spectral lego brick in your toolbox, four legendary problems fall with startling geometric clarity.

<figure>
  <img src="/images/euclidean-tensor-spectrum/fig6_four_snaps.svg" alt="Four-panel visual summary of applications: A. FFT 1xL rectangle comparing DFT cost L+sqrt(1+L^2) vs permutation cost 1+L to get Omega(N sqrt(log N)); B. Matrix multiplication Euclidean flat giving 6/3=2 vs CAT(0) 3-arm tripod giving 6/(8/3)=9/4; C. Valiant hierarchy paths, binary trees, and square grids separating VF, VBP, VP, VNP; D. Erdos-Rado sunflowers placing two parallel unit anchor segments A and B with interior satellite points Z_i to kill partial repeats via planar width gap rho = eta and get M_r(k) <= e^k * 2^(k*f/rho) = C_r^k." />
  <figcaption><strong>Figure 6.</strong> Four applications powered by Euclidean and CAT(0) tensor prices across the Family 379 companion papers.</figcaption>
</figure>

### A. Why FFT (and Integer Multiplication) Has Optimal Exponent $$\sqrt{\log N}$$

Every computer science undergrad learns Cooley–Tukey's $$O(N \log N)$$ Fast Fourier Transform and wonders: *is $$\log N$$ optimal?* Morgenstern's 1973 lower bound for linear circuits applies only when the scalar constants are bounded; for arbitrary constants the question stayed open.

In [*The logarithmic exponent of finite Fourier transforms*](https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/paper.pdf), the authors prove that the true logarithmic exponent is **neither $$0$$ nor $$1$$, but exactly $$1/2$$**: over any admissible field (where $$N$$ is invertible and the required primitive roots of unity exist), every linear circuit for an order-$$N$$ finite abelian Fourier transform requires $$\Omega(N \sqrt{\log N})$$ gates, and $$O_\varepsilon(N (\log N)^{1/2+\varepsilon})$$ gates suffice.

Why $$\sqrt{\log N}$$? Turn an $$N \times N$$ matrix $$M$$ into a 4-legged tensor ($$e_x \otimes e_y \mapsto M_{xy}\, e_x \otimes e_y$$) placed on a **thin $$1 \times L$$ Euclidean rectangle** (Figure 6A):
- Place **two copies of the full row label** at the top-left and bottom-left corners (separated vertically by $$L$$), and **two copies of the full column label** at the top-right and bottom-right corners (separated horizontally by $$1$$).
- This $$1 \times L$$ rectangle **smoothly interpolates** between two classical measures that previously couldn't talk to each other: collapsing height to $$L = 0$$ merges the duplicate indices and measures pure **log-rank** ($$\log_2 \operatorname{rank} M$$); collapsing width to $$0$$ pairs row and column at each end and measures **log-sparsity** ($$L \log_2 \lvert \operatorname{supp} M \rvert$$).
- A **permutation matrix** links each row to a single column, sharing one $$N$$-valued label across all four corners: its Euclidean price is half the rectangle's perimeter times $$\log_2 N$$, namely $$(1 + L)\log_2 N$$.
- A **Discrete Fourier Transform** (character table) attains the maximum possible rectangle price (Theorem 2.2), forcing information across the **diagonal** of length $$\sqrt{1 + L^2}$$: its price is $$\bigl(L + \sqrt{1 + L^2}\bigr)\log_2 N$$.
- Expand the Pythagorean gap for small $$L$$:

  $$\Bigl[\bigl(L + \sqrt{1 + L^2}\bigr) - (1 + L)\Bigr]\log_2 N = \bigl(\sqrt{1 + L^2} - 1\bigr)\log_2 N \approx \frac{1}{2} L^2 \log_2 N.$$

  Set $$L = \Theta(1/\sqrt{\log N})$$ so this Pythagorean gap is a **constant** $$\Theta(1)$$, cleanly separating the character table from sparse matrices even after a tiny rank loss. Now repeat a proposed $$s$$-gate linear circuit across $$d$$ time steps (Lemma 3.3): making the time shift nilpotent subtracts a rank-$$\le s$$ matrix (one unit of rank per gate) and truncates every dependency path at length $$d$$, leaving at most $$d 2^{d-1}$$ nonzeros per row. Under the height-$$L$$ rectangle test, $$2^d$$ nonzeros per row contribute $$O(L \cdot d)$$ to the price — which stays below the DFT's $$\Theta(1)$$ gap all the way up to $$d = \Theta(1/L) = \Theta(\sqrt{\log N})$$. For the rank-$$\le s$$ correction across $$dN$$ time-expanded rows not to collapse the transform's rank, the circuit must have **$$s = \Omega(dN) = \Omega(N \sqrt{\log N})$$** gates.

The matching companion paper [*The logarithmic exponent of integer multiplication on tapes*](https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/paper.pdf) then pushes the September algorithm Vitalik wrote about all the way down to a deterministic multitape Turing machine running in $$n (\log n)^{1/2 + o(1)}$$ time and $$O(n)$$ space, with a matching $$\Omega(n \sqrt{\log n})$$ conditional lower bound under Weak ETH (a weaker assumption than the Exponential Time Hypothesis, which the paper notes is compatible with October's subexponential 3-SAT algorithms).

### B. Matrix Multiplication: Why $$\omega = 9/4$$ (and Why Euclidean Flats Alone Weren't Enough)

Remember Figure 1? On *any* triangle in a Euclidean flat, three independent wires cost the perimeter $$P$$ and one shared bit costs $$P/2$$, so the ratio is stuck at $$P / (P/2) = 2$$. Euclidean flats alone can never beat $$\omega \ge 2$$.

To prove [*The matrix multiplication exponent is nine fourths*](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf) (matching the $$9/4$$ upper bound proved over $$\mathbb{C}$$ in OpenAI's October 2 [preprint](https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf) and extended to every field by Lü and Amanov–van den Berg–Zuiddam), you need a **curved $$\mathrm{CAT}(0)$$ spectral space**: specifically, a **symmetric 3-arm tripod** whose three arms each have length $$1$$ (Figure 6B).

- Any two tips of the tripod sit at distance $$1 + 1 = 2$$ through the hub. So the three independent wires of matrix multiplication cost $$2 + 2 + 2 = 6$$.
- What does a single shared bit on the three tips cost on this tripod? **$$8/3$$** (strictly less than the Euclidean value $$3$$ because the tripod has negative curvature pinching the hub inward).
- Take the ratio:

  $$\omega \ge \frac{6}{8/3} = \frac{18}{8} = \frac{9}{4}$$

And how does the paper prove $$\omega_F \ge 9/4$$ (and hence that such a critical tripod exists, Corollary 11.1)? By running the **exact same contradiction-by-exclusion paradigm**. Assume for contradiction that $$\omega < 9/4$$. Then no critical unit-arm tripod with shared-label rate $$8/3$$ can occur in the spectrum. Excluding that tripod synchronizes the prices of a family of "sphere tensors", which feeds into stable sorting, bit concentration, and tensor-power compression — ultimately compressing a batch of distinctness-testing tensor networks below a routing lower bound. Contradiction. Therefore $$\omega_F = 9/4$$ over every field $$F$$. While the November 24 preprint itself states $$1/2 \le \alpha_F \le 2/3$$ (Corollary 1.3), OpenAI's accompanying Lean 4 development ([`lean/docs/379.md`](https://github.com/openai/math/blob/main/lean/docs/379.md)) pins down the exact dual exponent $$\alpha_F = 1/2$$ and the exact rectangular exponent for $$n^a \times n^b$$ by $$n^b \times n^c$$ multiplication (with $$x \ge y \ge z > 0$$ the sorted weights):

$$\omega(F; a, b, c) = x + y + \frac{\bigl[\max\bigl(0,\, (x + y)z - xy\bigr)\bigr]^2}{4xyz}.$$

### C. Separating Valiant's Entire Arithmetic Hierarchy: $$\mathrm{VF} \subsetneq \mathrm{VBP} \subsetneq \mathrm{VP} \subsetneq \mathrm{VNP}$$

For 47 years, Valiant's algebraic analogue of $$\mathsf{P}$$ vs. $$\mathsf{NP}$$ — whether $$\mathsf{VP} \ne \mathsf{VNP}$$ — resisted every lower-bound technique (partial derivatives, shifted partial derivatives, evaluation dimension) because any single linear projection only sees *one* bipartition of the variables at a time. A circuit or branching program can always route its multiplication gates to dodge whatever single cut you chose.

In [*Paths, trees and grids separate Valiant's hierarchy*](https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf), Euclidean tensor prices crush that evasion tactic in one stroke. Take a graph $$G = (V, E)$$ (with $$q$$ states per edge) and define its **state-sum polynomial**:

$$Z_{G,q}(X) = \sum_{a \in [q]^E} \prod_{v \in V} X_{v,\, a\rvert_{E(v)}}.$$

Place the sites in high-dimensional Euclidean space $$\mathbb{R}^{\lvert E \rvert}$$ by assigning every edge of $$G$$ its **own mutually orthogonal coordinate axis** $$\pm e_{\text{edge}}$$.

- Because a single Euclidean spectral point prices *every* direction in $$\mathbb{R}^{\lvert E \rvert}$$ simultaneously, no matter how a circuit, branching program, or formula chooses to split a product term $$A \cdot B$$ across variables, the Euclidean price automatically places a sliding hub at the optimal geometric centroid and **charges every term for its own worst-case cut**.
- Choosing $$G$$ to be a **path**, a **complete binary tree**, and an **$$n \times n$$ square grid** (Figure 6C) cleanly separates all four classes over *every* field $$F$$:
  - **Path on $$n$$ vertices:** in $$\mathsf{VBP}$$, but requires arithmetic formula size $$n^{\Omega(\log\log n)}$$ $$\implies \mathsf{VF} \subsetneq \mathsf{VBP}$$ (and the same formula lower bound applies to the $$n \times n$$ determinant).
  - **Complete binary tree:** in $$\mathsf{VP}$$, but requires algebraic branching program size $$n^{\Omega(\sqrt{\log\log n})}$$ $$\implies \mathsf{VBP} \subsetneq \mathsf{VP}$$.
  - **$$n \times n$$ square grid:** in $$\mathsf{VNP}$$, but requires arithmetic circuit size $$n^{\Omega((\log n)^{1/12})}$$ (even for degree-component border circuits) $$\implies \mathsf{VP} \subsetneq \mathsf{VNP}$$.

A companion paper, [*Circuit lower bounds for Hamiltonian cycle and the permanent*](https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf), transfers this machinery to the classical $$\mathsf{VNP}$$-complete benchmarks themselves, proving superpolynomial exact arithmetic circuit lower bounds for directed Hamiltonian cycle in every characteristic and for the permanent whenever $$\operatorname{char}(F) \ne 2$$.

### D. Erdős–Rado Sunflowers: Killing Partial Repeats with a Planar Width Gap

An $$r$$-**sunflower** is a collection of $$r$$ distinct sets $$A_1, \dots, A_r$$ that all share the exact same pairwise intersection (the **core** $$C$$), with pairwise disjoint **petals** $$A_i \setminus C$$. In 1960, Erdős and Rado proved that any family of more than $$k!(r-1)^k$$ sets of size $$k$$ contains an $$r$$-sunflower, and conjectured that the factorial $$k!$$ isn't needed — an exponential bound $$M_r(k) \le C_r^k$$ should suffice. Even after the breakthrough of Alweiss, Lovett, Wu, and Zhang (2019), the bound still carried a $$(\log k)^k$$ factor.

In [*An exponential bound for sunflowers*](https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/paper.pdf), Euclidean tensor prices finally kill the $$k$$-dependence in the base, proving $$M_r(k) \le B_r^k$$ with $$B_r = 2^{O((\log r)^4 (\log\log(2r))^{5/2})}$$.

The geometric intuition is astonishingly clean (Figure 6D):
- First, random color-coding reduces a general $$k$$-uniform family to a $$k$$-partite family of length-$$k$$ words (one symbol per column) at a cost of at most $$k^k/k! \le e^k$$. Take $$r$$ copies of this sunflower-free word family $$\mathcal{F}$$ of size $$N$$ and place them on $$r$$ groups of sites in the Euclidean plane: **two anchor groups $$A, B$$ on parallel vertical unit segments** separated by width $$1 + \eta$$, and the remaining **$$r - 2$$ satellite groups $$Z_i$$ as single points inside the rectangle between them** (Section 3.2).
- In any $$r$$ words from $$\mathcal{F}$$, a column where all $$r$$ symbols are **equal** is a valid core element, and a column where all $$r$$ symbols are **distinct** is a valid set of disjoint petals. The *only* bad column is a **partial repetition** (some symbol repeats at least twice, but not all $$r$$ times).
- Build a per-column filter tensor (costing at most $$f$$ bits per column in our Euclidean price, independent of alphabet size) that **annihilates every partial repetition** across all $$k$$ columns. Placing the satellites inside the rectangle between the two anchor segments is what makes this possible: it guarantees both free convex-hull copying when the anchors agree and a positive overlap margin $$g = w(P) + w(T) - w(P \cup T) > 0$$ for every equality test (Theorem 3.1).
- Because $$\mathcal{F}$$ has *no* $$r$$-sunflower, the only tuples of $$r$$ words that survive all $$k$$ filters are the **diagonal tuples** $$(w, w, \dots, w)$$ — i.e., **one shared word** broadcast across all $$r$$ groups.
- Now compare prices. Each satellite point has mean width $$0$$, and the two vertical anchor segments have mean width $$1$$ each, while the full $$1 \times (1 + \eta)$$ rectangle has normalized mean width (semiperimeter) $$2 + \eta$$. So the union's width exceeds the sum of group widths by a strict positive gap $$\rho = W(U) - \sum_{i=1}^r w_i = \eta > 0$$ (or $$\eta/(2+\eta)$$ when normalized by the total semiperimeter).
- Therefore, turning $$r$$ independent words (cost $$\sum w_i \cdot \log_2 N$$) into one shared word (cost $$W(U) \cdot \log_2 N$$) increases the spectral price by $$\rho \cdot \log_2 N$$. Since $$k$$ column filters pay at most $$k \cdot f$$, we immediately get:

$$\rho \cdot \log_2 N \le k \cdot f \quad \Longrightarrow \quad N \le 2^{(f/\rho) k}, \quad \text{so } M_r(k) \le e^k \cdot 2^{(f/\rho) k} = C_r^k.$$

This planar argument already removes the $$k$$-dependence from the base of a 66-year-old bound, with $$\log B_r = O(r^5)$$. The polylogarithmic dependence on $$r$$ quoted above comes from the paper's Part II, which tests a whole column at once.

---

## 6. What Is Machine-Checked in Lean 4 (and What Isn't Yet)

One of the sharpest habits when reading an AI math dump is separating **what has actually passed the Lean 4 kernel** from **what remains a paper-only claim**. OpenAI's [`lean/docs/379.md`](https://github.com/openai/math/blob/main/lean/docs/379.md) gives an unusually candid audit of Family 379. Here is the exact scorecard:

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th>Paper</th>
      <th>Verified in Lean 4</th>
      <th>Paper-only (not yet formalized)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf">Euclidean tensor geometry</a></td>
      <td>Finite-dimensional Euclidean prices in every dimension \(d\) over every field; mean-width law on finite-dimensional convex Euclidean charts in \(\mathrm{CAT}(0)\) spaces (<a href="https://github.com/openai/math/blob/main/lean/OAI/LinearAlgebra/SpectralBooks/SpectralFlatLaw.lean"><code>SpectralFlatLaw.lean</code></a>)</td>
      <td>Extension to infinite-dimensional real Hilbert spaces</td>
    </tr>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf">Valiant's hierarchy</a></td>
      <td>All three strict inclusions \(\mathrm{VF} \subsetneq \mathrm{VBP} \subsetneq \mathrm{VP} \subsetneq \mathrm{VNP}\) over every field (<a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/ArithmeticHierarchy.lean#L209-L211"><code>ArithmeticHierarchy.lean</code></a>, <a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/VPVNP.lean#L51-L54"><code>VPVNP.lean</code></a>); border-circuit separation for grids; explicit \(\mathrm{VNP}\)-complete family</td>
      <td>Explicit quantitative \(n^{\Omega((\log n)^{1/12})}\) bound for the \(n \times n\) grid</td>
    </tr>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf">Hamiltonian cycle &amp; permanent</a></td>
      <td>Superpolynomial exact circuit bounds for directed Hamiltonian cycle (all char.) and permanent (\(\mathrm{char} \ne 2\)); \(2^{c(\log_2 n)^{5/4}}\) for signed path-count \(P_n^\star\)</td>
      <td>Stronger \(\exp(c(\log N)^2/(\log\log N)^2)\) degree-\(N\) approximation bound</td>
    </tr>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/paper.pdf">Finite Fourier transforms</a></td>
      <td>\(\Omega(JN\sqrt{\log N})\) lower bound (with feedback + low-rank/sparse errors) and \(O_\varepsilon(JN(\log N)^{1/2+\varepsilon})\) upper bound (<a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/ExactFourier.lean#L294-L310"><code>ExactFourier.lean</code></a>); polynomial multiplication upper bound</td>
      <td>\(\Omega(Jn\sqrt{\log n})\) lower bound for formal polynomial multiplication</td>
    </tr>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/paper.pdf">Integer mult on tapes</a></td>
      <td>Deterministic \(n(\log n)^{1/2+o(1)}\) time, \(O(n)\) space Turing machine (<a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/NearSquareRootMultiplication.lean#L105-L123"><code>NearSquareRootMultiplication.lean</code></a>); matching \(\Omega(n\sqrt{\log n})\) lower bound under Weak ETH (<a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/MultitapeWeakETH.lean#L371-L382"><code>MultitapeWeakETH.lean</code></a>)</td>
      <td>Corresponding upper and conditional lower bounds for integer division and square root</td>
    </tr>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf">Matrix mult \(\omega = 9/4\)</a></td>
      <td>\(\omega_F = 9/4\), dual exponent \(\alpha_F = 1/2\), and exact rectangular exponent formula over every field (<a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/MatrixExponent.lean#L106-L131"><code>MatrixExponent.lean</code></a>)</td>
      <td>Finite-size \(\lceil n^{9/4}/2 \rceil\) nonscalar gate bound at each \(n \ge 2\)</td>
    </tr>
    <tr>
      <td><a href="https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/paper.pdf">Sunflowers</a></td>
      <td>Existence of \(C_r\) with \(M_r(k) \le C_r^k\) for every \(r \ge 3\) (<a href="https://github.com/openai/math/blob/main/lean/ComparatorChallenges/Sunflower.lean#L13-L17"><code>Sunflower.lean</code></a>)</td>
      <td>Explicit base \(\log_2 B_r = O((\log r)^4 (\log\log(2r))^{5/2})\)</td>
    </tr>
  </tbody>
</table>
</div>

The headline qualitative theorems have Lean 4 proofs: finite-dimensional Euclidean tensor prices, $$\mathrm{VF} \subsetneq \mathrm{VBP} \subsetneq \mathrm{VP} \subsetneq \mathrm{VNP}$$, $$\omega = 9/4$$ over every field, the $$\sqrt{\log N}$$ Fourier exponent, the integer-multiplication exponent (upper bound unconditional, lower bound under Weak ETH), and the exponential sunflower bound $$M_r(k) \le C_r^k$$. The right-hand column is what still rests on the papers alone, including the infinite-dimensional Hilbert-space form of the main theorem and the explicit quantitative bounds.

---

## 7. Revisiting Vitalik's Thesis: What *Is* a New Lego Brick?

Return now to [Vitalik's framing](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html). When you look closely at *Euclidean geometry in the asymptotic spectrum of tensors*, it both **challenges** and **refines** his observation about AI math:

1. **Yes, this is genuinely a new lego brick.** Nobody had previously suspected that $$\mathbb{R}^d$$ — let alone a Hilbert space — embeds isometrically into Strassen's asymptotic spectrum of tensors over every field, with shared bits priced by convex mean width. You can tell it is a true primitive because it immediately simplifies and solves *half a dozen* unrelated problems that had resisted different subfields for roughly 40 to 66 years, and human mathematicians are already picking it up as a black box.
2. **Yet notice *how* the AI discovered the new brick.** It did not invent an explicit algebraic invariant out of thin air the way Grothendieck invented schemes or Strassen invented support functionals. Instead, it forged the brick out of an **unprecedented cross-field synthesis of existing giant bricks**:
   - Strassen's Positivstellensatz (algebraic complexity),
   - Clifford/exterior crossing identities (representation theory — building directly on prior AI and human notes),
   - $$\mathrm{CAT}(0)$$ geometry and convex mean width (metric geometry),
   - Mendel–Naor nonlinear spectral calculus for Hadamard spaces (functional analysis / expanders), and
   - Ryan Williams's algorithms-to-lower-bounds diagonalization (complexity theory).

Perhaps the deepest lesson of December 2026 isn't "AI can only recombine old lego bricks, whereas humans invent new ones." It is that **sometimes, when you snap five distant, terrifyingly technical lego bricks from five different fields together hard enough, what pops out of the contradiction is a brand-new, crystal-clear geometric primitive** — one so simple that a student can compute it on a 3–4–5 right triangle in ten seconds.
