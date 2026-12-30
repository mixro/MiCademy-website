# Block diagrams of sampled-data systems

*Lecture 3, updated with the 2026/27 Lecture 2 · EEU 08101 Control Engineering Digital Analysis*

## Where the samplers sit

The first step in digital modelling is to see **where the samplers are**, because that decides which transforms can be multiplied.

<figure class="fig"><svg viewBox="0 0 640 215" role="img" aria-label="Three configurations: continuous, sampled input, and sampled input and output."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="30" y="45" text-anchor="middle" class="d-t b">R</text><line x1="42" y1="40" x2="120" y2="40" class="d-ax" /><line x1="120" y1="40" x2="160" y2="40" class="d-ax"  marker-end="url(#ah)"/><rect x="160" y="18" width="90" height="44" rx="10" class="d-box b"/><text x="205.0" y="45.0" text-anchor="middle" class="d-t b">G(s)</text><line x1="250" y1="40" x2="300" y2="40" class="d-ax" /><line x1="300" y1="40" x2="380" y2="40" class="d-ax"  marker-end="url(#ah)"/><text x="390" y="45" text-anchor="start" class="d-t b">C</text><text x="440" y="45" text-anchor="start" class="d-t s m">(a) continuous</text><text x="30" y="115" text-anchor="middle" class="d-t b">R</text><line x1="42" y1="110" x2="71.0" y2="110" class="d-ax" /><circle cx="71.0" cy="110" r="3.5" class="d-dot"/><line x1="71.0" y1="110" x2="90.0" y2="98" class="d-ax w" /><circle cx="91.0" cy="110" r="3.5" class="d-dot"/><line x1="91.0" y1="110" x2="120" y2="110" class="d-ax" /><text x="130" y="98" text-anchor="middle" class="d-t s m">R*</text><line x1="120" y1="110" x2="160" y2="110" class="d-ax"  marker-end="url(#ah)"/><rect x="160" y="88" width="90" height="44" rx="10" class="d-box b"/><text x="205.0" y="115.0" text-anchor="middle" class="d-t b">G(s)</text><line x1="250" y1="110" x2="300" y2="110" class="d-ax" /><line x1="300" y1="110" x2="380" y2="110" class="d-ax"  marker-end="url(#ah)"/><text x="390" y="115" text-anchor="start" class="d-t b">C</text><text x="440" y="115" text-anchor="start" class="d-t s m">(b) sampled input</text><text x="30" y="185" text-anchor="middle" class="d-t b">R</text><line x1="42" y1="180" x2="71.0" y2="180" class="d-ax" /><circle cx="71.0" cy="180" r="3.5" class="d-dot"/><line x1="71.0" y1="180" x2="90.0" y2="168" class="d-ax w" /><circle cx="91.0" cy="180" r="3.5" class="d-dot"/><line x1="91.0" y1="180" x2="120" y2="180" class="d-ax" /><text x="130" y="168" text-anchor="middle" class="d-t s m">R*</text><line x1="120" y1="180" x2="160" y2="180" class="d-ax"  marker-end="url(#ah)"/><rect x="160" y="158" width="90" height="44" rx="10" class="d-box b"/><text x="205.0" y="185.0" text-anchor="middle" class="d-t b">G(s)</text><line x1="250" y1="180" x2="300" y2="180" class="d-ax" /><line x1="300" y1="180" x2="330.0" y2="180" class="d-ax" /><circle cx="330.0" cy="180" r="3.5" class="d-dot"/><line x1="330.0" y1="180" x2="349.0" y2="168" class="d-ax w" /><circle cx="350.0" cy="180" r="3.5" class="d-dot"/><line x1="350.0" y1="180" x2="380" y2="180" class="d-ax" /><text x="390" y="185" text-anchor="start" class="d-t b">C*</text><text x="440" y="185" text-anchor="start" class="d-t s m">(c) sampled input and output</text></svg><figcaption>Where the samplers sit. (a) Ordinary analogue system. (b) Only the input is sampled: G(s) sees a train of impulses R*. (c) Input and output are both sampled, as in a microprocessor-based controller, where every internal signal is a sequence of numbers. In (c) C(z) = G(z)R(z).</figcaption></figure>

- **(a) Continuous:** a traditional analog system; $G(s)$ responds to $r(t)$ all the time.
- **(b) Sampled input:** only the input is sampled, and $G(s)$ sees a train of impulses $r^*(t)$.
- **(c) Sampled input and output:** typical digital control. This is how a microprocessor-based controller is modelled, since all its internal signals are sequences of numbers, not continuous voltages. Here $C(z) = G(z)R(z)$.

## Rules of digital block-diagram reduction

The key rule:

> **If two blocks are in the same continuous path, with no sampler between them, multiply them in the s-domain first, then take the z-transform.**

