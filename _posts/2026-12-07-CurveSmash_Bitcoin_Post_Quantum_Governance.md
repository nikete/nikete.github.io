---
layout: post
title: "The Slope, the Cliff, and the Clock: Reading Bitcoin’s Post-Quantum and Post-AI Risk Through Evidence-Graded Proxies"
permalink: curvesmash-bitcoin-post-quantum
math: true
---

**Update (December 16, 2026):** [The cryptanalytic clock is speeding up](https://www.nikete.com/next-elliptic-curve-breakthrough) is an update to my thinking on this, focusing on the emergence and pace of AI-assisted cryptanalysis and the interval between independently verified mathematical breakthroughs.

**Update (December 17, 2026):** [Twenty-four hours after L[1/2]: follow-ups, barriers, and parallel methods](https://www.nikete.com/discrete-log-advances-after-zhang/) surveys the rapid wave of follow-ups to Kaiyi Zhang's transcripts—including Eike Kiltz's claimed $$L_q[1/2, 2]$$ construction, CM/GLV $$\sqrt{6}$$ reductions and the 256-bit "seesaw lock," `ecdlp-golf`'s crossover cuts, fixed odd-characteristic polynomial-time proofs, and the parallel non-theta paradigms.


In the first week of December 2026, crypto markets went through a rehearsal for a cryptographic crisis. On December 2, the NSA, CISA, and the Office of the National Cyber Director warned that frontier AI labs had privately disclosed discoveries affecting widely deployed public-key cryptography, with the NSA urging National Security Systems operators to "immediately accelerate" migration to post-quantum standards (and the New York Times reporting on December 3 that the NSA had asked OpenAI and Anthropic to pause their cryptography research, a request that neither the agency nor the companies have confirmed). Within forty-eight hours, nine prominent Bitcoin developers—Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Mark "Murch" Erhardt, Pieter Wuille, and Tim Ruffing, signing as individuals—declared post-quantum signatures their top priority and pledged *draft* proposals by the end of January 2027, an effort endorsed on December 7 by the nine-member Bitcoin Security Consortium (Anchorage Digital, ARK Invest, BlackRock, Block, Blockstream, Coinbase, Fidelity Digital Assets, Galaxy, and Strategy; $15 million pledged over three years and coordinated by Brink's Mike Schmidt). That same week, Solana announced a March 31, 2027 mainnet launch for post-quantum asset security and an end-of-2027 target for post-quantum consensus. On December 6, the Ethereum Foundation advised Tornado Cash users to calmly withdraw funds locked behind the hardcoded BN254 pairing curve while preparing to launch `pq-devnet-2` on December 8.

Markets repriced tail risk immediately: between December 2 and December 6, Bitcoin fell roughly **30%–33%**—from around $60,000–$61,000 down to a low near $41,000–$42,000 (extending a wider drawdown from October's $78,000–$80,000 range and October 2025's ~$126,000 peak)—amid consecutive spot ETF outflows ($715.6 million on December 3 and $535.7 million on December 4), $3.9–$4.3 billion in liquidations, weak US payrolls, corporate treasury jitters, and viral (later denied) `P=BQP` rumors. Much of the public discussion focused on a single memory-blind exploratory leaderboard: [Yukon's CurveSmash `secp256k1-ecdlp` track](https://www.yukon.org/curvesmash?track=secp256k1-ecdlp#curve-track-detail).

No single leaderboard measures Bitcoin's cryptographic margin. Treating an unreviewed analytical bound, a reduced-round hash attack, or an isolated quantum subroutine as a direct proxy for key compromise conflates different predicates and evidence standards. A more grounded assessment requires a **context-based, evidence-graded set of proxies**—separating executable quantum arithmetic (`ECDSA.fail`), full-stack fault-tolerant hardware compilations (Google, IonQ, Oratomic, Alice & Bob), memory-penalized symmetric hash benchmarks (`HashSmash` and `PQAI #1`), concrete key-recovery and factoring records (`HAWK-256`, `RSA-260`, `RSA-896`, and `ZKNox`'s 160-bit BN254 bounty), defensive standard-hash STARK provers (`Flock`, `SNARK.fast`, `leanVM`), and reproducible on-chain exposure censuses (`duncan0k` BIP-362 scans)—while treating `CurveSmash` for what it is: a case study in AI kernel optimization and memory-blind scoring.

<figure>
  <img src="/images/curvesmash-bitcoin-pq/fig0_pqai_proxies.svg" alt="Two-panel multi-proxy PQAI evidence dashboard as of December 7, 2026. Panel A shows ECDSA.fail reversible secp256k1 point-addition Q times T scores dropping from Litinski 2023 (24.57B) and ECDSA.fail start (10.76B) past Google's private low-gate bound (2.99B) to the coherent windowed-Shor adaptation (1.96B) and ECDSA.fail #1 (0.886B, classical offset with tail-nonce grinding). Panel B shows separate non-commensurable concrete proxies: Keccak-256 at 6 of 24 rounds, SHA-256 collisions at 39 of 64 rounds, HAWK-256 weakened from 2^64 to 2^38 and withdrawn on July 29, RSA-896 factored in 30 GPU-years versus RSA-2048, and Bitcoin on-chain exposure split into 8.5% P2PK, 1.1% P2TR, 25.8% avoidable reuse, and 64.6% hashed outputs." />
  <figcaption><strong>Figure 1.</strong> Multi-proxy PQAI evidence dashboard (as of Dec 7, 2026). Separating executable quantum arithmetic (Panel A) from concrete symmetric margins, actual AI breaks, GPU factoring records, and on-chain UTXO exposure (Panel B) keeps incompatible metrics from being collapsed into one headline number.</figcaption>
</figure>

---

## 1. Beyond CurveSmash: An Evidence-Graded Dashboard of Cryptographic and Quantum Proxies

Rather than pooling incompatible leaderboards, an evidence-graded observatory (such as [`bitcoin-cryptanalysis-bench`](https://github.com/nikete/bitcoin-cryptanalysis-bench), which tracks **5,995 observations** and **1,944 frontier transfers** across `CurveSmash`, `HashSmash`, and `ECDSA.Fail`) grades each proxy by its mathematical predicate, verification tier, and known caveats:

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th>Proxy &amp; Target</th>
      <th>Status (Dec 7, 2026)</th>
      <th>Evidence Tier</th>
      <th>What It Signals vs. Main Caveat</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong><a href="https://ecdsa.fail/">ECDSA.fail</a></strong><br>(Quantum <code>secp256k1</code> point add)</td>
      <td><strong>885.5M</strong> (<code>721.7K T &times; 1,227 Q</code>, 70.4% below Google's 2.99B); low-width <strong>893 Q</strong> / <code>&lt;700 Q</code></td>
      <td><strong>Executable circuit</strong> (gate-level Rust simulator)</td>
      <td>Real 2&ndash;3&times; arithmetic compression past Google's Mar 2026 bound; <em>caveats:</em> classical offset (coherent windowed-Shor adds ~31% to <code>1.96B</code>), live <code>TAIL_NONCE</code> seed grinding, omits Cliffords &amp; magic-state factories.</td>
    </tr>
    <tr>
      <td><strong>FT Quantum Compilations</strong><br>(Google, IonQ, Oratomic, Alice &amp; Bob)</td>
      <td>Google <code>&lt;500k</code> SC qubits (18&ndash;23m); IonQ <code>19,397</code> ions (26d); Oratomic <code>9.7k&ndash;26k</code> atoms; Alice &amp; Bob <code>&le;29.6k</code> cat</td>
      <td><strong>Compiled blueprints</strong> vs. lab hardware</td>
      <td>Paper physical-qubit requirements dropped 10&times;&ndash;100&times; in 2026; <em>caveat:</em> shipped fault-tolerant hardware remains orders of magnitude below ~1,000 error-corrected logical qubits.</td>
    </tr>
    <tr>
      <td><strong><a href="https://github.com/Layr-Labs/hash-smash-pareto">HashSmash</a> &amp; <code>ePrint 2026/2913</code></strong><br>(Reduced SHA-256 / Keccak collisions)</td>
      <td>SHA-256: <strong>39/64</strong> rounds (<code>2<sup>118.35</sup></code> vs <code>2<sup>124.83</sup></code> generic; 35 practical); Keccak-256: <strong>6/24</strong> (5 practical)</td>
      <td><strong>Memory-penalized</strong> analytical + human review</td>
      <td>AI agents pushed theoretical SHA-256 collisions by 1&ndash;2 steps while leaving <strong>25 of 64 rounds untouched</strong> (and 18 of 24 on Keccak), supporting hash-based PQ foundations.</td>
    </tr>
    <tr>
      <td><strong>Concrete AI &amp; GPU Breaks</strong><br>(<code>HAWK-256</code>, <code>RSA-896</code>, <code>ZKNox BN254</code>)</td>
      <td><code>HAWK-256</code>: <code>2<sup>64</sup> &rarr; 2<sup>38</sup></code> (60h, withdrawn); <code>RSA-260</code> ($400k) &amp; <code>RSA-896</code> (30 GPU-yrs); <code>ZKNox 160b BN254</code> unbroken</td>
      <td><strong>Concrete witness</strong> (end-to-end key or factor recovery)</td>
      <td>Clearest falsifiability bar: structured lattice candidate <code>HAWK</code> suffered a real algebraic reduction; GPU GNFS lowered engineering cost without new math (<code>RSA-2048</code> remains ~3.5&times;10<sup>10</sup>&times; harder than <code>RSA-896</code>); unbroken 160-bit BN254 separates proof from rumor.</td>
    </tr>
    <tr>
      <td><strong><a href="https://www.yukon.org/curvesmash?track=secp256k1-ecdlp">CurveSmash</a></strong><br>(Classical <code>secp256k1</code> &amp; <code>BN254</code> DLP)</td>
      <td><code>secp256k1</code>: <strong>126.09</strong> Accepted (1/362), <strong>122.67</strong> exploratory (&le;2<sup>140.25</sup> B RAM); <code>BN254</code>: 75.65 (0/376)</td>
      <td><strong>Memory-blind exploratory</strong> analytical claims</td>
      <td>Measures AI kernel-engineering speed rather than a curve break; stays above a <strong>116.7-bit</strong> floor for \(O(\sqrt{n})\) searches and carries a 20&times; (<code>C=20,000</code>) unit trap on BN254.</td>
    </tr>
    <tr>
      <td><strong>Defensive Hash Provers</strong><br>(<code>Flock</code> / <code>SNARK.fast</code> / <code>leanVM</code> / UTXO STARK)</td>
      <td><code>Flock</code>: <strong>42k SHA-256/s</strong>/core (5k BTC sigs &lt;2.5s hashing); <code>SNARK.fast</code>: <strong>1.8&ndash;2.2M BLAKE3/s</strong>; <code>leanVM</code>: <strong>&gt;500k Keccak/s</strong>; 1.6 MB UTXO STARK</td>
      <td><strong>Executed benchmarks</strong> on commodity CPUs/GPUs</td>
      <td>AI coding agents are also accelerating defense: binary-field SNARKs make conservative standard hashes fast enough to aggregate, reducing pressure to adopt young algebraic hashes like Poseidon.</td>
    </tr>
    <tr>
      <td><strong>BIP-362 UTXO Census</strong><br>(<code>duncan0k</code> / <code>shridlock</code> full-node scans)</td>
      <td><strong>7.16M&ndash;7.27M BTC</strong> (35.6&ndash;36.1%) exposed: <strong>~5.2M</strong> reuse, <strong>0.22M</strong> P2TR (53.0M UTXOs), <strong>1.71M</strong> P2PK</td>
      <td><strong>Reproducible mainnet census</strong> (blocks 975k&ndash;978k)</td>
      <td>Over two-thirds of exposed BTC is <em>avoidable reuse</em> removable today without a soft fork; only <strong>1.71M BTC</strong> (44,439 P2PK UTXOs) lacks post-2012 seed or hash recovery asymmetry.</td>
    </tr>
  </tbody>
</table>
</div>

Three areas in that table merit closer inspection because they supply context that `CurveSmash` omits.

### A. `ECDSA.fail`: Stronger than CurveSmash, with three important caveats

Built by Eigen Labs (`Layr-Labs/ecdsafail-challenge`) from Google Quantum AI's March 2026 Zenodo harness, [`ECDSA.fail`](https://ecdsa.fail/) is a better-structured benchmark than `CurveSmash`: each submission emits an executable reversible circuit (`ops.bin`, up to $$4 \times 10^9$$ operations) checked bit-by-bit in Rust (`src/sim.rs`, `src/eval_stream.rs`) for output correctness, ancilla uncomputation to $$\lvert 0\rangle$$, and zero global phase kickback. After [Double AI's August 2026 audit](https://www.doubleai.com/research/double-agent-discovers-record-breaking-ecdsa-cracking-circuit) uncovered an `.init_array` linker-constructor sandbox escape, Eigen Labs hardened the runner: `src/lib.rs` no longer compiles contestant code (`point_add`), building it only inside a bubblewrap/Seatbelt-confined `build_circuit` binary while `eval_circuit` streams and SHA3-256-verifies `ops.bin` across passes.

The open competition produced genuine reversible-arithmetic improvements, including comparison-free Ping-Pong / Leapfrog GCD modular division (reversing the same divider to multiply without a separate multiplier), Karatsuba square-subtract tuned to `secp256k1`'s prime, and Jieyi Long's sub-900-qubit `Lilypad-GCD` circuit. By December 7 (commit `fbc0395`), the Lumbda-compiled `#1` circuit reached **885.5 million** (`721,696 T × 1,227 Q`), **70.4% below Google's 2.99B benchmark**.

Reading the source code of `Layr-Labs/ecdsafail-challenge`, however, shows **three caveats** that keep `885.5M` from translating directly into a 70% shorter quantum timeline:

1. **Fiat–Shamir tail-nonce seed grinding remains live—and is used by the current `#1` circuit.** Although the repository README states there are no loopholes, `src/eval_stream.rs` still derives its 9,024 test inputs from a single SHAKE256 pass over the op stream (`quantum_ecc-fiat-shamir-v2`). Contestants append **96 canceling `X; X` gates** (0 Toffolis, 0 semantic effect) and search a 48-bit nonce on GPUs until an approximate circuit with a real ~0.2%–0.3% per-input failure rate draws 9,024 passing shots. Commit `fbc0395` (`src/point_add/mod.rs`) defines `const TAIL_NONCE: u64 = 4457424165120;`, with source comments describing how to swap that constant after a GPU nonce hunt to produce a 100%-passing run. Because the leaderboard does not measure out-of-sample pass rate $$\hat{p}$$ on a held-out seed, a clean 9,024-shot score mixes circuit efficiency with GPU search compute. (In addition, `src/eval_stream.rs` checks only three criteria—classical failures, phase garbage, and ancilla garbage—and omits the README's fourth documented check, `Forward ∘ reverse identity`.)
2. **Classical offset vs. coherent windowed Shor adds roughly 31%.** The benchmark supplies `(offset_x, offset_y)` as **classical bits**. In the 35-author paper ([`arXiv:2609.09582v2`](https://arxiv.org/abs/2609.09582)), adapting July's `1.496B` leader to the coherent quantum lookup interface required by windowed Shor raised its sensitivity-adjusted cost $$Q \times T / \hat{p}$$ from `1.496B` to **`1.961B`** (`1,162 Q × 1.684M T`, $$\hat{p} = 0.99809$$ on 100,000 random inputs)—still roughly a 35% reduction below Google's 2.99B bound, but about half the headline discount.
3. **$$Q \times T$$ omits physical-hardware overhead.** Average executed Toffoli count assigns zero cost to tens of millions of Clifford gates (which drive 2D routing overhead), magic-state distillation factories, circuit depth, and QROM outer loops. Full-attack hardware compilations *have* compressed substantially in 2026: Google Quantum AI with Justin Drake and Dan Boneh ([`arXiv:2603.28846`](https://arxiv.org/abs/2603.28846), March 2026) put a `secp256k1` break under 500,000 superconducting physical qubits (`1,200–1,450` logical qubits) in 18–23 minutes (`~9` minutes once primed); IonQ's September 8 blueprint compiled `secp256k1` to `19,397` trapped ions in **26 days** (at a $$10^{-4}$$ gate error rate, against its ~100-qubit Tempo generation); Oratomic estimated `9,739`–`26,000` neutral atoms for P-256; Alice & Bob (October 2026) compiled it to $$\le 29{,}588$$ cat qubits in `~61.8` minutes (against a 12-cat-qubit hardware state of the art); and CU Boulder's AI-assisted preprint ([`arXiv:2611.31585`](https://arxiv.org/abs/2611.31585), November 2026) shrank the largest single Shor run by **3.87×** using `secp256k1`'s six symmetries—at the cost of **8.79×** total spacetime volume. Actual fault-tolerant hardware still sits orders of magnitude short of ~1,000 error-corrected logical qubits.

### B. `HashSmash`, `HAWK-256`, `RSA-260`/`RSA-896`, and `ZKNox`: Concrete results separate real risk from noise

Looking across concrete 2026 benchmarks—alongside Anthropic, ETH Zurich, and Tel Aviv University's 191-task [`CryptanalysisBench`](https://arxiv.org/abs/2607.18538)—shows a clear pattern in where AI assistance currently lands:

- **Symmetric hashes have held up under AI pressure.** Launched in October 2026 by Eigen Labs and Shielded Labs with **memory-penalized** scoring (`timeLog2 + max(0, memoryLog2Bytes - 20)`), [`HashSmash-Pareto`](https://github.com/Layr-Labs/hash-smash-pareto) directed AI coding agents at reduced-round `SHA-256`, `SHA3-256`, `BLAKE3`, and `Poseidon`. After stalling at 31 steps for a decade, theoretical `SHA-256` collisions advanced to 38 steps (`ePrint 2026/2913`) and **39 steps** on HashSmash (`lamb356` / `dariolina`, human-accepted October 19 at $$2^{118.35}$$ vs. $$2^{124.83}$$ generic; the Observatory tracks 39-round normalized cost at `94.09` human-accepted and `90.67` exploratory as of December 2). Practical collisions still stop at 35 steps, leaving **25 of 64 rounds untouched**. **Keccak-256 / SHA-3** remains at **5 practical / 6 theoretical rounds of 24** (`PQAI #1`).
- **Young, algebraically structured schemes were the first concrete casualties.** In July 2026, Anthropic's [Claude Mythos Preview](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) spent roughly 60 hours (~$100,000 in estimated API compute) finding a previously unexploited lattice automorphism in the NIST Round-3 lattice signature candidate **`HAWK`**, reducing `HAWK-n` key recovery to SVP in dimension `n/2 + 1`. That cut expected key recovery on `HAWK-256` from $$2^{64}$$ to $$2^{38}$$ (recovering secret keys on two challenge public keys), `HAWK-512` from $$2^{150}$$ to $$2^{108}$$, and `HAWK-1024` from $$2^{288}$$ to $$2^{182}$$. On July 29, 2026, the submission team confirmed the result and [withdrew HAWK from NIST's Round-3 process](https://hawk-sign.info/). Similarly, persistent round-reduced algebraic attacks under Ethereum's Poseidon Cryptanalysis Initiative led Ethereum to move away from `Poseidon`/`Poseidon2`.
- **AI-assisted GPU engineering compresses classical constants without new mathematics.** On September 3, 2026, Cognition's Eric Lu used the Devin agent to port `CADO-NFS` to GPUs and factor the 862-bit **`RSA-260`** challenge (~4,900 GPU-days, roughly $400,000 at market rates, with Lu estimating ~$30 million for RSA-1024). Sixteen days later, on September 19, 2026, Anthropic's Stephen Weis factored 896-bit **`RSA-896`** using a Claude-written GPU port of `CADO-NFS` (~30 GPU-years over 10 days on up to 2,048 idle GPUs; Cognition factored 895-bit `RSA-270` on November 12). Neither run improved the number field sieve algorithm itself, and under standard GNFS scaling `RSA-2048` still requires roughly $$3.5 \times 10^{10}$$ times the work of `RSA-896` (on the order of a trillion GPU-years). What changed is the engineering cost of porting specialist cryptanalytic pipelines to large GPU fleets.
- **Unbroken scaled-down bounties test rumor against fact.** During the December 6 BN254 advisory, outgoing Ledger CTO Charles Guillemet and PLONK co-author Ariel Gabizon pointed to **ZKNox's unbroken 160-bit BN254 challenge**: if a practical classical break of BN254 existed, a 160-bit instance would be straightforward to solve and publish.

### C. The defensive proxy: Standard-hash STARK proving speed

Most coverage treats AI strictly as an offensive factor, but several of 2026's fastest-moving verified benchmarks are defensive: binary-field SNARK provers co-designed with AI coding agents are making conservative, unstructured hashes fast enough to aggregate on standard hardware.

In July 2026, [`Flock`](https://arxiv.org/abs/2607.27491) (Bünz, Rothblum, and Wang) reported **82k BLAKE3**, **42k SHA-256**, and **30k Keccak** evaluations per second on a single Apple M4 Max core (and over **660k BLAKE3/s** across 10 cores)—fast enough to prove the hashing for **5,000 SHA-256 hash-based Bitcoin signatures** (the upper range of a Bitcoin block) in **under 2.5 seconds** on consumer hardware. (As the authors note, those figures count only the hashing inside signature verification, not transaction execution or state access.) Yukon's AI-driven `SNARK.fast` Flock Challenge subsequently pushed `BLAKE3` proving to **1.8–2.2 million compressions/sec**; Ethereum's `leanVM` proves **>500k Keccak-f/sec** on EIP-7870 validator hardware; and on December 4, `l-henri` posted to Delving Bitcoin a **1.6 MB STARK proof of Bitcoin's UTXO set** at block 972,500 that verifies in about half a second in a browser ([Bitcoin Optech `#434`](https://bitcoinops.org/en/newsletters/2026/12/04/)). Together, these benchmarks widen Bitcoin's long-run design space: if raw hash-based signatures strain block weight, aggregation can rest on `SHA-256` rather than newer algebraic hashes.

---

## 2. Case Study in Proxy Misreading: Reading the CurveSmash Frontier

With that wider evidence base in view, [Yukon's CurveSmash `secp256k1-ecdlp` leaderboard](https://www.yukon.org/curvesmash?track=secp256k1-ecdlp#curve-track-detail)—an exploratory AI-assisted classical cryptanalysis benchmark measuring claimed $$\log_2(T)$$ work in fixed `secp256k1` point-addition equivalents—serves as a case study in how a memory-blind proxy can be misread.

At a glance the chart looks alarming: between October 22 and December 7, 2026, the leading published score fell by **22.33 bits**, from `145.00` down to `122.67147`. A closer reading of the complete 266-record frontier—setting aside the opening 32-hour outlier, backtesting extrapolations, checking the scoring rules, and separating constant-factor optimization from an algorithmic break—supports a more limited conclusion.

<figure>
  <img src="/images/curvesmash-bitcoin-pq/fig1_curvesmash_frontier.svg" alt="Two-panel plot of the complete 266-record CurveSmash secp256k1-ecdlp frontier from Oct 22 to Dec 7, 2026. Panel A shows the initial 32-hour drop from 145 to 126.37 and the sole Accepted entry by blocksek at 126.0864. Panel B zooms into Oct 24 to Dec 7, showing the Nov 2 shift into stored-leaf birthday searches requiring up to 2^140.25 bytes of RAM, an event-level exponential fit asymptoting at 122.40 bits (R^2 = 0.956), a 30-day time-weighted slope of -8.75 bits/year, and a final-7.8-day slope of -23.0 bits/year." />
  <figcaption><strong>Figure 2.</strong> Complete 266-record frontier of Yukon CurveSmash <code>secp256k1-ecdlp</code> (Oct 22 – Dec 7, 2026 16:47 UTC; 362 published submissions, 34 solvers, 1 Accepted). Separating the initial 32-hour drop reveals slowing constant-factor gains inside \(O(\sqrt{n})\) algorithms, driven by unpenalized memory rather than a structural break of <code>secp256k1</code>. The dashed exponential curve describes the past; the backtest below shows it is not a reliable forecast. Raw dataset: <a href="/images/curvesmash-bitcoin-pq/frontier_secp256k1.csv"><code>frontier_secp256k1.csv</code></a>.</figcaption>
</figure>

### First, discard the opening 32-hour outlier

When the `secp256k1-ecdlp` track opened on October 22, 2026, it had no seeded baseline. The first published entry (`hybridnoise`, `145.00`) was a loose signed baby-step giant-step bound. Within 32 hours, solvers cut 18.63 bits to `126.367` (`jungjipdo`, Oct 23 23:19 UTC) simply by implementing textbook 6-class GLV Pollard's rho with counted AArch64 kernels. Including those first 32 hours in a trendline is misleading: it measures how fast agents implement textbook 2001 elliptic-curve algorithms, not cryptanalytic progress.

Zoom into the **252 record-setting steps after October 23** (or the **232 steps after October 25**, when the track's sole `Accepted` entry landed: `blocksek` at `126.0864`, using a 647-instruction step and `< 2^72` bytes of RAM), and you can inspect how strongly the apparent "slope" depends on your zoom window:

<div id="cs-explorer"></div>
<script defer src="/images/curvesmash-bitcoin-pq/explorer.js"></script>

Because leaderboard records arrive in uneven bursts (for example, 48 records landed in the final 7.8 days, 47 of them between December 2 and 7), unweighted event-level OLS overweights rapid-fire micro-tweaks. Evaluating the frontier as a continuous step function sampled on a uniform hourly grid (**time-weighted OLS**) removes that burst bias:

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th>Window (Complete 266-Record Frontier)</th>
      <th>Records / Span</th>
      <th>Score Change (\(\log_2 T\))</th>
      <th>Time-Weighted OLS</th>
      <th>Event-Level OLS</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>All Published</strong> (Oct 22 – Dec 7)</td>
      <td>266 / 46.1d</td>
      <td><code>145.000 &rarr; 122.671</code> (&minus;22.33b)</td>
      <td>&minus;38.59 b/yr (\(R^2 = 0.424\))</td>
      <td>&minus;38.70 b/yr (\(R^2 = 0.408\))</td>
      <td>Dominated by 32-hr drop from naive BSGS to GLV \(\rho\)</td>
    </tr>
    <tr>
      <td><strong>Post-Easy-Pickings</strong> (Oct 23 23:19+)</td>
      <td>252 / 44.7d</td>
      <td><code>126.367 &rarr; 122.671</code> (&minus;3.70b)</td>
      <td>&minus;28.18 b/yr (\(R^2 = 0.801\))</td>
      <td>&minus;30.48 b/yr (\(R^2 = 0.846\))</td>
      <td>Spans low-RAM Pollard \(\rho\) &rarr; stored-leaf birthday shift</td>
    </tr>
    <tr>
      <td><strong>Post-Accepted</strong> (Oct 25 07:02+)</td>
      <td>232 / 43.4d</td>
      <td><code>126.086 &rarr; 122.671</code> (&minus;3.41b)</td>
      <td>&minus;27.00 b/yr (\(R^2 = 0.785\))</td>
      <td>&minus;29.10 b/yr (\(R^2 = 0.830\))</td>
      <td>Starts at sole Accepted entry (<code>blocksek</code>, &lt;2<sup>72</sup> B RAM)</td>
    </tr>
    <tr>
      <td><strong>Stored-Leaf Era</strong> (Nov 2 14:06+)</td>
      <td>147 / 35.1d</td>
      <td><code>124.999 &rarr; 122.671</code> (&minus;2.33b)</td>
      <td>&minus;15.80 b/yr (\(R^2 = 0.706\))</td>
      <td>&minus;17.68 b/yr (\(R^2 = 0.756\))</td>
      <td>Unpenalized RAM rises to &le;2<sup>140.25</sup> B; sharp deceleration</td>
    </tr>
    <tr>
      <td><strong>30-Day Window</strong> (Nov 7 10:21+)</td>
      <td>112 / 30.3d</td>
      <td><code>123.633 &rarr; 122.671</code> (&minus;0.96b)</td>
      <td><strong>&minus;8.75 b/yr</strong> (\(R^2 = 0.878\))</td>
      <td>&minus;9.51 b/yr (\(R^2 = 0.946\))</td>
      <td>Register &amp; sub-bank micro-optimization</td>
    </tr>
    <tr>
      <td><strong>Final 7.8 Days</strong> (Nov 29 21:01+)</td>
      <td>48 / 7.8d</td>
      <td><code>123.036 &rarr; 122.671</code> (&minus;0.36b)</td>
      <td>&minus;23.00 b/yr (\(R^2 = 0.922\))</td>
      <td>&minus;20.59 b/yr (\(R^2 = 0.830\))</td>
      <td>47 of 48 records fall on Dec 2–7 (Even/Odd 6D kernels, &le;32.94 insns/leaf claimed)</td>
    </tr>
    <tr>
      <td><strong>Exponential Decay</strong> (Oct 25 – Dec 7)</td>
      <td>232 / 43.4d</td>
      <td>\(122.40 + 4.08 e^{-0.0647 t}\)</td>
      <td>HL 8.6d (\(R^2 = 0.949\), asymp. 122.70)</td>
      <td><strong>HL 10.7d (\(R^2 = 0.956\), asymp. 122.40)</strong></td>
      <td>Describes the slowdown; asymptote unstable and poor out of sample (see backtest below)</td>
    </tr>
  </tbody>
</table>
</div>

### Which extrapolation deserves trust? A backtest

A slope or a fitted curve is only worth projecting if it would have predicted the frontier in the past. [`forecast_backtest.py`](/images/curvesmash-bitcoin-pq/forecast_backtest.py) checks that on the archived CSV. Starting 14 days after the Accepted entry, it stands at each day in turn, fits every candidate using only the records available on that day, forecasts the frontier 7 and 14 days ahead, and compares the forecast with what happened. All forecasts start from the frontier value on the forecast day.

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th>Forecaster</th>
      <th>7 days ahead: mean abs. error (bias)</th>
      <th>14 days ahead: mean abs. error (bias)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>No further change</td><td>0.17 b (+0.17)</td><td>0.31 b (+0.31)</td></tr>
    <tr><td>Logarithmic in time, \(a + b\ln(1+t)\)</td><td>0.18 b (&minus;0.14)</td><td>0.30 b (&minus;0.29)</td></tr>
    <tr><td>Exponential decay, time-weighted</td><td>0.51 b (&minus;0.43)</td><td>1.23 b (&minus;1.19)</td></tr>
    <tr><td>Exponential decay, event-level</td><td>0.57 b (&minus;0.54)</td><td>1.39 b (&minus;1.39)</td></tr>
    <tr><td>Trailing 14-day linear slope</td><td>0.60 b (&minus;0.49)</td><td>1.58 b (&minus;1.48)</td></tr>
    <tr><td>Resampled recent daily changes (median)</td><td>0.64 b (&minus;0.58)</td><td>1.65 b (&minus;1.65)</td></tr>
    <tr><td>Trailing 30-day linear slope</td><td>0.80 b (&minus;0.80)</td><td>1.92 b (&minus;1.92)</td></tr>
  </tbody>
</table>
</div>

Bias is forecast minus outcome, so a negative bias means the forecaster predicted more progress than occurred. There were 23 daily forecast days at the 7-day horizon and 16 at the 14-day horizon; they overlap heavily, so they amount to only a few independent tests.

Three things follow. First, every trend extrapolation, linear or exponential, predicted more progress than occurred, by half a bit to two bits within two weeks. The frontier has slowed faster than any of those curves expected. Second, the exponential fit is a description of the past and a poor forecaster: its asymptote moves with the fitting choices (`122.40` event-level, `122.70` time-weighted, which the record has already passed, and `121.58` when fitted only to records before November 29), and it does three to four times worse than the two simplest rules. Third, those two rules err in opposite directions, so they bracket the outcome: the frontier landed between the no-change forecast and the logarithmic forecast on 83% of forecast days at 7 days and 81% at 14 days. An interval built by resampling recent daily changes covered the outcome only 35% and 12% of the time against a nominal 80%, because progress arrives in bursts when a solver finds a new kernel layout and not as a steady drip.

Applied from the December 7 snapshot, the bracket puts the frontier between `122.15` and `122.67` on December 31, 2026 and between `121.70` and `122.67` on January 31, 2027, when the Bitcoin developers' draft proposals are due. Those horizons are longer than the ones tested, and the bracket assumes solvers stay inside the current algorithm family. A new paradigm, like the November 2 move to stored-leaf searches, would break it. On this evidence the leaderboard is on course to lose at most about one more bit by the end of January.

### Second, understand why this family of attacks has a floor near 117 bits

It is tempting to take the calmest linear slope above (`-8.75 bits/year` over the last 30 days) and project it forward into 2031–2034. **That extrapolation fails twice.** The backtest shows that the 30-day slope over-predicted progress by 0.8 bits after one week and 1.9 bits after two. And the algorithms on the board cannot follow the line down, whatever their pace.

Here is why. CurveSmash scores classical work in units of a fixed reference operation: for `secp256k1-ecdlp`, `C = 1,000` scalar AArch64 instructions (calibrated from Bitcoin Core's `field_5x52_int128_impl.h` `6M` batched-affine addition, where `6 × 179 = 1,074` instructions rounds to `1,000`), requiring success probability at least `0.39`. Crucially, **peak memory is reported separately and has zero effect on `time_log2` or leaderboard rank.**

Every one of the 362 published submissions on `secp256k1-ecdlp` remains an $$O(\sqrt{n})$$ generic or birthday algorithm. Exploiting `secp256k1`'s 6-fold GLV endomorphism and negation symmetries shrinks the search space to $$N = n/6 \approx 2^{253.415}$$. To achieve collision probability $$p = 0.39$$ in a set of size $$N$$, a birthday search requires at least

$$\sqrt{2 N \ln\!\left(\frac{1}{1 - 0.39}\right)} \approx 2^{126.70} \text{ leaves}$$

(expected Pollard's rho work is $$\sqrt{\pi N / 2} \approx 2^{127.03}$$ steps). Starting on November 2, solvers pushed below `125` bits not by breaking elliptic-curve math, but by switching from low-memory Pollard's rho to stored-leaf birthday searches and claiming scalar AArch64 instruction counts as low as **32.94 instructions per leaf** against the fixed `C = 1,000` denominator (fewer than the 179 instructions the cost model measures for a single field multiplication, and none of these entries has passed review):

$$\log_2\!\left(\frac{32.94}{1{,}000}\right) = -4.92 \text{ bits}.$$

That gives $$126.70 - 4.92 = 121.78$$ bits; table-lookup and coordination overhead account for the remaining 0.9 bits to the December 7 leader (`soispoke`, `122.67147`, `Awaiting review`). The price of those 3.4 bits is physically unrealizable: peak reserved memory up to $$2^{140.25}$$ **bytes** ($$1.66 \times 10^{42}$$ bytes)—roughly $$10^{19}$$ times all digital storage on Earth, or **278 times the mass of the entire planet** in 1 TB/gram NAND flash.

Even if an adversary could evaluate a 256-bit curve leaf in **one single AArch64 instruction** ($$\log_2(1/1000) = -9.97$$ bits), a birthday or rho search of this kind, which needs about $$2^{126.70}$$ leaves, could not score below **116.7 bits** under CurveSmash's `C = 1,000` metric. Going lower takes a different algorithm, not a faster kernel. Only **1 of 362** submissions has passed exploratory AI review, and CurveSmash's own rules say that acceptance means `plausible_not_refuted`, *"not novelty, a practical break, human approval or a demonstrated production attack."*

### Third, avoid the `C = 20,000` unit trap when comparing BN254 to `secp256k1`

A similar subtlety explains much of the December 6–7 controversy around BN254. On CurveSmash, both `bn254-gt-dlp` (170 published, **0 accepted**) and `bn254-pairing-inversion` (206 published, **0 accepted**) currently sit at **`75.6468`**. Plotting `75.65` directly on the `secp256k1` axis, however, is a **4.32-bit (20×) unit error**: per `tracks/classical-group-work-v2.json`, BN254 tracks divide scalar AArch64 instructions by **`C = 20,000`** (borrowed from `blst` dense $$\mathbb{F}_{p^{12}}$$ multiplication), not `C = 1,000`. Normalized onto `secp256k1`'s `C = 1,000` scale, BN254's `75.65` is **`~80.0` bits** (and `~89.9` bits in raw AArch64 instructions, versus `~132.6` raw instruction-bits for `secp256k1`'s `122.67`). As outgoing Ledger CTO Charles Guillemet and PLONK co-author Ariel Gabizon argued in pushing back against the Ethereum Foundation's warning, those unreviewed BN254 entries also ignore roughly $$2^{108}$$ memory—pointing instead to ZKNox's 160-bit toy-curve bounty for falsifiable proof.

### What the multi-proxy record actually shows about Bitcoin's governance clock

Putting Sections 1 and 2 together clarifies what the proxies do—and do not—establish when aligned against Layer-1 migration timelines:

1. **Automated AI engineering velocity is now measured in hours and days.** Across `CurveSmash` (18.6 bits in 32 hours and 266 records in 46 days, with Claude contributing `+14.20` bits, GPT `+6.84`, Gemini `+0.93`, DeepSeek `+0.20`, and Meta `+0.15`), `ECDSA.fail` (over 12× reduction in reversible point-addition cost in six months), `RSA-260` / `RSA-896` (AI-built GPU GNFS ports), and `Flock` / `SNARK.fast` (multi-fold hash-prover gains), once an algorithmic paradigm exists, AI agents compress its constant factors within weeks, after which gains tend to slow.
2. **Real breaks arrive as vertical cliffs, not smooth slopes—and the theoretical perimeter already moved in late 2026.** AI-assisted mathematics crossed several asymptotic barriers this fall: Anthropic's Levent Alpöge and Claude produced a Lean-verified proof of the Riemann Hypothesis (November 20), followed by four theoretical lattice-cryptography papers (November 30, introducing an asymptotic quantum quasi-polynomial algorithm for structured module lattices that CIRG assessed as "galactic" at deployed ML-KEM/ML-DSA parameters). Closer to elliptic curves, building on OpenAI's October 26 claimed refutation of the Exponential Time Hypothesis, **Akshima et al.** (October 29, updated December 2; followed by deterministic ePrint `2026/3020`) posted a classical $$2^{O(b/(\log b)^{1/4})}$$ subexponential algorithm for ECDLP—strictly galactic (yielding savings only at sizes $$\ge 2^{2^{17}}$$, irrelevant to 256-bit curves), yet a sign that classical hardness assumptions are no longer static. Combined with `ECDSA.fail` and 2026's 10×–100× physical-qubit compilation cuts, the mismatch is structural: **news about cryptographic risk now arrives within weeks, while Bitcoin's governance takes years.**

<figure>
  <img src="/images/curvesmash-bitcoin-pq/fig2_floor_cliff_and_clocks.svg" alt="Upper panel plots security levels from 2026 to 2035 on a unified C=1,000 scale, showing the CurveSmash frontier near 122.7 bits and slowing above the 116.7-bit floor for O(sqrt(n)) searches, a faded naive 30-day linear extrapolation marked invalid below 116.7 bits, a red vertical arrow illustrating sudden cliff risk (concrete O(n^1/3) near 85 bits or CRQC), the unit-adjusted BN254 line at 80.0 bits, and the 2030-2035 CNSA 2.0 / NIST IR 8547 / CRQC window. Lower panel aligns Solana (2027), Ethereum (2027-2029), and illustrative Taproot-pace Bitcoin BIP timelines (2027-2034)." />
  <figcaption><strong>Figure 3.</strong> On a unified <code>C = 1,000</code> scale, CurveSmash's constant-factor curve is slowing above the 116.7-bit floor for \(O(\sqrt{n})\) searches. The actual hazard is a vertical cliff—a concrete non-generic classical attack (the figure uses a hypothetical \(O(n^{1/3})\) attack, which would put a 256-bit curve near 85 bits; none is known) or a fault-tolerant CRQC—colliding with Bitcoin's multi-year governance calendar, which has no activation date and stretches directly into the 2030–2035 CNSA 2.0 / NIST IR 8547 window.</figcaption>
</figure>

---

## 3. The Practical Reality of Bitcoin’s Ossified Governance

Bitcoin's ossification is not an oversight; it is a deliberately cultivated immune system. No foundation can schedule a hard fork. No core team can impose a flag day by fiat. As the `bitcoin/bips` repository states plainly, assigning a BIP number implies neither consensus nor endorsement.

In quiet times, that friction is Bitcoin's strongest moat. During a cryptographic transition, every defensive layer compounds into delay:

- **No numbered post-quantum signature BIP—and no activation date.** [BIP-360 (Pay-to-Merkle-Root / P2MR)](https://bips.dev/360/), authored by Hunter Beast, Ethan Heilman, and Isabel Foxen Duke (numbered Dec 18, 2024; merged as P2MR in Feb 2026; v0.12.1 in Jul 2026), introduces a SegWit v2 (`bc1z`) Taproot-like output with the quantum-vulnerable key-path spend removed. That blocks *long-exposure* attacks on script trees, but **adds zero post-quantum signatures**, does not prevent *short-exposure* mempool attacks during spends, and contains **no activation parameters**. [BIP-361 (Post Quantum Migration and Legacy Signature Sunset)](https://bips.dev/361/) is an *Informational* draft whose header still lists its prerequisite PQ signature BIP as `TBD`. Even the December 3 joint statement by nine prominent Bitcoin developers only pledges to publish *draft* proposals—covering a signature scheme, Script integration, and a new output type—by the end of January 2027.
- **Even uncontroversial soft forks take roughly two years.** Taproot (BIP-341) enjoyed overwhelming consensus and forced zero existing coins to move, yet still took **22 months** from BIP numbering (January 19, 2020) to mainnet activation (November 14, 2021); SegWit took about 20 months from its BIP (December 2015) to activation (August 2017). At Taproot's frictionless pace starting from early-2027 numbering, opt-in post-quantum outputs would not activate until **late 2028**, pushing an illustrative BIP-361 Phase A (`160,000` blocks, ~3 years) to **2031–2032** and Phase B (+2 years) to **2033–2034**—inside the CNSA 2.0 (2030–2033) and early-to-mid-2030s CRQC risk window.
- **Unlike Taproot, PQ signatures force severe block-space and witness-economics tradeoffs.** A Taproot Schnorr signature is **64 bytes**. Hash-based [SHRINCS](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md) (authored by conduition, Ethan Heilman, Mikhail Kudinov, Oleksandr Kurbatov, Jonas Nick, and remix7531) uses a **48-byte** public key, **548–4,619-byte** stateful signatures, and a **5,777-byte** stateless fallback. Lattice-based **ML-DSA-65** (proposed in Zaenus's November witness-v3 draft and `bitcoin/bips` PR `#2398` on December 6, which uses pure FIPS 204 over a canonical message to avoid a 256-bit prehash collision bottleneck) requires a **3,309-byte signature plus a 1,952-byte public key** per input—5,261 bytes before script and control block. A 9× to 90× jump in witness weight reopens Bitcoin's most contested debates: block-weight limits, witness discount ratios, full-node bandwidth, and fee spikes.
- **Mathematical diversity vs. stateful key-management hazards.** Anthropic's November 30 lattice papers led [CIRG](https://cirg.org/statements/1/) to recommend mathematical diversity and crypto-agility, nudging conservative Bitcoiners toward **hash-based signatures** that add no hardness assumption beyond SHA-256. Yet compact hash-based schemes like stateful SHRINCS introduce an operational hazard: **reusing a signing counter**—after restoring a wallet from backup, cloning a VM, or failing over to a standby HSM—can allow signature forgery. Stateless fallbacks avoid counter reuse at roughly 10× the minimum stateful byte size.
- **Enormous on-chain exposure and custody inertia.** Reproducible full-node BIP-362 scans (`duncan0k` at block 975,019 and `shridlock`'s cross-check at block 978,760, Delving Bitcoin [`#3088`](https://delvingbitcoin.org/t/how-much-btc-sits-behind-keys-or-scripts-already-on-chain-block-975-019/3088)/`#3199`) count **7.16M–7.27M BTC (35.6%–36.1% of supply)** behind publicly visible keys—consistent with Glassnode's November 2026 count of **7.12 million BTC (35.4%)** and ChainQuery's **7,223,596 BTC (35.9%)** at block 978,029. Breaking that exposure down by output type shows where the immediate leverage sits: roughly **25.8% (~5.2 million BTC)** comes from *avoidable address reuse* (including **11.6% / ~2.3 million BTC** on exchanges), **222,545 BTC** sits across `53.0M` `P2TR` outputs (heavily skewed by sub-economic Ordinals/BRC-20 dust), and **1.71 million BTC** sits in early `P2PK` outputs across `44,439` UTXOs (`37,517` distinct keys; Hourglass V2 approximates `~34,000` addresses averaging `~50 BTC`). Migrating spot ETFs, cold-storage multisigs, hardware signers, and exchanges is a multi-year logistical campaign even after consensus rules activate.

---

## 4. How Fast Solana and Ethereum Can Move—and Why Bitcoin Can’t Copy Them

Comparing Layer-1 timelines highlights how much of Bitcoin's predicament is architectural and institutional rather than merely technical:

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th>Network</th>
      <th>Target Window (as of Dec 2026)</th>
      <th>Cryptographic Path</th>
      <th>Governance &amp; Exposure Advantage / Constraint</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Solana</strong></td>
      <td><strong>Mar 31, 2027</strong> (assets)<br><strong>End 2027</strong> (consensus)</td>
      <td>Pre-registered recovery keys across <strong>Falcon-512</strong> (666 B), <strong>ML-DSA-44</strong> (2,420 B), <strong>SLH-DSA-128s</strong> (7,856 B) + <code>SIMD-0579</code> Keccak syscall; <strong>Quantumglow</strong> (hash-based <code>Ax</code> replacing BLS12-381)</td>
      <td>Tight client coordination (Anza, Firedancer, Blueshift); 2026 groundwork shipped (<code>Ed25519-PoKoS</code>, Tx v1 4,096 B payload, 18.5k TPS PQ test cluster, Squads test).</td>
    </tr>
    <tr>
      <td><strong>Ethereum</strong></td>
      <td><strong>2027</strong> (<code>pqai27</code>)<br><strong>Dec 2028</strong> (<code>Mission 2028</code>)<br><strong>Dec 2029</strong> (Official EF)</td>
      <td>Keccak-256 hash-based stack: <code>leanSPHINCS</code> accounts via <strong>EIP-8141 Frames</strong>, <code>leanXMSS</code> + formally verified <code>leanVM</code> STARK aggregation, <code>leanDA</code></td>
      <td><strong>~72% of ETH (~88.1M ETH)</strong> has exposed pubkeys—a <em>higher</em> total share than BTC—but only <strong>~0.1%</strong> is long-dormant abandoned ETH. Still faces steep fork-cadence risk (<code>Glamsterdam</code> mainnet date unset; <code>Hegot&aacute;</code> scope contested).</td>
    </tr>
    <tr>
      <td><strong>Bitcoin</strong></td>
      <td><strong>No activation date</strong><br>(Jan 2027 9-dev drafts; illustrative Taproot pace: ~late 2028 opt-in, ~2031–34 BIP-361)</td>
      <td>BIP-360 (<code>P2MR</code>, no PQ sigs); candidate drafts: <strong>SHRINCS</strong> (hash-based), <strong>ML-DSA-65</strong> (PR #2398); no-fork stopgap: Fireblocks <code>PQB</code> (~$3 GPU/spend, requires non-standard miner relay)</td>
      <td>No foundation or scheduled hard-fork cadence; every new signature requires a soft fork; <strong>~8.5%–13% of supply (~1.7M P2PK / ~2.6M Lopp est.)</strong> sits in unrescuable or long-dormant exposed outputs.</td>
    </tr>
  </tbody>
</table>
</div>

Two nuances in that comparison are frequently missed. First, **Ethereum's faster targets (2027 and 2028) are contested and aggressive**: `Glamsterdam` has not yet reached mainnet (its Hoodi testnet fork is scheduled for December 15, 2026), and core developers are actively debating whether to drop FOCIL from `Hegotá` to hit Ethlabs' `pqai27` goal. Still, Ethereum's structural edge is real: once `EIP-8141` Frame transactions land, accounts gain execution-layer crypto-agility without needing a protocol fork for each new signature scheme.

Second, **Ethereum's dormant-coin advantage is about *abandonment*, not total exposure.** Roughly **72% of circulating ETH (~88.1 million ETH)** sits in accounts that have signed a transaction and therefore revealed their public keys—double Bitcoin's ~35–36% exposed share. The crucial difference is that almost all exposed ETH belongs to *active* accounts whose owners can migrate, leaving an estimated **~0.1% long-dormant abandoned** pool where doing nothing is tolerable. Bitcoin faces the inverse geometry: far lower active exposure if exchanges stop reusing addresses, paired with a massive, immovable ~1.7 million BTC relic of 2009–2010 P2PK outputs.

---

## 5. Post-Quantum vs. Post-AI: Where the Two Defenses Collide

Notice why Ethereum's researchers stopped calling this a purely "post-quantum" migration in November 2026 and renamed it **PQAI** (*post-quantum, post-AI*). That raises a deeper design question: is there a tension between hardening a protocol against quantum computers and hardening it against AI?

At the level of pure mathematical assumptions, the two goals mostly **converge**—both reward problems with minimal exploitable algebraic structure. The sharp tension appears the moment engineers try to make post-quantum cryptography *compact, fast, and deployable* on constrained blockchains. Almost every shortcut used to make PQC practical weakens you against AI—either mathematically or at the implementation layer:

1. **Structured math: compact PQC is the natural target for AI cryptanalysis.** Unstructured post-quantum primitives—stateless hash-based signatures (`SLH-DSA`), unstructured lattices (`FrodoKEM`), or Goppa codes (`Classic McEliece`)—carry huge keys or signatures. To shrink keys and speed up verification, practical PQC injects extra algebraic structure: cyclotomic rings and modules in structured lattices (`ML-KEM`, `ML-DSA`, `Falcon`, `HAWK`), or low-degree algebraic ZK-friendly hashes (`Poseidon`, `Poseidon2`) to compress giant PQ signatures inside SNARKs. That exact combination—rich algebraic structure plus far fewer decades of cryptanalysis—is where the concrete proxies in Section 1 show AI-assisted math landing first: Anthropic's [Claude Mythos Preview](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) cut `HAWK-256` key recovery from $$2^{64}$$ to $$2^{38}$$ via a previously unexploited lattice automorphism (leading its authors to withdraw HAWK from NIST Round 3 on July 29); Anthropic's November 30 lattice papers found an asymptotic quantum speedup *specifically* by exploiting the ring structure of module lattices while *strengthening* the security evidence for unstructured lattices; and the Ethereum Foundation's [`PQAI #1`](https://blog.ethereum.org/2026/11/24/pqai-1) (November 24) walked away from `Poseidon`/`Poseidon2` after persistent round-reduced algebraic attacks, reverting to battle-tested **Keccak-256** once binary-field provers (`Flock`/`Binius`/`leanVM`) made standard hashes fast enough to prove.
2. **Implementation and state complexity: PQC widens the AI bug-hunting surface.** AI-proofing is not only about theorem-proving; it is also about surviving autonomous exploit-finding at scale. Classical `secp256k1` signing is tiny and hardened by fifteen years of scrutiny (`libsecp256k1`). Practical PQ replacements expand the code and operational attack surface dramatically: lattice signers require delicate rejection sampling or constant-time floating-point FFTs (`Falcon`); compact hash-based schemes (stateful `SHRINCS`, `XMSS`) introduce **stateful signing counters** where a single backup restore or HSM failover enables forgery; and stateless hash-based aggregation shifts soundness onto a complex zkVM prover/verifier (which is why Ethereum made end-to-end formal verification of `leanVM` a prerequisite).
3. **Migration speed vs. premature ossification.** Quantum risk (Harvest-Now-Decrypt-Later and Bitcoin's multi-year soft-fork cycle) argues for moving early; AI cryptanalysis argues for distrusting young primitives. Historically, `SIKE` and `Rainbow` survived years of NIST review before falling to classical laptop attacks—and AI compresses that discovery window from years into days. Moving too fast locks a slow-moving protocol like Bitcoin into a primitive that AI could weaken before quantum hardware even arrives.
4. **The hybrid and agility catch-22.** Pairing a classical scheme with a lattice (`ECDSA + ML-DSA`) hedges against an AI lattice break *only while `ECDSA` still holds*—the day a CRQC arrives, the classical leg evaporates and you are back to lattice-only (unless you combine two independent PQ families, such as hash + lattice, paying the witness cost of both). Conversely, full multi-scheme crypto-agility multiplies verification backends, parsers, and DoS surfaces for AI exploit agents to probe.

<div class="table-wrap">
<table>
  <thead>
    <tr>
      <th>Cryptographic Family</th>
      <th>Quantum Resistance</th>
      <th>AI-Math Resistance</th>
      <th>AI-Bug / Ops Resistance</th>
      <th>Primary Price Paid</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Elliptic curves</strong> (<code>secp256k1</code>, <code>Ed25519</code>)</td>
      <td>Fails (Shor)</td>
      <td>Pressured at perimeter (galactic subexp; BN254 warnings)</td>
      <td>Very high (tiny, battle-tested)</td>
      <td>Broken by CRQC</td>
    </tr>
    <tr>
      <td><strong>Structured lattices</strong> (<code>ML-DSA</code>, <code>Falcon</code>)</td>
      <td>High (asymptotic caveat)</td>
      <td><strong>Medium–Low</strong> (ring structure = AI target; <code>HAWK</code> weakened &amp; withdrawn)</td>
      <td>Medium–Low (rejection sampling / FFT side channels)</td>
      <td>Algebraic &amp; implementation risk</td>
    </tr>
    <tr>
      <td><strong>Unstructured lattices / codes</strong> (<code>FrodoKEM</code>, <code>McEliece</code>)</td>
      <td>Very high</td>
      <td>High (minimal algebraic structure)</td>
      <td>Medium</td>
      <td>Very large keys / slower</td>
    </tr>
    <tr>
      <td><strong>Stateless hash-based</strong> (<code>SLH-DSA</code>, <code>leanSPHINCS</code> on SHA-256/Keccak)</td>
      <td><strong>Very high</strong> (Grover only)</td>
      <td><strong>Highest</strong> (decades of symmetric analysis, no algebraic traps)</td>
      <td>High (simple verifier, no signing state)</td>
      <td>Large signatures (5–8 KB)</td>
    </tr>
    <tr>
      <td><strong>Stateful hash-based</strong> (stateful <code>SHRINCS</code>, <code>XMSS</code>)</td>
      <td><strong>Very high</strong></td>
      <td><strong>Highest</strong></td>
      <td><strong>Low operationally</strong> (counter-reuse hazard)</td>
      <td>Key-management fragility</td>
    </tr>
  </tbody>
</table>
</div>

You *can* satisfy both post-quantum and post-AI security at once—the emerging PQAI sweet spot is **conservative, unstructured symmetric hashes (`SHA-256` or `Keccak-256`) paired with formal verification, clean key rotation, and binary-field STARK provers**—but there is no free lunch. Every shortcut taken to claw back block space or throughput directly re-introduces the exact surfaces AI is best at exploiting.

---

## 6. Inside Bitcoin’s “Big Tent”: Three Principled Views on Early Dormant Coins

Even if Bitcoin activates opt-in post-quantum outputs and gives active holders years to migrate, roughly **1.7 million BTC in early 2009–2010 P2PK outputs** (including the ~1.0–1.1 million BTC commonly attributed to the Patoshi pattern) may never move—and Jameson Lopp estimates at least **2.6 million BTC** stays exposed even if every active user upgrades.

Post-2012 wallets using BIP-32 hardened derivation or hashed output scripts can potentially be salvaged after an ECDSA sunset through zero-knowledge seed proofs or commit-reveal protocols because the legitimate owner knows a preimage or master seed that a curve-breaker cannot derive from an on-chain public key. **Early P2PK outputs have no such knowledge asymmetry:** the raw public key sits directly in the scriptPubKey and predates HD seed standards. Once `secp256k1` falls, a valid signature is indistinguishable from an original owner's.

What makes this dilemma hard is that **all three camps inside Bitcoin's "big tent" hold serious, internally coherent principles:**

1. **Property-Rights Absolutists ("Never Freeze, Never Confiscate").**
   Retroactively invalidating valid spend paths converts *"not your keys, not your coins"* into *"not your upgraded-by-committee-deadline, not your coins."* And dormancy is provably not abandonment: between **December 3 and December 6, 2026 alone**, **14,050 BTC across 281 coinbase rewards mined in December 2009 and January 2010** woke up after nearly 17 years—almost all moving cleanly into fresh single-use `P2WSH` addresses to hide their public keys rather than being liquidated. Once Bitcoin establishes consensus precedent for invalidating a class of UTXOs deemed "socially inconvenient," critics argue, future regulators or political coalitions gain a roadmap for targeted confiscation.

2. **Monetary-Integrity & Systemic-Defense Realists ("Sunset Broken Locks").**
   Doing nothing is not neutrality; it is an unvoted wealth transfer of 1.7–2.6+ million BTC to whichever state actor, AI lab, or quantum pioneer breaks `secp256k1` first—potentially funding market collapse or sustained 51% attacks. Inverting Satoshi Nakamoto's June 2010 remark that *"lost coins only make everyone else's coins worth slightly more; think of it as a donation to everyone,"* [BIP-361](https://bips.dev/361/) argues that quantum looting is *"a theft from everyone."* On this view, sunsetting broken cryptography after years of notice enforces an objective security floor rather than political censorship—and as Pieter Wuille warned in February 2026, credible market *belief* that vulnerable keys are compromised (for instance, a signed statement from old keys claiming CRQC capability) could send Bitcoin tumbling even before a mass liquidation occurs. Notably, even BIP-361 co-author Jameson Lopp wrote on September 17, 2026 that *"the next steps for the foreseeable future do not include BIP-361"*, prioritizing opt-in outputs, wallet hygiene, and rescue proofs first.

3. **Mechanism-Design Compromise Architects ("Throttle, Rescue, or Tripwire").**
   Rather than choosing between uncontrolled looting and permanent confiscation, this camp explores intermediate mechanisms:
   - **Rate-limiting & queues:** **Hourglass V2** (Hunter Beast and Michael Casey, Feb 2026; backed in principle by Samson Mow on Dec 5) restricts P2PK spends to `1` input and `1` net BTC per block (`~144 BTC/day`, taking `~32.3 years` to drain 1.7M BTC—less than one-third of today's 450 BTC/day block subsidy), turning any quantum raid into a visible public canary and miner-subsidizing fee auction without permanently confiscating dormant coins. Critics note that 1 BTC/block creates a decades-long hostage bottleneck if legitimate holders try to exit at once (prompting Delving Bitcoin `#3199` proposals for deterministic accumulating-room queues at 3.25–6.50 BTC/block).
   - **Rescue proofs for non-P2PK legacy coins:** **BIP-361 Phase B** (which absorbed the recovery concept once sketched as "Phase C" in Lopp's July 2025 mailing-list draft), Olaoluwa Osuntokun's BIP-32 ZK-STARK rescue proofs, Tim Ruffing's commit-reveal scheme (2018), conduition's `DropKick` (Aug 2026), and `QSAVE` (Sep 2026) shrink the unrescuable set down toward raw pre-2012 P2PK.
   - **Permissionless triggers & deterrents:** Pieter Wuille and Tadge Dryja's `P2XX-T` tripwire (June 2026)—where anyone demonstrating a break of a NUMS point automatically disables elliptic-curve paths in new output types without human committee discretion—and Cory Fields's collateralized "quantum landmines" (Nov 2026), which force post-Q-Day legacy spenders to post collateral slashable by pre-planted owner proofs.

   None of these dissolves the 2009–2010 P2PK paradox completely; each merely trades off who bears the cost—dormant owners, miners, or every BTC holder.

---

## 7. The Looming Fork Risk: Worse Than 2017

During the 2017 Blocksize War, both sides agreed on property rights and cryptographic validity; they fought over scaling topology and node decentralization. A contentious legacy-coin sunset would pit deeply principled, heavily capitalized coalitions against each other over the definition of ownership itself.

Even though BIP-361 is structured as a soft fork, a soft fork only prevents a permanent chain split if a clear economic majority and hashpower supermajority enforce the stricter rules. If a determined minority rejects a legacy-coin freeze—and remember that **any adversary capable of deriving legacy private keys holds a multi-billion-dollar incentive to subsidize hashpower on the unfrozen chain**—Bitcoin risks splitting cleanly into two competing monies:

- **`BTC-PQ` (Frozen or Encumbered Legacy):** Likely favored by regulated spot ETFs, public treasuries, and institutional custodians operating under fiduciary duty to avoid catastrophic supply dilution.
- **`BTC-Legacy` (Unfrozen):** Backed by immutability absolutists refusing retroactive UTXO invalidation, even while absorbing a live (or throttled) supply drain.

Replay ambiguity, Lightning channel force-closures, wrapped-BTC bridge pegs, and ETF/derivatives ticker disputes would fracture Bitcoin's monetary Schelling point all at once. Preventing that split requires deciding the architecture of *opt-in safety* long before anyone is forced to vote on *legacy coins*.

---

## 8. Six Concrete Steps Bitcoin Can Take Right Now

1. **Sweep avoidable exposure today—zero consensus change required.** Roughly **5.2 million BTC (25.8% of supply)** sits in reused addresses, including **~2.3 million BTC** on exchanges. Exchanges, custodians, and wallet vendors can cut Bitcoin's exposed surface by more than two-thirds right now by stopping address reuse, rotating balances to fresh single-use non-Taproot `bc1q` outputs, and adopting **BIP-362** (`EXPOSED_AT_REST` / `EXPOSED_ON_SPEND`) labeling across wallets and block explorers.
2. **Strictly decouple opt-in post-quantum migration from legacy coin freezing.** Ship the uncontroversial exit door first: finalize BIP-360 `P2MR` alongside the January 2027 nine-developer post-quantum signature proposals, prioritizing hash-based conservatism or hybrid mathematical diversity. Never hold active users' right to opt into post-quantum custody hostage to an unresolvable fight over Satoshi-era coins.
3. **Shrink the unrescuable UTXO set through audited rescue proofs.** Standardize and benchmark hash-only ZK-STARK BIP-32 seed proofs (building on `Flock`/`Binius` over `SHA-256`) and commit-reveal protocols (`DropKick`, Ruffing-style commitments) so that every post-2012 HD wallet holder knows their recovery phrase remains valid even under an emergency ECDSA restriction.
4. **Design, simulate, and audit contingency playbooks during peacetime.** Whether Bitcoin eventually adopts an Hourglass-style throttle, a deterministic exit queue, a `P2XX-T` tripwire, or a BIP-361 sunset, consensus code should be peer-reviewed and stress-tested on signet/regtest *before* a 40% panic crash tempts anyone into rushed emergency forks.
5. **Solve stateful-signature key management before mainnet activation.** If Bitcoin leans on compact hash-based signatures like stateful SHRINCS to keep block weight tolerable, hardware wallet makers and institutional custodians need counter-safe backup, restore, and HSM failover protocols—plus automatic fallback to stateless signatures whenever counter integrity is uncertain—tested years ahead of activation.
6. **Fund verifiable, tamper-resistant, multi-proxy cryptographic telemetry.** Markets should not swing 30% on memory-blind CurveSmash scores, tail-nonce-ground quantum circuits, or unverified rumors. The ecosystem should fund open, memory-penalized benchmarks evaluated on **secret out-of-sample seeds** alongside scaled-down concrete curve and signature bounties (such as ZKNox's 160-bit BN254 challenge and `HashSmash-Pareto`) so node operators and markets act on falsifiable evidence rather than panic.

---

## Data & Primary Sources

- **Multi-proxy benchmarks & observatories:** [ECDSA.fail](https://ecdsa.fail/) & [`Layr-Labs/ecdsafail-challenge`](https://github.com/Layr-Labs/ecdsafail-challenge) (commit `fbc0395`, Dec 7, 2026); Long et al., [`arXiv:2609.09582v2`](https://arxiv.org/abs/2609.09582) (Sep 2026); Double AI, [*Double Agent Discovers Record-Breaking ECDSA Cracking Circuit*](https://www.doubleai.com/research/double-agent-discovers-record-breaking-ecdsa-cracking-circuit) (Aug 10, 2026); [Yukon CurveSmash `secp256k1-ecdlp`](https://www.yukon.org/curvesmash?track=secp256k1-ecdlp#curve-track-detail), [`Layr-Labs/curvesma.sh`](https://github.com/Layr-Labs/curvesma.sh) at commit `8e5f485` (`tracks/classical-group-work-v2.json` & `tracks/docs/COST_MODEL.md`), our archived 266-record snapshot ([`frontier_secp256k1.csv`](/images/curvesmash-bitcoin-pq/frontier_secp256k1.csv), captured Dec 7, 2026 16:47 UTC), and the forecast backtest ([`forecast_backtest.py`](/images/curvesmash-bitcoin-pq/forecast_backtest.py))—the CurveSmash memory, instructions-per-leaf, per-model, and BN254 figures quoted above were read from the live leaderboard on December 7 and are not in the archived CSV; [`Layr-Labs/hash-smash-pareto`](https://github.com/Layr-Labs/hash-smash-pareto) & [39-Step SHA-256 Writeup](https://eternax.ai/blogs/sha-256-39-step-collisions-below-generic-search/index.html) (Oct 21, 2026); [`nikete/bitcoin-cryptanalysis-bench`](https://github.com/nikete/bitcoin-cryptanalysis-bench) Observatory.
- **Concrete cryptanalysis, AI benchmarks & defensive provers:** Anthropic, [*Discovering Cryptographic Weaknesses with Claude*](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) (Jul 28, 2026); [HAWK withdrawal notice (`hawk-sign.info`)](https://hawk-sign.info/) & [NIST Round 3 Additional Digital Signatures](https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures) (Jul 29, 2026); Fluri et al., [`CryptanalysisBench` (`arXiv:2607.18538`)](https://arxiv.org/abs/2607.18538) (Jul 2026); Cognition, [*Factoring RSA-260*](https://cognition.com/blog/factoring-rsa-260) (Sep 9, 2026); [PostQuantum.com, *RSA-896 Factored With Claude*](https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/) (Sep 19, 2026); Bünz, Rothblum & Wang, [`Flock` (`arXiv:2607.27491`)](https://arxiv.org/abs/2607.27491) (Jul 29, 2026); [CIRG Initial Assessment of Anthropic's Lattice Findings](https://cirg.org/statements/1/) (Nov 30, 2026); Akshima et al., [*A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm*](https://raw.githubusercontent.com/bochum-crypto/subexponential-ecdl/refs/heads/main/subexponential-ecdl.pdf) (Oct–Dec 2026); [Ethereum Foundation BN254 Security Warning](https://blog.ethereum.org/2026/12/06/bn254-security-warning) (Dec 6, 2026); Ethereum Foundation, [`PQAI #1`: Keccak-256 for Ethereum's Post-Quantum, Post-AI Era](https://blog.ethereum.org/2026/11/24/pqai-1) (Nov 24, 2026).
- **Quantum resource estimates:** Babbush, Drake, Boneh et al., [`arXiv:2603.28846`](https://arxiv.org/abs/2603.28846) (Mar 2026); [IonQ `secp256k1` 20,000-Qubit Blueprint](https://postquantum.com/quantum-research/ionq-secp256k1-resource-estimate/) (Sep 8, 2026); CU Boulder symmetries preprint, [`arXiv:2611.31585`](https://arxiv.org/abs/2611.31585) (Nov 2026).
- **Bitcoin BIPs, exposure censuses & ecosystem roadmaps:** [BIP-360 (P2MR)](https://bips.dev/360/), [BIP-361](https://bips.dev/361/), [BIP-362 PR `#2294`](https://github.com/bitcoin/bips/pull/2294), [P2MR ML-DSA-65 PR `#2398`](https://github.com/bitcoin/bips/pull/2398), [SHRINCS draft BIP](https://github.com/SHRINCS/shrincs-bip/blob/main/SHRINCS.md), [Hourglass V2](https://github.com/cryptoquick/bips/blob/hourglass-v2/bip-hourglass-v2.mediawiki), [Dec 3 nine-developer joint statement on Delving Bitcoin](https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166), [`duncan0k` UTXO Exposure Census (Delving `#3088`)](https://delvingbitcoin.org/t/how-much-btc-sits-behind-keys-or-scripts-already-on-chain-block-975-019/3088), [Bitcoin Optech Newsletter `#434`](https://bitcoinops.org/en/newsletters/2026/12/04/), [Solana Foundation Post-Quantum Roadmap](https://solana.com/news/solana-is-going-post-quantum) (Dec 3, 2026), [PostQuantum.com Ethereum vs. Bitcoin Deadlines](https://postquantum.com/security-pqc/ethereum-bitcoin-post-quantum-deadlines/) (Dec 1, 2026), [Stakefish Ethereum PQ Roadmap](https://blog.stake.fish/ethereum-post-quantum-roadmap/) (Nov 9, 2026), [Jameson Lopp, *Bitcoin's Quantum Migration Debate*](https://blog.lopp.net/bitcoin-quantum-migration-debate/) (Sep 17, 2026), and [DeFi Due Diligence PQ Guides](https://defi-due-diligence.com/blog/bitcoin-quantum-migration-proposals-compared/) (Dec 3, 2026).
