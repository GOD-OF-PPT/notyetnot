---
title: "Diagrams & Mathematical Proof: Z₂ Polarity State Machine & Impossibility Theorems"
description: "Formalizing Yongjia Xuanjue’s polarity of affirmation (+1) and negation (−1) as the two-element multiplicative group Z₂: interactive state transition machine, oscillation waveform, and five theorems proving why negation has no fixed point and 0 lies outside S."
keywords: Z2 mathematical model,polarity state machine,tetralemma logic proof,no fixed point negation,impossibility theorem,Yongjia Xuanjue math,notnotyes
prev:
  text: Close Reading
  link: /en/close-reading
next:
  text: Q&A Addendum
  link: /en/qa
---

# Diagrams & Mathematical Proof

Translating Yongjia Xuanjue’s analysis of affirmation and negation into a flowchart, a state transition machine, and the simplest nontrivial algebraic group—the two-element multiplicative group $\mathbb{Z}_2 = (\{+1, -1\}, \times)$—makes it immediately transparent why verbal negation can never step off the axis.

---

## 1. Visual Diagrams

### 1.1 Flowchart: The Staircase of Stance-Taking

<StaircaseFlowchart />

### 1.2 Interactive State Machine & $\pm 1$ Polarity Lab

This interactive $\mathbb{Z}_2$ state machine unites the two-state oscillation diagram with a hands-on polarity experiment. Click **Affirm**, **Negate**, or **Claim “I am at 0”**, and observe both the state transitions and the live oscillation trace $p_k = (-1)^k p_0$:

<Z2StateMachineLab />

---

## 2. The $\mathbb{Z}_2$ Mathematical Model

### 2.1 Definitions & Axioms

- **Polarity set** $S = \{+1, -1\}$, where $+1$ represents **Affirmation** (*是*) and $-1$ represents **Negation** (*非*).
- Every mental stance $j$ carries a polarity $\operatorname{pol}(j) \in S$.

**Axiom 1 (Act over Content):** Polarity is determined solely by the outermost mental act, independent of content.

$$\operatorname{pol}(\text{是无}) = +1$$

*(Although the content is “non-being,” the act is still affirmation.)*

**Axiom 2 (Composition as Multiplication):** Applying a further act to an existing stance multiplies its polarity.

$$\begin{aligned}
\operatorname{pol}(\text{非}(j)) &= (-1) \cdot \operatorname{pol}(j), \\
\operatorname{pol}(\text{是}(j)) &= (+1) \cdot \operatorname{pol}(j)
\end{aligned}$$

Algebraically, $(S, \times)$ is the two-element group $\mathbb{Z}_2$.

---

### 2.2 Clause-by-Clause Mapping

| Original Clause | Computation | Polarity Verdict |
|---|---|---|
| 是有、是无 *(Affirm being / non-being)* | $+1$ | Falls into Affirmation |
| 非有、非无 *(Negate being / non-being)* | $-1$ | Falls into Negation |
| 双非破两是，犹是非 *(Refute two affirmations)* | $(-1) \times (+1) = -1$ | Still Negation |
| 双非破两非，即是是 *(Refute two negations)* | $(-1) \times (-1) = +1$ | Back to Affirmation |
| 非是非非之是 *(Affirmation of Neither)* | Asserting “neither yes nor no”: outermost act is assertion ($+1$) | Still Affirmation |
| 不非不不非、不是不不是 *(Non-arising)* | No stance arises, denoted $0$ | Level 4 ($0 \notin S$) |

---

### 2.3 Core Rule: Negation Has No Fixed Point

The core mechanics of the entire model condense into a single rule:

> **Along the axis of affirmation and negation, affirming is $+1$ and negating is $-1$; every inversion necessarily flips to the opposite pole.**

Stated algebraically, **negation has no fixed point**:

$$(-1) \cdot x = x \quad \text{has no solution in } S$$

In other words, **there is no such thing as a “neutral negation.”** The moment you negate, you step onto the opposite side—which is why negation can never turn you into an outside referee.