Write $G_1G_2(z) = \mathcal{Z}\{G_1(s)G_2(s)\}$. In general this is **not** equal to $G_1(z)G_2(z)$.

| Configuration | Result |
|---|---|
| (a) Cascade **with** a sampler between the blocks | $C(z) = R(z)\,G_1(z)\,G_2(z)$ |
| (b) Cascade **without** a sampler between them | $C(z) = R(z)\,G_1G_2(z)$ |
| (c) Feedback loop, sampler in the forward path only | $T(z) = \dfrac{G(z)}{1 + GH(z)}$ |
| (d) Feedback loop, samplers in both the forward and the feedback paths | $T(z) = \dfrac{G(z)}{1 + G(z)H(z)}$ |

**A quick check of rule (b).** Take $G_1 = \dfrac1s$ and $G_2 = \dfrac{1}{s + 1}$ with $T = 1$.

- $G_1(z)G_2(z) = \dfrac{z}{z - 1}\cdot\dfrac{z}{z - 0.368}$.
- $G_1G_2(z) = \mathcal{Z}\left\{\dfrac1s - \dfrac{1}{s + 1}\right\} = \dfrac{0.632z}{(z - 1)(z - 0.368)}$.

The two are clearly different.

### Example: the same cascade with and without a sampler

*$H_1(s) = \dfrac{1}{s + 2}$ and $H_2(s) = \dfrac{2}{s + 4}$ have a sampled input. Find $H(z)$ for each connection, then take $T = 0.1$ s.*

<figure class="fig"><svg viewBox="0 0 580 200" role="img" aria-label="Two cascades: (a) blocks directly connected, (b) blocks separated by a sampler."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="14" y="23" text-anchor="start" class="d-t b">(a)</text><text x="30" y="43" text-anchor="middle" class="d-t s">U(s)</text><polyline points="14,55 62,55" class="d-ax"/><circle cx="62" cy="55" r="3" class="d-dot"/><circle cx="86" cy="55" r="3" class="d-dot"/><polyline points="62,55 84,43" class="d-ax"/><text x="74" y="37" text-anchor="middle" class="d-t s m">T</text><polyline points="86,55 130,55" class="d-ax" marker-end="url(#ah)"/><rect x="130" y="35" width="80" height="40" rx="10" class="d-box a"/><text x="170" y="60" text-anchor="middle" class="d-t b">H<tspan dy="4" font-size="10">1</tspan><tspan dy="-4">(</tspan>s)</text><polyline points="210,55 306,55" class="d-ax" marker-end="url(#ah)"/><rect x="306" y="35" width="80" height="40" rx="10" class="d-box a"/><text x="346" y="60" text-anchor="middle" class="d-t b">H<tspan dy="4" font-size="10">2</tspan><tspan dy="-4">(</tspan>s)</text><polyline points="386,55 424,55" class="d-ax"/><circle cx="424" cy="55" r="3" class="d-dot"/><circle cx="448" cy="55" r="3" class="d-dot"/><polyline points="424,55 446,43" class="d-ax"/><text x="436" y="37" text-anchor="middle" class="d-t s m">T</text><polyline points="448,55 500,55" class="d-ax" marker-end="url(#ah)"/><text x="478" y="43" text-anchor="middle" class="d-t s">Y(z)</text><text x="14" y="123" text-anchor="start" class="d-t b">(b)</text><text x="30" y="143" text-anchor="middle" class="d-t s">U(s)</text><polyline points="14,155 62,155" class="d-ax"/><circle cx="62" cy="155" r="3" class="d-dot"/><circle cx="86" cy="155" r="3" class="d-dot"/><polyline points="62,155 84,143" class="d-ax"/><text x="74" y="137" text-anchor="middle" class="d-t s m">T</text><polyline points="86,155 130,155" class="d-ax" marker-end="url(#ah)"/><rect x="130" y="135" width="80" height="40" rx="10" class="d-box a"/><text x="170" y="160" text-anchor="middle" class="d-t b">H<tspan dy="4" font-size="10">1</tspan><tspan dy="-4">(</tspan>s)</text><polyline points="210,155 246,155" class="d-ax"/><circle cx="246" cy="155" r="3" class="d-dot"/><circle cx="270" cy="155" r="3" class="d-dot"/><polyline points="246,155 268,143" class="d-ax"/><text x="258" y="137" text-anchor="middle" class="d-t s m">T</text><polyline points="270,155 306,155" class="d-ax" marker-end="url(#ah)"/><rect x="306" y="135" width="80" height="40" rx="10" class="d-box a"/><text x="346" y="160" text-anchor="middle" class="d-t b">H<tspan dy="4" font-size="10">2</tspan><tspan dy="-4">(</tspan>s)</text><polyline points="386,155 424,155" class="d-ax"/><circle cx="424" cy="155" r="3" class="d-dot"/><circle cx="448" cy="155" r="3" class="d-dot"/><polyline points="424,155 446,143" class="d-ax"/><text x="436" y="137" text-anchor="middle" class="d-t s m">T</text><polyline points="448,155 500,155" class="d-ax" marker-end="url(#ah)"/><text x="478" y="143" text-anchor="middle" class="d-t s">Y(z)</text></svg><figcaption>(a) No sampler between the blocks: Y(z) = (H<sub>1</sub>H<sub>2</sub>)(z)U(z). (b) A sampler between them: Y(z) = H<sub>1</sub>(z)H<sub>2</sub>(z)U(z).</figcaption></figure>

