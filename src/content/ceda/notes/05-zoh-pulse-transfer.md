# Sampler, zero-order hold and pulse transfer functions

*Lectures 2 and 3, updated with the 2026/27 Lecture 2 · EEU 08101 Control Engineering Digital Analysis*

## From continuous to digital and back

- **Transition:** a continuous signal $c(t)$ is sampled to become a sequence $c(kT)$.
- **The sampler** is modelled as multiplication by an **impulse train**. The sampled signal $c^*(t) = \sum_k c(kT)\delta(t - kT)$ has the transform $C(z)$.
- **Reconstruction:** a **zero-order hold (ZOH)** keeps each value constant until the next sample, turning the pulses into a **staircase**.

In digital control we care about what happens *between* the samples as well as at them. That is why the ZOH matters: the plant is continuous and keeps responding between samples.

**The ideal ADC is a sampler with period $T$.** The model assumes that:

- the output equals the input (quantisation is negligible);
- the conversion is instantaneous;
- the sampling is perfectly uniform, with a fixed period $T$.

A real ADC has a quantisation step (12 bits over 0–10 V gives $q = 10/2^{12} = 2.44$ mV), a finite conversion time and a little timing jitter. The ideal sampler is still accurate enough for most engineering work.

**The ideal DAC is a zero-order hold.** It assumes that the output equals the input number, appears instantaneously and stays constant for the whole period.

## The zero-order hold

A **ZOH** converts a discrete-time signal into a continuous-time one by **holding each sample constant for one sampling interval**, until the next sample is available. It is how a DAC behaves, and its purpose is to interface the digital controller with the continuous plant.

<figure class="fig"><svg viewBox="0 0 610 225" role="img" aria-label="Zero-order hold output: each sample is held constant for one sampling period, giving a staircase."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="50" y1="170" x2="600" y2="170" class="d-ax"  marker-end="url(#ah)"/><line x1="50" y1="170" x2="50" y2="20" class="d-ax"  marker-end="url(#ah)"/><text x="600" y="188" text-anchor="end" class="d-t s">t</text><text x="58" y="26" text-anchor="start" class="d-t b">x</text><line x1="50" y1="150.0" x2="102" y2="150.0" class="d-a w" /><line x1="102" y1="150.0" x2="102" y2="115.0" class="d-a w" /><circle cx="50" cy="150.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="50" y1="170" x2="50" y2="150.0" class="d-mut" /><line x1="102" y1="115.0" x2="154" y2="115.0" class="d-a w" /><line x1="154" y1="115.0" x2="154" y2="80.0" class="d-a w" /><circle cx="102" cy="115.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="102" y1="170" x2="102" y2="115.0" class="d-mut" /><text x="102" y="190" text-anchor="middle" class="d-t s m">T</text><line x1="154" y1="80.0" x2="206" y2="80.0" class="d-a w" /><line x1="206" y1="80.0" x2="206" y2="59.999999999999986" class="d-a w" /><circle cx="154" cy="80.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="154" y1="170" x2="154" y2="80.0" class="d-mut" /><text x="154" y="190" text-anchor="middle" class="d-t s m">2T</text><line x1="206" y1="59.999999999999986" x2="258" y2="59.999999999999986" class="d-a w" /><line x1="258" y1="59.999999999999986" x2="258" y2="35.0" class="d-a w" /><circle cx="206" cy="60.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="206" y1="170" x2="206" y2="59.999999999999986" class="d-mut" /><text x="206" y="190" text-anchor="middle" class="d-t s m">3T</text><line x1="258" y1="35.0" x2="310" y2="35.0" class="d-a w" /><line x1="310" y1="35.0" x2="310" y2="40.0" class="d-a w" /><circle cx="258" cy="35.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="258" y1="170" x2="258" y2="35.0" class="d-mut" /><text x="258" y="190" text-anchor="middle" class="d-t s m">4T</text><line x1="310" y1="40.0" x2="362" y2="40.0" class="d-a w" /><line x1="362" y1="40.0" x2="362" y2="65.0" class="d-a w" /><circle cx="310" cy="40.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="310" y1="170" x2="310" y2="40.0" class="d-mut" /><text x="310" y="190" text-anchor="middle" class="d-t s m">5T</text><line x1="362" y1="65.0" x2="414" y2="65.0" class="d-a w" /><line x1="414" y1="65.0" x2="414" y2="90.0" class="d-a w" /><circle cx="362" cy="65.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="362" y1="170" x2="362" y2="65.0" class="d-mut" /><text x="362" y="190" text-anchor="middle" class="d-t s m">6T</text><line x1="414" y1="90.0" x2="466" y2="90.0" class="d-a w" /><line x1="466" y1="90.0" x2="466" y2="100.0" class="d-a w" /><circle cx="414" cy="90.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="414" y1="170" x2="414" y2="90.0" class="d-mut" /><text x="414" y="190" text-anchor="middle" class="d-t s m">7T</text><line x1="466" y1="100.0" x2="518" y2="100.0" class="d-a w" /><line x1="518" y1="100.0" x2="518" y2="95.0" class="d-a w" /><circle cx="466" cy="100.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="466" y1="170" x2="466" y2="100.0" class="d-mut" /><text x="466" y="190" text-anchor="middle" class="d-t s m">8T</text><line x1="518" y1="95.0" x2="570" y2="95.0" class="d-a w" /><circle cx="518" cy="95.0" r="4.5" class="d-fill" style="fill:var(--red)"/><line x1="518" y1="170" x2="518" y2="95.0" class="d-mut" /><text x="518" y="190" text-anchor="middle" class="d-t s m">9T</text><text x="570" y="214" text-anchor="end" class="d-t s m">samples x(kT) (red), ZOH output (staircase)</text></svg><figcaption>Zero-order hold. Each sample x(kT) is held constant until the next one arrives, so the plant sees a staircase. On average the staircase lags the samples by about half a period, T/2.</figcaption></figure>

**Mathematically**, the output is a sum of rectangular pulses of width $T$ and height $x(k)$:

$$\begin{aligned}x_h(t) = \sum_{k=0}^{\infty}x(k)\big[&u(t - kT) \\ &- u(t - (k + 1)T)\big]\end{aligned}$$

where $u(t)$ is the unit step. Each bracket is a pulse that switches on at $kT$ and off at $(k + 1)T$, so the sum is a staircase, constant on each interval $[kT, (k + 1)T)$.