---

### 2.4 Five Theorems

#### Theorem 1 (Closure: Unable to Leave the Axis)

Any finite sequence of affirmations and negations yields a polarity in $S$.

*Proof:* By induction on step count $n$. Clearly true for $n = 1$. Suppose after $n$ steps $p \in S$; step $n+1$ multiplies by $\pm 1$, and $(\pm 1) \times (\pm 1) \in S$. $\blacksquare$

#### Theorem 2 (Oscillation: *Continuous* / 绵)

Starting from polarity $p_0$, applying negation $k$ consecutive times yields:

$$p_k = (-1)^k \, p_0$$

The value bounces endlessly between $+1$ and $-1$. As $k \to \infty$, no limit exists: **even infinitely many negations never converge to a neutral point.** $\blacksquare$

#### Theorem 3 (Unreachability)

Denote Level 4 by $0$. Since $0 \notin S$, Theorem 1 guarantees no finite chain of operations reaches $0$, and Theorem 2 guarantees taking a limit never reaches $0$ either. $\blacksquare$

#### Theorem 4 (Unspeakability: *Subtle* / 微)

Uttering “I am at $0$” is itself a stance whose outermost act is assertion:

$$\operatorname{pol}(\text{“I am at } 0\text{”}) = +1 \in S$$

The moment Level 4 is spoken as a claim, it falls straight back into $S$. $\blacksquare$

#### Theorem 5 (Level 4 Has No Solution in $S$)

Suppose one tried to interpret the character *不* in Level 4 as yet another inversion (multiplying by $-1$):

$$\begin{aligned}
\text{不非} &= (-1)(-1) = +1, \\
\text{不不非} &= (-1)(-1)(-1) = -1
\end{aligned}$$

Requiring both *不非* and *不不非* demands a single value equal to $+1$ and $-1$ simultaneously, which has no solution in $S$. Likewise:

$$\begin{aligned}
\text{不是} &= (-1)(+1) = -1, \\
\text{不不是} &= (-1)(-1)(+1) = +1
\end{aligned}$$

also has no solution. $\blacksquare$

**Corollary:** Level 4 is not a stance and does not lie on this axis. The six *不* characters in Block ⑤ cannot be read as another inversion—they denote **applying no operation at all**.

---

### 2.5 Two Clarifications

**Clarification 1: What flips is the act, not the content.**

| Statement | Content | Polarity |
|---|---|---|
| 心不是有 *(Not affirming being)* | Opposite of “being” | $-1$ (Negation) |
| 心是无 *(Affirming non-being)* | Also opposite of “being” | $+1$ (Affirmation) |

Nearly identical in content, yet opposite in polarity. “Flipping to the other side” means switching between affirming and negating, not between “being” and “non-being.”

**Clarification 2: Not inverting still stays on the axis.**

| Operation | Outcome |
|---|---|
| Invert (multiply by $-1$) | Flips to the opposite pole |
| Do not invert (multiply by $+1$) | Stays on the same pole |

Whether you flip or stand still, you remain inside $S$. Zero ($0$) is never the product of any multiplication in $S$.

---

### 2.6 Conclusion

$$\boxed{\; S \text{ is closed under } \times,\ \text{and } 0 \notin S \;}$$

**Using a stance to eliminate stance-taking can never eliminate it.** That is why Yongjia closes without a formula, offering only one instruction: **with a clear spirit and quiet mind, examine it closely.**

---

### 2.7 Limits of the Analogy Model

This is an **explanatory analogy**, not a claim that Yongjia was doing formal algebra.

1. In classical logic, $\neg\neg p = p$ returns to the **same proposition**; here, double negation returns only to the **polarity** of affirmation, not necessarily the original content.
2. $0$ is not a third option you can “select.” Treating $0$ as a selectable choice makes selecting it a $+1$ act, returning to Level 3 (Theorem 4).
3. The entire model rests on Axiom 1 (“act over content”), which is both its sharpest insight and the premise most worth questioning further.