**(a) Directly connected.** Multiply in the s-domain first:

$$H(s) = \frac{2}{(s + 2)(s + 4)} = \frac{1}{s + 2} - \frac{1}{s + 4}$$

$$h(kT) = e^{-2kT} - e^{-4kT}$$

$$\begin{aligned}H(z) &= \frac{z}{z - e^{-2T}} - \frac{z}{z - e^{-4T}} \\ &= \frac{(e^{-2T} - e^{-4T})z}{(z - e^{-2T})(z - e^{-4T})}\end{aligned}$$

**(b) Separated by a sampler.** Transform each block, then multiply:

$$\begin{aligned}H(z) &= \frac{z}{z - e^{-2T}}\cdot\frac{2z}{z - e^{-4T}} \\ &= \frac{2z^2}{(z - e^{-2T})(z - e^{-4T})}\end{aligned}$$

**With $T = 0.1$ s:**

$$\begin{gathered}\text{(a)}\;\frac{0.1484z}{(z - 0.8187)(z - 0.6703)} \\ \text{(b)}\;\frac{2z^2}{(z - 0.8187)(z - 0.6703)}\end{gathered}$$

<figure class="fig"><svg viewBox="0 0 600 250" role="img" aria-label="Sampled impulse responses of the two cascades for T = 0.1 s."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><polyline points="52,160.5 582,160.5" class="d-mut2"/><text x="44" y="164.5" text-anchor="end" class="d-t s m">1</text><polyline points="52,107 582,107" class="d-mut2"/><text x="44" y="111" text-anchor="end" class="d-t s m">2</text><polyline points="52,53.5 582,53.5" class="d-mut2"/><text x="44" y="57.5" text-anchor="end" class="d-t s m">3</text><text x="52" y="232" text-anchor="middle" class="d-t s m">0</text><text x="105" y="232" text-anchor="middle" class="d-t s m">1</text><text x="158" y="232" text-anchor="middle" class="d-t s m">2</text><text x="211" y="232" text-anchor="middle" class="d-t s m">3</text><text x="264" y="232" text-anchor="middle" class="d-t s m">4</text><text x="317" y="232" text-anchor="middle" class="d-t s m">5</text><text x="370" y="232" text-anchor="middle" class="d-t s m">6</text><text x="423" y="232" text-anchor="middle" class="d-t s m">7</text><text x="476" y="232" text-anchor="middle" class="d-t s m">8</text><text x="529" y="232" text-anchor="middle" class="d-t s m">9</text><text x="582" y="232" text-anchor="middle" class="d-t s m">10</text><polyline points="52,214 590,214" class="d-ax" marker-end="url(#ah)"/><polyline points="52,214 52,8" class="d-ax" marker-end="url(#ah)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="588" y="247" text-anchor="end" class="d-t s">k</text><polyline points="52,214 105,206.1 158,202.2 211,200.7 264,200.8 317,201.6 370,202.7 423,204.1 476,205.4 529,206.6 582,207.7" class="d-a"/><circle cx="52" cy="214" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="105" cy="206.1" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="158" cy="202.2" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="211" cy="200.7" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="264" cy="200.8" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="317" cy="201.6" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="370" cy="202.7" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="423" cy="204.1" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="476" cy="205.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="529" cy="206.6" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="582" cy="207.7" r="4" class="d-dot" style="fill:var(--link)"/><polyline points="52,107 105,54.6 158,35.4 211,35.6 264,46.3 317,62.2 370,80 423,97.8 476,114.5 529,129.6 582,142.9" class="d-r"/><circle cx="52" cy="107" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="105" cy="54.6" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="158" cy="35.4" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="211" cy="35.6" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="264" cy="46.3" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="317" cy="62.2" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="370" cy="80" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="423" cy="97.8" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="476" cy="114.5" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="529" cy="129.6" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="582" cy="142.9" r="4" class="d-dot" style="fill:var(--red)"/><polyline points="110,132 134,132" class="d-r"/><circle cx="122" cy="132" r="4" class="d-dot" style="fill:var(--red)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="141" y="136" text-anchor="start" class="d-t s r">(b) separated by a sampler</text><polyline points="110,152 134,152" class="d-a"/><circle cx="122" cy="152" r="4" class="d-dot" style="fill:var(--link)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="141" y="156" text-anchor="start" class="d-t s a">(a) directly connected</text></svg><figcaption>Sampled impulse responses for T = 0.1 s. The poles are the same, but the zeros and the responses are not: (b) is more than ten times larger.</figcaption></figure>