**Its transfer function.** The response of a ZOH to a unit impulse is a single pulse of height 1 and width $T$, $u(t) - u(t - T)$, so

$$G_{h0}(s) = \frac{1 - e^{-sT}}{s}$$

- The $\dfrac1s$ term represents **integration**: holding a constant value is the integral of the impulse.
- The $(1 - e^{-sT})$ term subtracts the same step one period later. It becomes $(1 - z^{-1})$ in the z-domain.

**Why the ZOH matters:**

- actuators cannot change instantly;
- it models what real systems actually see;
- it is used in practically every digital control system.

**Effects of the ZOH:**

- **It acts as a low-pass filter.** High-frequency components are attenuated, which also smooths the staircase.
- **It adds a delay of about $T/2$.** On average the staircase lags the samples by half a period. This phase lag reduces the phase margin and slows the response, so it can push a loop towards instability.
- **The sampling time sets the accuracy.** A small $T$ updates the DAC often, so the staircase follows the true signal closely. A large $T$ holds each value too long, which gives a coarse staircase, more delay, the loss of high-frequency information and worse control performance.

### Frequency response of the ZOH

Put $s = j\omega$ in $G_{h0}(s)$ and take out $e^{-j\omega T/2}$:

$$\begin{aligned}G_{h0}(j\omega) &= \frac{1 - e^{-j\omega T}}{j\omega} \\ &= Te^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}\end{aligned}$$

- **Magnitude:** $T\left|\dfrac{\sin(\omega T/2)}{\omega T/2}\right|$. The peak is $T$ at $\omega = 0$, with zeros at every multiple of $\omega_s = 2\pi/T$.
- **Phase:** $-\omega T/2$ for $\omega < \omega_s$, the phase of a pure delay of $T/2$. This is where the "delay of about $T/2$" comes from.

<figure class="fig"><svg viewBox="0 0 600 240" role="img" aria-label="Magnitude of the zero-order hold for T = 1 s: 1 at zero frequency, falling to zero at multiples of the sampling frequency."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><polyline points="52,169.2 582,169.2" class="d-mut2"/><text x="44" y="173.2" text-anchor="end" class="d-t s m">0.2</text><polyline points="52,134.4 582,134.4" class="d-mut2"/><text x="44" y="138.4" text-anchor="end" class="d-t s m">0.4</text><polyline points="52,99.6 582,99.6" class="d-mut2"/><text x="44" y="103.6" text-anchor="end" class="d-t s m">0.6</text><polyline points="52,64.7 582,64.7" class="d-mut2"/><text x="44" y="68.7" text-anchor="end" class="d-t s m">0.8</text><polyline points="52,29.9 582,29.9" class="d-mut2"/><text x="44" y="33.9" text-anchor="end" class="d-t s m">1</text><text x="52" y="222" text-anchor="middle" class="d-t s m">0</text><text x="140.3" y="222" text-anchor="middle" class="d-t s m">5</text><text x="228.7" y="222" text-anchor="middle" class="d-t s m">10</text><text x="317" y="222" text-anchor="middle" class="d-t s m">15</text><text x="405.3" y="222" text-anchor="middle" class="d-t s m">20</text><text x="493.7" y="222" text-anchor="middle" class="d-t s m">25</text><text x="582" y="222" text-anchor="middle" class="d-t s m">30</text><polyline points="52,204 590,204" class="d-ax" marker-end="url(#ah)"/><polyline points="52,204 52,8" class="d-ax" marker-end="url(#ah)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="588" y="237" text-anchor="end" class="d-t s">ω (rad/s)</text><polyline points="52,29.9 54.2,30 56.4,30.4 58.7,31 60.9,31.7 63.1,32.8 65.3,34 67.5,35.5 69.7,37.1 72,39 74.2,41.1 76.4,43.4 78.6,45.9 80.8,48.6 83,51.5 85.3,54.5 87.5,57.7 89.7,61.1 91.9,64.7 94.1,68.3 96.4,72.2 98.6,76.1 100.8,80.2 103,84.4 105.2,88.7 107.4,93.1 109.7,97.5 111.9,102.1 114.1,106.7 116.3,111.3 118.5,116 120.7,120.7 123,125.5 125.2,130.3 127.4,135 129.6,139.8 131.8,144.5 134.1,149.2 136.3,153.9 138.5,158.5 140.7,163.1 142.9,167.6 145.1,172 147.4,176.4 149.6,180.6 151.8,184.8 154,188.8 156.2,192.8 158.4,196.6 160.7,200.3 162.9,203.8 165.1,200.8 167.3,197.5 169.5,194.4 171.7,191.4 174,188.6 176.2,185.9 178.4,183.5 180.6,181.1 182.8,179 185.1,177 187.3,175.2 189.5,173.5 191.7,172 193.9,170.7 196.1,169.6 198.4,168.6 200.6,167.8 202.8,167.2 205,166.7 207.2,166.4 209.4,166.2 211.7,166.2 213.9,166.3 216.1,166.6 218.3,167 220.5,167.6 222.8,168.2 225,169 227.2,169.9 229.4,171 231.6,172.1 233.8,173.3 236.1,174.6 238.3,176 240.5,177.5 242.7,179 244.9,180.6 247.1,182.3 249.4,184 251.6,185.7 253.8,187.5 256,189.3 258.2,191.1 260.5,193 262.7,194.8 264.9,196.6 267.1,198.5 269.3,200.3 271.5,202 273.8,203.8 276,202.5 278.2,200.8 280.4,199.1 282.6,197.6 284.8,196 287.1,194.5 289.3,193.1 291.5,191.8 293.7,190.5 295.9,189.3 298.2,188.2 300.4,187.2 302.6,186.2 304.8,185.4 307,184.6 309.2,183.9 311.5,183.3 313.7,182.8 315.9,182.4 318.1,182.1 320.3,181.8 322.5,181.7 324.8,181.7 327,181.7 329.2,181.8 331.4,182 333.6,182.3 335.8,182.7 338.1,183.1 340.3,183.6 342.5,184.2 344.7,184.9 346.9,185.6 349.2,186.4 351.4,187.3 353.6,188.2 355.8,189.1 358,190.1 360.2,191.1 362.5,192.2 364.7,193.3 366.9,194.4 369.1,195.6 371.3,196.7 373.5,197.9 375.8,199.1 378,200.3 380.2,201.5 382.4,202.6 384.6,203.8 386.9,203 389.1,201.9 391.3,200.8 393.5,199.7 395.7,198.7 397.9,197.6 400.2,196.7 402.4,195.7 404.6,194.8 406.8,194 409,193.2 411.2,192.4 413.5,191.7 415.7,191.1 417.9,190.5 420.1,190 422.3,189.5 424.6,189.1 426.8,188.8 429,188.5 431.2,188.3 433.4,188.2 435.6,188.1 437.9,188.1 440.1,188.2 442.3,188.3 444.5,188.4 446.7,188.7 448.9,188.9 451.2,189.3 453.4,189.7 455.6,190.1 457.8,190.6 460,191.2 462.3,191.8 464.5,192.4 466.7,193.1 468.9,193.8 471.1,194.5 473.3,195.3 475.6,196.1 477.8,196.9 480,197.7 482.2,198.6 484.4,199.4 486.6,200.3 488.9,201.2 491.1,202.1 493.3,202.9 495.5,203.8 497.7,203.3 499.9,202.5 502.2,201.6 504.4,200.8 506.6,200 508.8,199.2 511,198.5 513.3,197.7 515.5,197.1 517.7,196.4 519.9,195.8 522.1,195.2 524.3,194.6 526.6,194.1 528.8,193.7 531,193.3 533.2,192.9 535.4,192.6 537.6,192.3 539.9,192.1 542.1,191.9 544.3,191.8 546.5,191.7 548.7,191.7 551,191.7 553.2,191.7 555.4,191.9 557.6,192 559.8,192.2 562,192.5 564.3,192.8 566.5,193.1 568.7,193.5 570.9,193.9 573.1,194.3 575.3,194.8 577.6,195.3 579.8,195.9 582,196.5" class="d-a"/><polyline points="163,204 163,21.2" class="d-r dash"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="171" y="35.1" text-anchor="start" class="d-t s r">ω<tspan dy="4" font-size="10">s</tspan><tspan dy="-4"> </tspan>= 2π/T</text></svg><figcaption>|G<sub>ZOH</sub>(jω)| for T = 1 s. The peak is T at ω = 0, and the zeros fall at every multiple of the sampling frequency ω<sub>s</sub> = 2π/T.</figcaption></figure>

