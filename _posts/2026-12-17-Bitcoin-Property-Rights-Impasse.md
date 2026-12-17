---
layout: post
title: "Bitcoin's property rights are stuck"
permalink: bitcoin-property-rights-impasse
math: true
---

*December 17, 2026*

On Tuesday, Kaiyi Zhang released a new approach to elliptic curve discrete logarithms. About a day later, [Eike Kiltz claimed an improvement](https://hexagonmath.org/2612.03048v1) from $L_q[1/2,\\sqrt{12}]$ to $L_q[1/2,2]$.

Yesterday I [gave even odds](https://www.nikete.com/next-elliptic-curve-breakthrough) that by the end of 2027 we would have an independently checked deterministic general result with a constant of 3 or better. Kiltz is already a candidate on the known-order interpretation of that prediction. The full proof still needs independent checking, and the general case without supplied order information has an expected-time rather than deterministic worst-case guarantee.

Neither paper establishes a practical attack on Bitcoin. But look at the speed at which the research questions are changing.

[Scott Aaronson](https://scottaaronson.blog/?p=10496) captures both sides of the story rather well:

> On the other hand … *dude*. Do you have any idea how little would need to improve at this point, for Bitcoin to be in danger?

And, in an update:

> (**Update:** I’m told by others that my information is outdated, and the Bitcoin community *has* started to take the issue much more seriously within the last month. I hope for their sakes that that’s true!)

Both observations matter. Cryptanalysis is moving quickly, and so is the engineering response from Bitcoin developers. But there is a third problem, on which I see much less progress: what to do about ownership when the old signatures no longer establish it.

## What do I want my node to do?

Suppose I have migrated all my bitcoin to a signature scheme that survives an elliptic curve break. Tomorrow a large block of coins mined in 2009 moves using the old signature scheme.

What do I want my node to do?

If the transaction is from the original owner, I want it accepted. If it is from someone who computed the owner's private key, I want it rejected.

The problem is that the two transactions can be indistinguishable.

This isn't a question of whether we can invent a better signature scheme. Imagine we already have a perfect one. It doesn't tell us which of two people who know the same old private key is entitled to move the money into it.

A protocol can decide which transactions are valid. It cannot recover information about the identity of an owner that its inputs do not contain.

## Bitcoin's signature migration is moving quickly too

Credit where it's due: Bitcoin developers are moving remarkably quickly to find a way off elliptic curve signatures. [Tim Ruffing](https://delvingbitcoin.org/t/why-bitcoin-needs-to-move-off-secp256k1-quickly/3588) has made a compelling case for urgent migration. [BIP 360](https://bips.dev/360/), by Hunter Beast, Ethan Heilman and Isabel Foxen Duke, proposes removing Taproot's vulnerable key-spending path and preparing the ground for new signature schemes. There is active work on [hash-based signatures and their implementation](https://github.com/bitcoin/bips/pull/2407). [Scott Aaronson](https://scottaaronson.blog/?p=10496) has expressed related concerns.

These are meaningful engineering advances, not yet activated consensus changes. I am increasingly optimistic about the technical feasibility of giving active Bitcoin holders a way to secure their coins against an elliptic curve break. Bitcoin needs both a secure replacement for elliptic curve signatures and a way to settle the ownership of coins whose holders cannot migrate or independently establish their claims. These are complementary, necessary parts of the response. The progress on the first is encouraging; what worries me is the apparent impasse on the second.

[BIP 361](https://bips.dev/361/) proposes a sunset for legacy signatures, with rescue mechanisms where holders possess additional secrets. This is a sensible direction. For example, a wallet seed can contain information that a recovered signing key does not.

A particularly useful [discussion on Delving Bitcoin](https://delvingbitcoin.org/t/what-survives-an-elliptic-curve-break-ownership-recovery-and-migration-of-existing-coins/3637) separates coins according to what evidence of ownership would survive a break. Its blockchain census finds about 1.7 million BTC in unspent pay-to-public-key outputs, almost all created before 2012. We don't know how many of their owners have additional usable evidence.

The discussion also proposes limiting the rate at which coins without such evidence can move. This could contain damage. It doesn't distinguish a thief from an owner.

For the coins where nothing independently authenticates the original owner, the choices are still:

- Accept legacy spends, potentially allowing a redistribution to whoever acquires the ability to compute keys first.
- Reject legacy spends, potentially dispossessing legitimate holders who did not migrate.
- Introduce a new criterion of ownership, with no agreed criterion that works for all these coins.

There are good arguments for the first two. If you think ownership in Bitcoin consists entirely of satisfying the spending conditions, accepting a mathematically recovered key is consistent with the old rules. If you think those conditions were meant to protect the original holder, disabling them when they cease to do so is consistent with their purpose.

The two positions used to produce the same outcomes. They no longer would.

## An institutional externality

If my email provider changes its authentication scheme, my migration need not depend on what happens to the accounts of people who haven't logged in since 2009.

Bitcoin is different. The treatment of those old coins changes the distribution of wealth on the ledger I use. It could change which ledger exchanges recognize, which asset contracts settle in, and which chain people consider Bitcoin.

Migrating my own coins doesn't resolve any of that. I have privately secured my spending authority but remain exposed to the collective decision about everyone else's.

The hard part is finding a rule that people with very different interests will accept before they know whether they will benefit from it. The problem gets worse if some participants privately know more about the state of cryptanalysis than others.

## Acceleration versus stasis

It is tempting to describe all this as a race between cryptanalysis and migration.

That framing obscures the fact that Bitcoin has two distinct problems to solve, and that solving either one alone is insufficient. I can see the progress in cryptanalysis. I can also see rapid progress on Bitcoin's own defensive engineering: designing replacement signatures and recovering coins for which additional evidence exists. What I cannot see is comparable progress towards agreement on the treatment of the coins for which no such evidence exists.

There is no broadly accepted solution to that problem whose implementation we are merely waiting for.

What would change my mind? A credible new source of independently verifiable evidence for the oldest exposed coins, or a concrete settlement rule that proponents of both preserving legacy spending rights and preventing cryptanalytic theft are willing to accept.

I would like to measure progress on that alongside the mathematical breakthroughs. So far the contrast is striking.

AI is making it cheaper to discover new mathematics. It is not making it cheaper to agree on who owns the money when the old mathematics stops working.

*Disclosure: I hold a short position in Strategy (MSTR).*