## Phantom (fictitious) samplers

Two operations help to reduce a diagram:

1. **A phantom sampler can be placed at the output of any block with a sampled input**, provided it does not change the signal sent to any other block. This is allowed because the output of a sampled-data system is found only at the sampling instants anyway.
2. **Phantom samplers can be placed on the inputs of a summing junction whose output is sampled.** The sampled sum equals the sum of the sampled inputs, as long as all the samplers are synchronised.

## Worked example: sampler in the forward path

<figure class="fig"><svg viewBox="0 0 620 190" role="img" aria-label="Closed loop with one sampler in the forward path; it reduces to G(z) over 1 plus GH(z)."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="26" y="75" text-anchor="middle" class="d-t b">R</text><line x1="36" y1="70" x2="70" y2="70" class="d-ax"  marker-end="url(#ah)"/><circle cx="84" cy="70" r="14" class="d-box"/><line x1="74.2" y1="60.2" x2="93.8" y2="79.8" class="d-ax" /><line x1="74.2" y1="79.8" x2="93.8" y2="60.2" class="d-ax" /><text x="72" y="54" text-anchor="middle" class="d-t s">+</text><text x="76" y="100" text-anchor="middle" class="d-t s">−</text><line x1="98" y1="70" x2="129.0" y2="70" class="d-ax" /><circle cx="129.0" cy="70" r="3.5" class="d-dot"/><line x1="129.0" y1="70" x2="148.0" y2="58" class="d-ax w" /><circle cx="149.0" cy="70" r="3.5" class="d-dot"/><line x1="149.0" y1="70" x2="180" y2="70" class="d-ax" /><text x="139.0" y="92" text-anchor="middle" class="d-t s m">S1</text><line x1="180" y1="70" x2="210" y2="70" class="d-ax"  marker-end="url(#ah)"/><rect x="210" y="48" width="90" height="44" rx="10" class="d-box b"/><text x="255.0" y="75.0" text-anchor="middle" class="d-t b">G(s)</text><line x1="300" y1="70" x2="380" y2="70" class="d-ax" /><circle cx="350" cy="70" r="3.5" class="d-dot"/><line x1="380" y1="70" x2="410" y2="70" class="d-ax"  marker-end="url(#ah)"/><text x="418" y="75" text-anchor="start" class="d-t b">C</text><line x1="350" y1="70" x2="350" y2="150" class="d-ax" /><line x1="350" y1="150" x2="300" y2="150" class="d-ax"  marker-end="url(#ah)"/><rect x="210" y="128" width="90" height="44" rx="10" class="d-box"/><text x="255.0" y="155.0" text-anchor="middle" class="d-t b">H(s)</text><line x1="210" y1="150" x2="84" y2="150" class="d-ax" /><line x1="84" y1="150" x2="84" y2="84" class="d-ax"  marker-end="url(#ah)"/><text x="490" y="60" text-anchor="middle" class="d-t s m">reduces to</text><rect x="450" y="80" width="150" height="64" rx="10" class="d-box a"/><text x="525.0" y="117.0" text-anchor="middle" class="d-t b"></text><text x="525" y="106" text-anchor="middle" class="d-t b">G(z)</text><line x1="470" y1="114" x2="580" y2="114" class="d-ax" /><text x="525" y="134" text-anchor="middle" class="d-t b">1 + GH(z)</text></svg><figcaption>Sampler only in the forward path. G(s) and H(s) are in the same continuous path round the loop, so they are multiplied before transforming: C(z)/R(z) = G(z)/[1 + GH(z)], where GH(z) = Z{G(s)H(s)}, which is not G(z)H(z).</figcaption></figure>

*Find the z-domain transfer function of the loop: R → summing junction → sampler S1 → G(s) → C, with H(s) in the feedback path.*

1. **Add phantom samplers.** Put S2 at the input R, S3 in the feedback path and S4 at the output C.
2. **Move S1 and G(s) to the right**, past the pick-off point, so that the loop has a sampled input and a sampled output. The feedback path then contains $G(s)H(s)$ between two samplers, with no sampler between $G$ and $H$.
3. **Write everything in the z-domain.** The forward path is $G(z)$ and the feedback path is $GH(z)$:

$$\begin{gathered}E(z) = R(z) - GH(z)E(z) \\ \Rightarrow E(z) = \frac{R(z)}{1 + GH(z)}, \\ C(z) = G(z)E(z)\end{gathered}$$

$$\boxed{\frac{C(z)}{R(z)} = \frac{G(z)}{1 + GH(z)}}$$

## The closed-loop transfer function of a digital control system

Once the DAC, plant and ADC are combined into $G_{ZAS}(z)$ (Chapter 5), the loop contains only sequences. The algebra is then the same as for an analog loop, with $z$ in place of $s$.

<figure class="fig"><svg viewBox="0 0 580 165" role="img" aria-label="Digital control loop with controller C(z) and plant G_ZAS(z), unity feedback."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="36" y="43" text-anchor="middle" class="d-t s">R(z)</text><polyline points="15,55 83,55" class="d-ax" marker-end="url(#ah)"/><circle cx="95" cy="55" r="12" class="d-box"/><polyline points="86.5,46.5 103.5,63.5" class="d-ax"/><polyline points="86.5,63.5 103.5,46.5" class="d-ax"/><text x="76" y="46" text-anchor="middle" class="d-t s">+</text><text x="80" y="84" text-anchor="middle" class="d-t s">−</text><polyline points="107,55 175,55" class="d-ax" marker-end="url(#ah)"/><text x="140" y="43" text-anchor="middle" class="d-t s">E(z)</text><rect x="175" y="35" width="90" height="40" rx="10" class="d-box a"/><text x="220" y="60" text-anchor="middle" class="d-t b">C(z)</text><polyline points="265,55 335,55" class="d-ax" marker-end="url(#ah)"/><text x="300" y="43" text-anchor="middle" class="d-t s">U(z)</text><rect x="335" y="35" width="110" height="40" rx="10" class="d-box b"/><text x="390" y="60" text-anchor="middle" class="d-t b">G<tspan dy="4" font-size="10">ZAS</tspan><tspan dy="-4">(</tspan>z)</text><polyline points="445,55 565,55" class="d-ax" marker-end="url(#ah)"/><text x="530" y="43" text-anchor="middle" class="d-t s">Y(z)</text><circle cx="490" cy="55" r="4" class="d-dot"/><polyline points="490,55 490,135 95,135" class="d-ax"/><polyline points="95,135 95,67" class="d-ax" marker-end="url(#ah)"/></svg><figcaption>The digital loop. The comparator and C(z) are lines of code; G<sub>ZAS</sub>(z) contains the DAC, the analog plant and the ADC.</figcaption></figure>

$$\boxed{G_{cl}(z) = \frac{Y(z)}{R(z)} = \frac{C(z)G_{ZAS}(z)}{1 + C(z)G_{ZAS}(z)}}$$

The **characteristic equation** is $1 + C(z)G_{ZAS}(z) = 0$. Its roots are the closed-loop poles. They must lie inside the unit circle for stability (Chapter 7), and are placed to meet the time-response specification (Chapter 11). In MATLAB: `Gcl = feedback(C*Gzas, 1)`. A full example is worked in Chapter 11.

## A loop with no transfer function

<figure class="fig"><svg viewBox="0 0 580 185" role="img" aria-label="Loop with an analog error and a sampler only in the feedback path and at the output."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="30" y="43" text-anchor="middle" class="d-t s">R(s)</text><polyline points="12,55 73,55" class="d-ax" marker-end="url(#ah)"/><circle cx="85" cy="55" r="12" class="d-box"/><polyline points="76.5,46.5 93.5,63.5" class="d-ax"/><polyline points="76.5,63.5 93.5,46.5" class="d-ax"/><text x="66" y="46" text-anchor="middle" class="d-t s">+</text><text x="70" y="84" text-anchor="middle" class="d-t s">−</text><polyline points="97,55 150,55" class="d-ax" marker-end="url(#ah)"/><text x="124" y="43" text-anchor="middle" class="d-t s">E(s)</text><rect x="150" y="35" width="80" height="40" rx="10" class="d-box a"/><text x="190" y="60" text-anchor="middle" class="d-t b">D(s)</text><polyline points="230,55 290,55" class="d-ax" marker-end="url(#ah)"/><text x="260" y="43" text-anchor="middle" class="d-t s">U(s)</text><rect x="290" y="35" width="80" height="40" rx="10" class="d-box a"/><text x="330" y="60" text-anchor="middle" class="d-t b">G(s)</text><polyline points="370,55 470,55" class="d-ax"/><text x="395" y="43" text-anchor="middle" class="d-t s">Y(s)</text><circle cx="470" cy="55" r="3" class="d-dot"/><circle cx="494" cy="55" r="3" class="d-dot"/><polyline points="470,55 492,43" class="d-ax"/><text x="482" y="37" text-anchor="middle" class="d-t s m">T</text><polyline points="494,55 565,55" class="d-ax" marker-end="url(#ah)"/><text x="540" y="43" text-anchor="middle" class="d-t s">Y*(s)</text><circle cx="430" cy="55" r="4" class="d-dot"/><polyline points="430,55 430,145" class="d-ax"/><polyline points="430,145 370,145" class="d-ax" marker-end="url(#ah)"/><rect x="290" y="125" width="80" height="40" rx="10" class="d-box a"/><text x="330" y="150" text-anchor="middle" class="d-t b">H(s)</text><polyline points="290,145 224,145" class="d-ax"/><text x="262" y="168" text-anchor="middle" class="d-t s">X(s)</text><circle cx="200" cy="145" r="3" class="d-dot"/><circle cx="224" cy="145" r="3" class="d-dot"/><polyline points="200,145 222,133" class="d-ax"/><text x="212" y="127" text-anchor="middle" class="d-t s m">T</text><polyline points="200,145 85,145" class="d-ax"/><text x="142" y="168" text-anchor="middle" class="d-t s">X*(s)</text><polyline points="85,145 85,67" class="d-ax" marker-end="url(#ah)"/></svg><figcaption>Only the feedback signal is sampled. D, G and H are not separated by samplers, and the reference R enters unsampled.</figcaption></figure>