A **first-order hold** joins the samples with straight lines and a second-order hold with parabolas. The ZOH is the standard DAC model.

## The pulse transfer function

The **pulse transfer function** relates the sampled output to the sampled input: $G(z) = C(z)/R(z)$. For a plant $G(s)$ driven through a ZOH:

$$\boxed{\begin{aligned}G(z) &= \mathcal{Z}\left\{\frac{1 - e^{-sT}}{s}G(s)\right\} \\ &= (1 - z^{-1})\,\mathcal{Z}\left\{\frac{G(s)}{s}\right\}\end{aligned}}$$

**Procedure:**

1. Start with $G(s)$.
2. Divide by $s$.
3. Take the z-transform of $G(s)/s$ (partial fractions, then the table).
4. Multiply by $(1 - z^{-1}) = \dfrac{z - 1}{z}$.

*Meaning of $(1 - z^{-1})$:* $G(s)/s$ is the plant's **step** response. The ZOH pulse is a step minus a step delayed by $T$, so the factor converts the step response into the response to one held sample.

**Where the formula comes from.** Fadali and Visioli, and the 2026/27 lectures, call this function $G_{ZAS}(z)$: **Z**OH, **A**nalog subsystem, **S**ampler. The hold and the plant together are

$$G_{ZA}(s) = (1 - e^{-sT})\frac{G(s)}{s}$$

so the response to one held number is $g_{ZA}(t) = g_s(t) - g_s(t - T)$, where $g_s(t)$ is the step response of $G(s)$. Sampling it and taking the z-transform gives $G_{ZAS}(z) = (1 - z^{-1})\mathcal{Z}\{G(s)/s\}$.