Here the error is analog and only the feedback is sampled. Write the signals in the s-domain, then sample them:

$$X(s) = H(s)G(s)D(s)\left[R(s) - X^*(s)\right]$$

Sampling both sides, $X^*$ comes out as a factor but $R$ does not, because $R(s)$ reaches the blocks unsampled:

$$X^*(s) = \frac{(HGDR)^*(s)}{1 + (HGD)^*(s)}$$

In the same way $Y = GD(R - X^*)$ gives

$$\begin{aligned}Y(z) &= (GDR)(z) \\ &\quad - (GD)(z)\,\frac{(HGDR)(z)}{1 + (HGD)(z)}\end{aligned}$$

- **No ratio $Y(z)/R(z)$ exists**, because $R$ is locked inside $(GDR)(z)$ and $(HGDR)(z)$. The output can be found only for a given input.
- The **characteristic equation** $1 + (HGD)(z) = 0$ still exists, and it still decides stability and design.

## Analog disturbances

A disturbance, such as a load torque or a supply dip, enters the **analog** part of the loop, where there is no sampler.

<figure class="fig"><svg viewBox="0 0 600 235" role="img" aria-label="Digital loop with a disturbance D entering through Gd at the plant input."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="26" y="113" text-anchor="middle" class="d-t s m">R = 0</text><polyline points="8,125 48,125" class="d-ax" marker-end="url(#ah)"/><circle cx="60" cy="125" r="12" class="d-box"/><polyline points="51.5,116.5 68.5,133.5" class="d-ax"/><polyline points="51.5,133.5 68.5,116.5" class="d-ax"/><text x="42" y="146" text-anchor="middle" class="d-t s">+</text><text x="74" y="154" text-anchor="middle" class="d-t s">−</text><polyline points="72,125 90,125" class="d-ax"/><circle cx="90" cy="125" r="3" class="d-dot"/><circle cx="114" cy="125" r="3" class="d-dot"/><polyline points="90,125 112,113" class="d-ax"/><text x="102" y="107" text-anchor="middle" class="d-t s m">T</text><polyline points="114,125 140,125" class="d-ax" marker-end="url(#ah)"/><rect x="140" y="105" width="70" height="40" rx="10" class="d-box a"/><text x="175" y="130" text-anchor="middle" class="d-t b">C*(s)</text><polyline points="210,125 235,125" class="d-ax" marker-end="url(#ah)"/><rect x="235" y="105" width="66" height="40" rx="10" class="d-box b"/><text x="268" y="130" text-anchor="middle" class="d-t b">ZOH</text><polyline points="301,125 333,125" class="d-ax" marker-end="url(#ah)"/><circle cx="345" cy="125" r="12" class="d-box"/><polyline points="336.5,116.5 353.5,133.5" class="d-ax"/><polyline points="336.5,133.5 353.5,116.5" class="d-ax"/><text x="324" y="117" text-anchor="middle" class="d-t s">+</text><polyline points="357,125 385,125" class="d-ax" marker-end="url(#ah)"/><rect x="385" y="105" width="70" height="40" rx="10" class="d-box c"/><text x="420" y="130" text-anchor="middle" class="d-t b">G(s)</text><rect x="305" y="35" width="80" height="40" rx="10" class="d-box c"/><text x="345" y="60" text-anchor="middle" class="d-t b">G<tspan dy="4" font-size="10">d</tspan><tspan dy="-4">(</tspan>s)</text><polyline points="345,75 345,113" class="d-ax" marker-end="url(#ah)"/><text x="358" y="103" text-anchor="middle" class="d-t s">+</text><polyline points="230,55 305,55" class="d-ax" marker-end="url(#ah)"/><text x="262" y="45" text-anchor="middle" class="d-t s r">D(s)</text><polyline points="455,125 505,125" class="d-ax"/><text x="480" y="113" text-anchor="middle" class="d-t s">Y(s)</text><circle cx="505" cy="125" r="3" class="d-dot"/><circle cx="529" cy="125" r="3" class="d-dot"/><polyline points="505,125 527,113" class="d-ax"/><text x="517" y="107" text-anchor="middle" class="d-t s m">T</text><polyline points="529,125 592,125" class="d-ax" marker-end="url(#ah)"/><text x="572" y="113" text-anchor="middle" class="d-t s">Y*(s)</text><circle cx="550" cy="125" r="4" class="d-dot"/><polyline points="550,125 550,205 60,205" class="d-ax"/><polyline points="60,205 60,137" class="d-ax" marker-end="url(#ah)"/></svg><figcaption>A disturbance enters through G<sub>d</sub>(s) at the plant input. Between D and the output sampler there is no other sampler, so G, G<sub>d</sub> and D are transformed together.</figcaption></figure>