<figure class="fig"><svg viewBox="0 0 600 280" role="img" aria-label="Step response of the plant, the negative step response delayed by T, and their sum, the pulse response."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><polyline points="52,206.6 582,206.6" class="d-mut2"/><text x="44" y="210.6" text-anchor="end" class="d-t s m">−1</text><polyline points="52,169.2 582,169.2" class="d-mut2"/><text x="44" y="173.2" text-anchor="end" class="d-t s m">−0.5</text><polyline points="52,94.5 582,94.5" class="d-mut2"/><text x="44" y="98.5" text-anchor="end" class="d-t s m">0.5</text><polyline points="52,57.1 582,57.1" class="d-mut2"/><text x="44" y="61.1" text-anchor="end" class="d-t s m">1</text><text x="52" y="262" text-anchor="middle" class="d-t s m">0</text><text x="158" y="262" text-anchor="middle" class="d-t s m">2</text><text x="264" y="262" text-anchor="middle" class="d-t s m">4</text><text x="370" y="262" text-anchor="middle" class="d-t s m">6</text><text x="476" y="262" text-anchor="middle" class="d-t s m">8</text><text x="582" y="262" text-anchor="middle" class="d-t s m">10</text><polyline points="52,131.9 590,131.9" class="d-ax" marker-end="url(#ah)"/><polyline points="52,244 52,8" class="d-ax" marker-end="url(#ah)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="588" y="277" text-anchor="end" class="d-t s">t (s)</text><polyline points="52,131.9 55.8,131.7 59.6,131.1 63.4,130.2 67.3,129 71.1,127.4 74.9,125.6 78.7,123.5 82.5,121.1 86.3,118.5 90.1,115.7 93.9,112.8 97.8,109.6 101.6,106.4 105.4,103 109.2,99.6 113,96 116.8,92.5 120.6,88.9 124.4,85.2 128.3,81.6 132.1,78.1 135.9,74.5 139.7,71.1 143.5,67.7 147.3,64.4 151.1,61.2 154.9,58.1 158.8,55.1 162.6,52.3 166.4,49.6 170.2,47.1 174,44.7 177.8,42.5 181.6,40.5 185.5,38.6 189.3,36.9 193.1,35.4 196.9,34 200.7,32.9 204.5,31.9 208.3,31 212.1,30.4 216,29.9 219.8,29.5 223.6,29.3 227.4,29.3 231.2,29.4 235,29.6 238.8,30 242.6,30.5 246.5,31.1 250.3,31.8 254.1,32.6 257.9,33.5 261.7,34.5 265.5,35.5 269.3,36.7 273.2,37.8 277,39 280.8,40.3 284.6,41.6 288.4,42.9 292.2,44.3 296,45.6 299.8,46.9 303.7,48.3 307.5,49.6 311.3,50.9 315.1,52.2 318.9,53.5 322.7,54.7 326.5,55.9 330.3,57 334.2,58.1 338,59.1 341.8,60.1 345.6,61 349.4,61.9 353.2,62.7 357,63.5 360.8,64.2 364.7,64.8 368.5,65.3 372.3,65.8 376.1,66.2 379.9,66.6 383.7,66.9 387.5,67.1 391.4,67.3 395.2,67.4 399,67.5 402.8,67.5 406.6,67.4 410.4,67.3 414.2,67.2 418,67 421.9,66.8 425.7,66.5 429.5,66.2 433.3,65.8 437.1,65.5 440.9,65.1 444.7,64.6 448.5,64.2 452.4,63.7 456.2,63.3 460,62.8 463.8,62.3 467.6,61.8 471.4,61.3 475.2,60.8 479.1,60.3 482.9,59.8 486.7,59.3 490.5,58.8 494.3,58.4 498.1,57.9 501.9,57.5 505.7,57.1 509.6,56.7 513.4,56.3 517.2,55.9 521,55.6 524.8,55.3 528.6,55 532.4,54.7 536.2,54.4 540.1,54.2 543.9,54 547.7,53.8 551.5,53.7 555.3,53.6 559.1,53.5 562.9,53.4 566.7,53.3 570.6,53.3 574.4,53.3 578.2,53.3 582,53.3" class="d-a"/><polyline points="52,131.9 55.8,131.9 59.6,131.9 63.4,131.9 67.3,131.9 71.1,131.9 74.9,131.9 78.7,131.9 82.5,131.9 86.3,131.9 90.1,131.9 93.9,131.9 97.8,131.9 101.6,131.9 105.4,131.9 109.2,132.1 113,132.7 116.8,133.6 120.6,134.9 124.4,136.5 128.3,138.4 132.1,140.5 135.9,142.9 139.7,145.5 143.5,148.3 147.3,151.3 151.1,154.4 154.9,157.7 158.8,161.1 162.6,164.5 166.4,168.1 170.2,171.6 174,175.2 177.8,178.9 181.6,182.5 185.5,186 189.3,189.5 193.1,193 196.9,196.4 200.7,199.7 204.5,202.9 208.3,205.9 212.1,208.9 216,211.7 219.8,214.4 223.6,216.9 227.4,219.2 231.2,221.4 235,223.4 238.8,225.3 242.6,227 246.5,228.5 250.3,229.8 254.1,231 257.9,232 261.7,232.8 265.5,233.4 269.3,233.9 273.2,234.2 277,234.4 280.8,234.4 284.6,234.3 288.4,234.1 292.2,233.7 296,233.2 299.8,232.6 303.7,231.9 307.5,231 311.3,230.1 315.1,229.2 318.9,228.1 322.7,227 326.5,225.8 330.3,224.6 334.2,223.3 338,222 341.8,220.7 345.6,219.3 349.4,218 353.2,216.7 357,215.3 360.8,214 364.7,212.7 368.5,211.4 372.3,210.2 376.1,208.9 379.9,207.8 383.7,206.6 387.5,205.5 391.4,204.5 395.2,203.5 399,202.6 402.8,201.7 406.6,200.9 410.4,200.2 414.2,199.5 418,198.9 421.9,198.4 425.7,197.9 429.5,197.5 433.3,197.1 437.1,196.8 440.9,196.6 444.7,196.4 448.5,196.3 452.4,196.3 456.2,196.3 460,196.3 463.8,196.4 467.6,196.6 471.4,196.8 475.2,197 479.1,197.3 482.9,197.6 486.7,197.9 490.5,198.3 494.3,198.7 498.1,199.1 501.9,199.6 505.7,200 509.6,200.5 513.4,201 517.2,201.5 521,202 524.8,202.5 528.6,203 532.4,203.5 536.2,204 540.1,204.5 543.9,204.9 547.7,205.4 551.5,205.9 555.3,206.3 559.1,206.7 562.9,207.1 566.7,207.5 570.6,207.9 574.4,208.2 578.2,208.5 582,208.8" class="d-mut"/><polyline points="52,131.9 55.8,131.7 59.6,131.1 63.4,130.2 67.3,129 71.1,127.4 74.9,125.6 78.7,123.5 82.5,121.1 86.3,118.5 90.1,115.7 93.9,112.8 97.8,109.6 101.6,106.4 105.4,103 109.2,99.8 113,96.9 116.8,94.2 120.6,91.9 124.4,89.9 128.3,88.1 132.1,86.7 135.9,85.6 139.7,84.7 143.5,84.1 147.3,83.8 151.1,83.7 154.9,83.9 158.8,84.3 162.6,85 166.4,85.8 170.2,86.9 174,88.1 177.8,89.5 181.6,91.1 185.5,92.8 189.3,94.6 193.1,96.5 196.9,98.6 200.7,100.7 204.5,102.9 208.3,105.1 212.1,107.4 216,109.7 219.8,112 223.6,114.3 227.4,116.6 231.2,118.9 235,121.2 238.8,123.4 242.6,125.6 246.5,127.7 250.3,129.8 254.1,131.7 257.9,133.6 261.7,135.4 265.5,137.1 269.3,138.7 273.2,140.2 277,141.6 280.8,142.9 284.6,144.1 288.4,145.1 292.2,146.1 296,146.9 299.8,147.7 303.7,148.3 307.5,148.8 311.3,149.2 315.1,149.5 318.9,149.7 322.7,149.8 326.5,149.8 330.3,149.7 334.2,149.5 338,149.3 341.8,148.9 345.6,148.5 349.4,148.1 353.2,147.5 357,146.9 360.8,146.3 364.7,145.6 368.5,144.9 372.3,144.1 376.1,143.3 379.9,142.5 383.7,141.6 387.5,140.8 391.4,139.9 395.2,139.1 399,138.2 402.8,137.3 406.6,136.5 410.4,135.7 414.2,134.8 418,134 421.9,133.2 425.7,132.5 429.5,131.8 433.3,131.1 437.1,130.4 440.9,129.8 444.7,129.2 448.5,128.6 452.4,128.1 456.2,127.7 460,127.2 463.8,126.8 467.6,126.5 471.4,126.2 475.2,125.9 479.1,125.7 482.9,125.5 486.7,125.4 490.5,125.3 494.3,125.2 498.1,125.2 501.9,125.2 505.7,125.2 509.6,125.3 513.4,125.4 517.2,125.5 521,125.7 524.8,125.9 528.6,126.1 532.4,126.3 536.2,126.6 540.1,126.8 543.9,127.1 547.7,127.4 551.5,127.7 555.3,128 559.1,128.3 562.9,128.6 566.7,128.9 570.6,129.3 574.4,129.6 578.2,129.9 582,130.2" class="d-r"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="327.6" y="42.2" text-anchor="start" class="d-t s a">g<tspan dy="4" font-size="10">s</tspan><tspan dy="-4">(</tspan>t): step response</text><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="370" y="225.3" text-anchor="start" class="d-t s m">−g<tspan dy="4" font-size="10">s</tspan><tspan dy="-4">(</tspan>t − T)</text><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="258.7" y="111.7" text-anchor="start" class="d-t s r">g<tspan dy="4" font-size="10">ZA</tspan><tspan dy="-4">(</tspan>t): response to one held pulse</text></svg><figcaption>G(s) = 1/(s² + 0.6s + 1) with T = 1 s. One held number is a pulse: a step up at 0 and a step down at T. The plant answers with its step response minus the same response one period later.</figcaption></figure>

**What happens to the poles and zeros:**

- Every analog pole maps to $p_z = e^{p_sT}$.
- The pole at $z = 1$ brought in by $1/s$ cancels with the factor $(z - 1)$.
- The **zeros do not map simply**. The hold changes them and can create new ones.
- If $G(s)$ has an integrator, $G(s)/s$ has a **repeated** root at $s = 0$, which needs a $1/s^2$ term.

### Example 1: first-order lag with a ZOH

For $G(s) = \dfrac{1}{s + a}$: $\dfrac{1}{s(s + a)} = \dfrac{1}{a}\left[\dfrac1s - \dfrac{1}{s + a}\right]$, so

$$\begin{aligned}G(z) &= \frac{z - 1}{z}\cdot\frac1a\left[\frac{z}{z - 1} - \frac{z}{z - e^{-aT}}\right] \\ &= \frac1a\left[1 - \frac{z - 1}{z - e^{-aT}}\right] \\ &= \frac{1}{a}\cdot\frac{1 - e^{-aT}}{z - e^{-aT}}\end{aligned}$$

This is the discrete equivalent of a first-order lag, with its pole at $e^{-aT}$. Its DC gain is $G(1) = 1/a$, the same as $G(0)$ for the continuous plant, as it must be.

Without a hold (impulse sampling only), the transform of $1/(s + a)$ is just $\dfrac{z}{z - e^{-aT}}$. That is a different function, which shows the hold changes the model.

### Example 2: $G(s) = \dfrac{1}{s + 2}$, $T = 0.5$ s

1. $G(z) = \dfrac{z - 1}{z}\mathcal{Z}\left\{\dfrac{1}{s(s + 2)}\right\}$.
2. Partial fractions: $\dfrac{1}{s(s + 2)} = \dfrac{0.5}{s} - \dfrac{0.5}{s + 2}$.
3. Transform: $\dfrac{0.5z}{z - 1} - \dfrac{0.5z}{z - e^{-2(0.5)}} = \dfrac{0.5z}{z - 1} - \dfrac{0.5z}{z - 0.368}$.
4. Combine:

$$\begin{aligned}G(z) &= 0.5\left[1 - \frac{z - 1}{z - 0.368}\right] \\ &= \frac{0.5 \times 0.632}{z - 0.368} \\ &= \frac{0.316}{z - 0.368}\end{aligned}$$

### Example 3: the same plant, $T = 0.2$ s

Now $e^{-2T} = e^{-0.4} = 0.670$:

$$\begin{aligned}G(z) &= 0.5\left[1 - \frac{z - 1}{z - 0.670}\right] \\ &= \frac{0.5(1 - 0.670)}{z - 0.670} \\ &= \frac{0.165}{z - 0.670}\end{aligned}$$

A shorter sampling period moves the pole closer to $z = 1$ (the s-plane pole at −2 maps to $e^{-2T}$), and the gain per sample falls.

### Example 4: $G(s) = \dfrac{1}{s(s + 1)}$, $T = 0.1$ s (used in Chapter 8)

$\dfrac{1}{s^2(s + 1)} = \dfrac{1}{s^2} - \dfrac1s + \dfrac{1}{s + 1}$. Transforming and multiplying by $\dfrac{z - 1}{z}$ gives

$$\small \begin{aligned}G(z) &= \frac{(T - 1 + e^{-T})z + (1 - e^{-T} - Te^{-T})}{(z - 1)(z - e^{-T})} \\ &= \frac{0.004837z + 0.004679}{z^2 - 1.9048z + 0.9048}\end{aligned}$$

### Example 5: cruise control and a series R–L circuit

**(a) Cruise control.** A car of mass $M$ with drag $b$ obeys $M\dot v + bv = u$, so

$$\begin{gathered}G(s) = \frac{1}{Ms + b} = \frac{K}{\tau s + 1} \\ K = \frac1b, \quad \tau = \frac Mb\end{gathered}$$

$$\frac{G(s)}{s} = K\left[\frac1s - \frac{1}{s + 1/\tau}\right]$$

$$\boxed{G_{ZAS}(z) = \frac{K(1 - e^{-T/\tau})}{z - e^{-T/\tau}}}$$

The DC gain is preserved: $G_{ZAS}(1) = K$. This is Example 1 written with a time constant.

**(b) Series R–L circuit.** Take $R = 10\ \Omega$, $L = 0.5$ H and $T = 10$ ms, so $\tau = L/R = 50$ ms.