With $R = 0$, the plant output is $Y = GG_dD - GG_{ZOH}C^*Y^*$. Sampling it:

$$\begin{aligned}Y^*(s) &= (GG_dD)^*(s) \\ &\quad - (GG_{ZOH})^*(s)\,C^*(s)\,Y^*(s)\end{aligned}$$

$$\boxed{Y(z) = \frac{(GG_dD)(z)}{1 + G_{ZAS}(z)C(z)}}$$

- $G$, $G_d$ and $D$ have no sampler between them, so they are transformed as one product.
- The denominator is the same as for the reference response, so the closed-loop poles are the same.
- The final value theorem gives the steady-state effect.

### Example: steady-state effect of a disturbance

*$G(s) = \dfrac{K_p}{s + 1}$, $G_d(s) = \dfrac1s$, $C(z) = K_c$ and an impulse disturbance $D(s) = A$. Find the steady-state output.*

$$GG_dD = \frac{K_pA}{s(s + 1)} = K_pA\left[\frac1s - \frac{1}{s + 1}\right]$$

$$\begin{gathered}(GG_dD)(z) = K_pA\left[\frac{z}{z - 1} - \frac{z}{z - e^{-T}}\right] \\ G_{ZAS}(z) = K_p\frac{1 - e^{-T}}{z - e^{-T}}\end{gathered}$$

$$Y(z) = \frac{K_pA\left[\dfrac{z}{z - 1} - \dfrac{z}{z - e^{-T}}\right]}{1 + K_cK_p\dfrac{1 - e^{-T}}{z - e^{-T}}}$$

**Apply the final value theorem without simplifying.** Multiplying by $(z - 1)$ and setting $z = 1$ removes every term that has no $(z - 1)$ in its denominator:

$$\boxed{y(\infty) = (z - 1)Y(z)\Big|_{z=1} = \frac{K_pA}{1 + K_cK_p}}$$

The theorem needs a stable loop. The closed-loop pole is $e^{-T} - K_cK_p(1 - e^{-T})$, which is 0.144 for the numbers below.