<figure class="fig"><svg viewBox="0 0 560 200" role="img" aria-label="Series R-L circuit: source Vin, resistor R in series, output voltage taken across the inductor L."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><circle cx="130" cy="102" r="20" class="d-box"/><text x="130" y="99" text-anchor="middle" class="d-t s">+</text><text x="130" y="115" text-anchor="middle" class="d-t s">−</text><text x="98" y="107" text-anchor="end" class="d-t b">V<tspan dy="4" font-size="10">in</tspan></text><polyline points="130,82 130,35 200,35" class="d-ax"/><rect x="200" y="24" width="60" height="22" rx="4" class="d-el"/><text x="230" y="64" text-anchor="middle" class="d-t b">R</text><polyline points="260,35 360,35 360,70" class="d-ax"/><path d="M360 70 a8.0 8.0 0 0 1 0 16 a8.0 8.0 0 0 1 0 16 a8.0 8.0 0 0 1 0 16 a8.0 8.0 0 0 1 0 16" class="d-ax"/><text x="382" y="107" text-anchor="start" class="d-t b">L</text><polyline points="360,134 360,170 130,170 130,122" class="d-ax"/><polyline points="360,35 440,35" class="d-ax"/><polyline points="360,170 440,170" class="d-ax"/><circle cx="444" cy="35" r="4" class="d-el"/><circle cx="444" cy="170" r="4" class="d-el"/><text x="444" y="62" text-anchor="middle" class="d-t s">+</text><text x="444" y="107" text-anchor="middle" class="d-t b">V<tspan dy="4" font-size="10">o</tspan></text><text x="444" y="155" text-anchor="middle" class="d-t s">−</text></svg><figcaption>Series R–L circuit with the output V<sub>o</sub> taken across the inductor.</figcaption></figure>

$$\frac{I(s)}{V_{in}(s)} = \frac{1/R}{\tau s + 1}, \qquad \frac{V_o(s)}{V_{in}(s)} = \frac{\tau s}{\tau s + 1}$$

The current is a first-order lag with $K = 1/R$. For the inductor voltage the $s$ in the numerator cancels the $1/s$:

$$\begin{aligned}\frac{V_o}{V_{in}}:\; G_{ZAS}(z) &= \frac{z - 1}{z}\,\mathcal{Z}\left\{\frac{1}{s + 1/\tau}\right\} \\ &= \frac{z - 1}{z - e^{-T/\tau}}\end{aligned}$$

With $e^{-T/\tau} = e^{-0.2} = 0.8187$:

$$\begin{gathered}\frac{I}{V_{in}}:\; \frac{0.01813}{z - 0.8187}\ \text{A/V} \\ \frac{V_o}{V_{in}}:\; \frac{z - 1}{z - 0.8187}\end{gathered}$$

The analog zero at $s = 0$ gives a zero at $z = 1$: in the steady state a constant input leaves no voltage across the inductor.

### Example 6: DC motor with position output

$$\begin{aligned}\frac{\Theta(s)}{U(s)} &= \frac{K_t}{s\,[(Js + b)(Ls + R) + K_tK_e]} \\ &= \frac{K}{s(s + p_1)(s + p_2)}\end{aligned}$$

The integrator makes $s = 0$ a double root of $G(s)/s$:

$$\small \frac{G(s)}{s} = K\left[\frac{A_{11}}{s^2} + \frac{A_{12}}{s} + \frac{A_2}{s + p_1} + \frac{A_3}{s + p_2}\right]$$

$$\begin{gathered}A_{11} = \frac{1}{p_1p_2}, \qquad A_{12} = -\frac{p_1 + p_2}{p_1^2p_2^2} \\ A_2 = \frac{1}{p_1^2(p_2 - p_1)}, \quad A_3 = -\frac{1}{p_2^2(p_2 - p_1)}\end{gathered}$$

$A_{12}$ comes from the derivative formula for a repeated root. A useful check is $A_{12} + A_2 + A_3 = 0$. Transforming each term and multiplying by $(z - 1)/z$:

$$\begin{aligned}G_{ZAS}(z) = K\Big[&\frac{A_{11}T}{z - 1} + A_{12} \\ &+ A_2\frac{z - 1}{z - e^{-p_1T}} \\ &+ A_3\frac{z - 1}{z - e^{-p_2T}}\Big]\end{aligned}$$

**Numbers:** $K = 10$, $p_1 = 1$, $p_2 = 10$, $T = 0.1$ s. Then $A_{11} = 0.1$, $A_{12} = -0.11$, $A_2 = 0.1111$, $A_3 = -0.001111$, and

$$\small G_{ZAS}(z) = \frac{10^{-3}(1.287z^2 + 3.984z + 0.744)}{(z - 1)(z - 0.9048)(z - 0.3679)}$$

- **Poles:** $1$, $e^{-0.1}$ and $e^{-1}$, the analog poles $0, -1, -10$ mapped by $z = e^{pT}$.
- **Zeros:** $-0.200$ and $-2.895$. The analog plant has none; the hold created both.
- **Velocity output:** drop the factor $s$ and repeat with only two poles.

## Systems with transport lag

Delays are common: in chemical processes, engines, sensors and the computation itself. A plant with a delay $T_d$ is

$$G(s) = G_a(s)e^{-T_ds}$$

If $T_d$ is exactly $l$ periods, the delay just multiplies $G_{ZAS}(z)$ by $z^{-l}$. In general it is not, so split it as **a whole number of periods less a fraction**:

$$T_d = lT - mT, \qquad 0 \le m < 1$$

<figure class="fig"><svg viewBox="0 0 580 170" role="img" aria-label="A delay of 3.1T split as 4T minus 0.9T."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><polyline points="45,130 565,130" class="d-ax" marker-end="url(#ah)"/><polyline points="60,124 60,136" class="d-ax"/><text x="60" y="154" text-anchor="middle" class="d-t s m">0</text><polyline points="148,124 148,136" class="d-ax"/><text x="148" y="154" text-anchor="middle" class="d-t s m">T</text><polyline points="236,124 236,136" class="d-ax"/><text x="236" y="154" text-anchor="middle" class="d-t s m">2T</text><polyline points="324,124 324,136" class="d-ax"/><text x="324" y="154" text-anchor="middle" class="d-t s m">3T</text><polyline points="412,124 412,136" class="d-ax"/><text x="412" y="154" text-anchor="middle" class="d-t s m">4T</text><polyline points="500,124 500,136" class="d-ax"/><text x="500" y="154" text-anchor="middle" class="d-t s m">5T</text><polyline points="60,35 412,35" class="d-a" style="stroke-width:1.8" marker-end="url(#ah)"/><text x="236" y="26" text-anchor="middle" class="d-t s a">lT = 4T</text><polyline points="60,75 332.8,75" class="d-r" style="stroke-width:1.8" marker-end="url(#ah)"/><text x="192" y="66" text-anchor="middle" class="d-t s r">T<tspan dy="4" font-size="10">d</tspan><tspan dy="-4"> </tspan>= 3.1T</text><polyline points="332.8,102 412,102" class="d-c" style="stroke-width:1.8" marker-end="url(#ah)"/><text x="372.4" y="93" text-anchor="middle" class="d-t s c">mT</text></svg><figcaption>Splitting the delay: T<sub>d</sub> = 3.1T is four whole periods less 0.9 of a period, so l = 4 and m = 0.9.</figcaption></figure>

The whole periods give $z^{-l}$. The advance $mT$ is handled by the **modified z-transform**, which samples the signal $mT$ late:

$$\mathcal{Z}_m\{y(kT)\} = z^{-1}\mathcal{Z}\{y(kT + mT)\}$$

$$\boxed{\begin{gathered}G_{ZAS}(z) = \frac{z - 1}{z^l}\,\mathcal{Z}_m\{g_s(kT)\} \\ g_s(t) = \mathcal{L}^{-1}\left\{\frac{G_a(s)}{s}\right\}\end{gathered}}$$

The two modified transforms needed most often are

$$\begin{gathered}\mathcal{Z}_m\{1(kT)\} = \frac{1}{z - 1} \\ \mathcal{Z}_m\{e^{-pkT}\} = \frac{e^{-mpT}}{z - e^{-pT}}\end{gathered}$$

### Example 7: first-order plant with a 0.31 s delay

*Find $G_{ZAS}(z)$ for $G(s) = \dfrac{3e^{-0.31s}}{s + 3}$ with $T = 0.1$ s.*

**1. Split the delay.** $0.31 = 3.1T = (4 - 0.9)T$, so $l = 4$ and $m = 0.9$.

**2. Partial fractions.** $\dfrac{G_a(s)}{s} = \dfrac{3}{s(s + 3)} = \dfrac1s - \dfrac{1}{s + 3}$.

**3. Modified transforms.** With $e^{-0.3 \times 0.9} = 0.7634$ and $e^{-0.3} = 0.7408$:

$$\begin{aligned}G_{ZAS}(z) &= \frac{z - 1}{z^4}\left[\frac{1}{z - 1} - \frac{0.7634}{z - 0.7408}\right] \\ &= \frac{z - 0.7408 - 0.7634(z - 1)}{z^4(z - 0.7408)} \\ &= \frac{0.2366z + 0.0226}{z^4(z - 0.7408)}\end{aligned}$$

Check: $G_{ZAS}(1) = 0.2592/0.2592 = 1 = G(0)$ ✓. A common slip is to take $l = 3$ and $m = 0.1$: $m$ is measured **back** from the next whole period.

<figure class="fig"><svg viewBox="0 0 600 240" role="img" aria-label="Unit-step response of the delayed first-order plant with the samples of the z-domain model on the curve."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><polyline points="52,169.8 582,169.8" class="d-mut2"/><text x="44" y="173.8" text-anchor="end" class="d-t s m">0.2</text><polyline points="52,135.6 582,135.6" class="d-mut2"/><text x="44" y="139.6" text-anchor="end" class="d-t s m">0.4</text><polyline points="52,101.5 582,101.5" class="d-mut2"/><text x="44" y="105.5" text-anchor="end" class="d-t s m">0.6</text><polyline points="52,67.3 582,67.3" class="d-mut2"/><text x="44" y="71.3" text-anchor="end" class="d-t s m">0.8</text><polyline points="52,33.1 582,33.1" class="d-mut2"/><text x="44" y="37.1" text-anchor="end" class="d-t s m">1</text><text x="52" y="222" text-anchor="middle" class="d-t s m">0</text><text x="122.7" y="222" text-anchor="middle" class="d-t s m">0.2</text><text x="193.3" y="222" text-anchor="middle" class="d-t s m">0.4</text><text x="264" y="222" text-anchor="middle" class="d-t s m">0.6</text><text x="334.7" y="222" text-anchor="middle" class="d-t s m">0.8</text><text x="405.3" y="222" text-anchor="middle" class="d-t s m">1</text><text x="476" y="222" text-anchor="middle" class="d-t s m">1.2</text><text x="546.7" y="222" text-anchor="middle" class="d-t s m">1.4</text><polyline points="52,204 590,204" class="d-ax" marker-end="url(#ah)"/><polyline points="52,204 52,8" class="d-ax" marker-end="url(#ah)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="588" y="237" text-anchor="end" class="d-t s">t (s)</text><polyline points="52,204 55.8,204 59.6,204 63.4,204 67.3,204 71.1,204 74.9,204 78.7,204 82.5,204 86.3,204 90.1,204 93.9,204 97.8,204 101.6,204 105.4,204 109.2,204 113,204 116.8,204 120.6,204 124.4,204 128.3,204 132.1,204 135.9,204 139.7,204 143.5,204 147.3,204 151.1,204 154.9,204 158.8,204 162.6,202.5 166.4,197.1 170.2,191.9 174,186.8 177.8,181.9 181.6,177.2 185.5,172.6 189.3,168.1 193.1,163.8 196.9,159.7 200.7,155.6 204.5,151.7 208.3,148 212.1,144.3 216,140.8 219.8,137.3 223.6,134 227.4,130.8 231.2,127.7 235,124.7 238.8,121.8 242.6,118.9 246.5,116.2 250.3,113.5 254.1,111 257.9,108.5 261.7,106.1 265.5,103.8 269.3,101.5 273.2,99.3 277,97.2 280.8,95.2 284.6,93.2 288.4,91.3 292.2,89.4 296,87.6 299.8,85.9 303.7,84.2 307.5,82.6 311.3,81 315.1,79.5 318.9,78 322.7,76.6 326.5,75.2 330.3,73.9 334.2,72.6 338,71.3 341.8,70.1 345.6,68.9 349.4,67.8 353.2,66.7 357,65.6 360.8,64.6 364.7,63.6 368.5,62.6 372.3,61.6 376.1,60.7 379.9,59.9 383.7,59 387.5,58.2 391.4,57.4 395.2,56.6 399,55.9 402.8,55.1 406.6,54.4 410.4,53.7 414.2,53.1 418,52.5 421.9,51.8 425.7,51.2 429.5,50.7 433.3,50.1 437.1,49.6 440.9,49 444.7,48.5 448.5,48 452.4,47.6 456.2,47.1 460,46.7 463.8,46.2 467.6,45.8 471.4,45.4 475.2,45 479.1,44.6 482.9,44.3 486.7,43.9 490.5,43.6 494.3,43.2 498.1,42.9 501.9,42.6 505.7,42.3 509.6,42 513.4,41.7 517.2,41.4 521,41.2 524.8,40.9 528.6,40.7 532.4,40.4 536.2,40.2 540.1,40 543.9,39.7 547.7,39.5 551.5,39.3 555.3,39.1 559.1,38.9 562.9,38.7 566.7,38.6 570.6,38.4 574.4,38.2 578.2,38.1 582,37.9" class="d-a"/><circle cx="52" cy="204" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="87.3" cy="204" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="122.7" cy="204" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="158" cy="204" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="193.3" cy="163.6" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="228.7" cy="129.7" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="264" cy="104.7" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="299.3" cy="86.1" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="334.7" cy="72.4" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="370" cy="62.2" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="405.3" cy="54.7" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="440.7" cy="49.1" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="476" cy="44.9" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="511.3" cy="41.9" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="546.7" cy="39.6" r="4" class="d-dot" style="fill:var(--red)"/><circle cx="582" cy="37.9" r="4" class="d-dot" style="fill:var(--red)"/><polyline points="330,150 354,150" class="d-a"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="361" y="154" text-anchor="start" class="d-t s a">analog y(t), delay 0.31 s</text><circle cx="342" cy="170" r="4" class="d-dot" style="fill:var(--red)"/><text style="paint-order:stroke;stroke:var(--bg-elev);stroke-width:4px" x="361" y="174" text-anchor="start" class="d-t s">step response of G<tspan dy="4" font-size="10">ZAS</tspan><tspan dy="-4">(</tspan>z)</text></svg><figcaption>Check: the unit-step response of G<sub>ZAS</sub>(z) falls exactly on the analog response, although the delay is not a whole number of periods.</figcaption></figure>