<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Output samples caused by the disturbance, rising to 2/9 within a few samples."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><polyline points="52,151.7 582,151.7" class="d-mut2"/><text x="44" y="155.7" text-anchor="end" class="d-t s m">0.05</text><polyline points="52,119.4 582,119.4" class="d-mut2"/><text x="44" y="123.4" text-anchor="end" class="d-t s m">0.1</text><polyline points="52,87.1 582,87.1" class="d-mut2"/><text x="44" y="91.1" text-anchor="end" class="d-t s m">0.15</text><polyline points="52,54.8 582,54.8" class="d-mut2"/><text x="44" y="58.8" text-anchor="end" class="d-t s m">0.2</text><polyline points="52,22.5 582,22.5" class="d-mut2"/><text x="44" y="26.5" text-anchor="end" class="d-t s m">0.25</text><text x="52" y="202" text-anchor="middle" class="d-t s m">0</text><text x="105" y="202" text-anchor="middle" class="d-t s m">2</text><text x="158" y="202" text-anchor="middle" class="d-t s m">4</text><text x="211" y="202" text-anchor="middle" class="d-t s m">6</text><text x="264" y="202" text-anchor="middle" class="d-t s m">8</text><text x="317" y="202" text-anchor="middle" class="d-t s m">10</text><text x="370" y="202" text-anchor="middle" class="d-t s m">12</text><text x="423" y="202" text-anchor="middle" class="d-t s m">14</text><text x="476" y="202" text-anchor="middle" class="d-t s m">16</text><text x="529" y="202" text-anchor="middle" class="d-t s m">18</text><text x="582" y="202" text-anchor="middle" class="d-t s m">20</text><polyline points="52,184 590,184" class="d-ax" marker-end="url(#ah)"/><polyline points="52,184 52,8" class="d-ax" marker-end="url(#ah)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="588" y="217" text-anchor="end" class="d-t s">k</text><polyline points="52,184 78.5,61 105,43.4 131.5,40.8 158,40.5 184.5,40.4 211,40.4 237.5,40.4 264,40.4 290.5,40.4 317,40.4 343.5,40.4 370,40.4 396.5,40.4 423,40.4 449.5,40.4 476,40.4 502.5,40.4 529,40.4 555.5,40.4 582,40.4" class="d-a"/><circle cx="52" cy="184" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="78.5" cy="61" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="105" cy="43.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="131.5" cy="40.8" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="158" cy="40.5" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="184.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="211" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="237.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="264" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="290.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="317" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="343.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="370" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="396.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="423" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="449.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="476" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="502.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="529" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="555.5" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><circle cx="582" cy="40.4" r="4" class="d-dot" style="fill:var(--link)"/><polyline points="52,40.4 582,40.4" class="d-r dash"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="423" y="62.4" text-anchor="middle" class="d-t s r">y(∞) = 2/9 = 0.222</text></svg><figcaption>K<sub>p</sub> = 2, K<sub>c</sub> = 4, A = 1, T = 0.1 s. Without feedback the output would drift to K<sub>p</sub>A = 2; the loop holds it to 0.222.</figcaption></figure>

An impulse through $G_d = 1/s$ acts as a **step** at the plant input, which is why the effect does not die away. A higher controller gain $K_c$ reduces it. Proportional control cannot remove it completely; integral action can.

> **Correction to the slides.** The Lecture 2 block diagram adds $G_d(s)D(s)$ **after** $G(s)$, at the plant output. The equations on the same slide, and the example, use $(GG_dD)(z)$, which needs the disturbance to enter **before** $G(s)$, as drawn here. For a disturbance added at the output, the numerator would be $(G_dD)(z)$.

## Purely digital diagrams

When every block is already a z-transfer function (as in a controller written in software), the ordinary rules apply:

- **Cascade:** $G(z) = G_1(z)G_2(z)$.
- **Parallel:** $G(z) = G_1(z) \pm G_2(z)$, taking the signs at the summing junction into account.
- **Feedback:** $T(z) = \dfrac{G(z)}{1 \pm G(z)H(z)}$, with $+$ for negative feedback and $-$ for positive feedback.

Sampling does not change the rules themselves. It adds discrete-time effects, delays $z^{-1}$ and the sampler-placement rule above, and ignoring them gives wrong results.

**Example 1.** $G_1(z) = \dfrac{z}{z - 0.2}$ and $G_2(z) = \dfrac{1}{z - 0.5}$ in cascade, with negative feedback $H(z) = 0.4$.

$$\begin{aligned}\frac{Y(z)}{R(z)} &= \frac{G_1G_2}{1 + G_1G_2H} \\ &= \frac{\dfrac{z}{(z - 0.2)(z - 0.5)}}{1 + \dfrac{0.4z}{(z - 0.2)(z - 0.5)}} \\ &= \frac{z}{(z - 0.2)(z - 0.5) + 0.4z} \\ &= \frac{z}{z^2 - 0.3z + 0.1}\end{aligned}$$

The poles are $0.15 \pm j0.278$, with $|z| = 0.316$: stable.

**Example 2.** Unity feedback with $G(z) = \dfrac{z}{z - 0.8}$.

$$\begin{aligned}\frac{C(z)}{R(z)} &= \frac{G}{1 + G} \\ &= \frac{z}{z - 0.8 + z} \\ &= \frac{z}{2z - 0.8} \\ &= \frac{0.5z}{z - 0.4}\end{aligned}$$

Feedback has moved the pole from 0.8 to 0.4, so the response is faster.

## Why reduce the diagram?

Reduction:

- gives the **overall transfer function** of a complex system;
- simplifies the system, and the computation;
- is essential for controller design and stability analysis. In an industrial controller with sensors, controllers, delays and actuators, reducing everything to one $T(z)$ means the stability check is a single question: are all the poles of $T(z)$ inside the unit circle?

**How the three tools work together:**

1. The **z-transform** represents the sampled signals, controller and plant in the z-domain.
2. **Block-diagram reduction** combines them into one closed-loop transfer function.
3. **Stability analysis** checks that its poles are inside the unit circle.