## Finding pulse transfer functions in MATLAB

`c2d(G, T, 'zoh')` carries out $(1 - z^{-1})\mathcal{Z}\{G(s)/s\}$ exactly.

```matlab
G = tf(10, conv([1 0], conv([1 1], [1 10])));  % Example 6
Gzas = c2d(G, 0.1, 'zoh')
pole(Gzas), exp(pole(G)*0.1)         % poles map as z = e^(pT)

Gd  = tf(3, [1 3], 'InputDelay', 0.31);        % Example 7
Gdz = c2d(Gd, 0.1, 'zoh')
```

For the delay, MATLAB shows 3 whole periods as a separate input delay and keeps the fraction inside the model: $z^{-3}\cdot\dfrac{0.2366z + 0.0226}{z(z - 0.7408)}$, which is the same function. The option `'foh'` gives a first-order hold.

## Other ways to discretise

| Method | Rule | Notes |
|---|---|---|
| **ZOH equivalent** | $G(z) = (1 - z^{-1})\mathcal{Z}\{G(s)/s\}$ | Exact at the samples for a staircase input; the physical model of a DAC driving a plant |
| **Bilinear (Tustin)** | $s = \dfrac{2}{T}\cdot\dfrac{1 - z^{-1}}{1 + z^{-1}} = \dfrac2T\cdot\dfrac{z - 1}{z + 1}$ | Maps the whole left half-plane into the unit circle, so it preserves stability; frequency warping |
| **Matched pole-zero** | Map each pole and zero by $z = e^{sT}$ | Then match the DC gain |
| **Impulse invariance** | Sample the impulse response: $G(z) = \mathcal{Z}\{g(kT)\}$ | Preserves the impulse response at the samples, but can alias |

### The bilinear (Tustin) transformation

$$\begin{gathered}s = \frac{2}{T}\cdot\frac{1 - z^{-1}}{1 + z^{-1}} \\ \Leftrightarrow z = \frac{1 + sT/2}{1 - sT/2}\end{gathered}$$

It comes from the trapezoidal rule for integration. It matters because:

- it **preserves stability**: every pole in the left half s-plane maps inside the unit circle;
- it gives a reliable way to discretise controllers such as PID;
- it allows digital filters to be designed from analog prototypes.

**Example.** Convert $G(s) = \dfrac{1}{s + 1}$ with $T = 0.1$ s. Here $s = 20\dfrac{z - 1}{z + 1}$, so

$$\begin{aligned}G(z) &= \frac{1}{20\frac{z - 1}{z + 1} + 1} \\ &= \frac{z + 1}{20(z - 1) + z + 1} \\ &= \frac{z + 1}{21z - 19} \\ &= \frac{0.0476(z + 1)}{z - 0.9048}\end{aligned}$$

The pole at $19/21 = 0.9048$ is almost exactly $e^{-0.1} = 0.9048$, the true pole location.

**Why it preserves stability.** Put $s = \sigma + j\omega$ into $z = \dfrac{1 + sT/2}{1 - sT/2}$:

$$|z|^2 = \frac{\left(1 + \frac{\sigma T}{2}\right)^2 + \left(\frac{\omega T}{2}\right)^2}{\left(1 - \frac{\sigma T}{2}\right)^2 + \left(\frac{\omega T}{2}\right)^2}$$

If $\sigma < 0$, then $\left|1 + \frac{\sigma T}{2}\right| < 1 - \frac{\sigma T}{2}$, so the numerator is smaller than the denominator and $|z| < 1$. Every point of the left half s-plane maps inside the unit circle, and stable analog poles stay stable.

**Frequency warping.** The whole $j\omega$ axis, from 0 to ∞, is squeezed onto the unit circle, from $z = 1$ to $z = -1$. The frequency axis is therefore distorted non-linearly:

$$\omega_a = \frac{2}{T}\tan\frac{\omega_dT}{2}$$

where $\omega_a$ is the analog and $\omega_d$ the digital frequency. At low frequency the two agree; near the Nyquist frequency they differ greatly. **Pre-warping** the design frequency with this formula makes the digital filter match the analog one exactly at the critical frequency.

**Impulse invariance compared with bilinear:**

| Impulse invariance | Bilinear |
|---|---|
| Matches the sampled impulse response and preserves time-domain behaviour | Maps the entire $j\Omega$ axis onto the unit circle, so there is **no aliasing** |
| Can suffer **aliasing** | Introduces **frequency warping** |

> **Corrections to the notes and slides.** The ZOH equivalent of $1/(s + a)$ is given as $(1 - e^{-aT})/(z - e^{-aT})$. The factor $1/a$ is missing: it is $\dfrac{1}{a}\cdot\dfrac{1 - e^{-aT}}{z - e^{-aT}}$. The notes' own numerical example (Example 2, with $a = 2$) shows it: $0.5 \times 0.632 = 0.316$. In Example 3 the notes round $e^{-0.4}$ to 0.67 and give $0.165/(z - 0.67)$, which is right to that precision.
