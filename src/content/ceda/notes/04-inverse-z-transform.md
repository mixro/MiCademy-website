# The inverse z-transform

*Lecture 2 · EEU 08101 Control Engineering Digital Analysis*

The inverse z-transform recovers the sequence $x(k)$ from $X(z)$. We need it to:

- predict the time-domain behaviour of a signal or system;
- simulate discrete systems (digital control, signal processing);
- analyse the transient and steady-state response.

Because the z-transform comes from samples, its inverse gives **only the values at the sampling instants**. For example, $z/(z - 1)$ is the transform of the unit step, but equally of *any* function that equals 1 at $t = 0, T, 2T, \ldots$. What happens between samples is not recorded.

There are three methods:

1. **Power series** (long division);
2. **Partial fractions**;
3. **Residues** (the inversion integral).

## 1. Power series (long division)

Divide the denominator into the numerator to get a series in $z^{-1}$:

$$X(z) = x(0) + x(1)z^{-1} + x(2)z^{-2} + \cdots$$

The coefficients **are** the samples.

**When to use it:**

- the function is a simple rational one;
- only the first few samples are needed (small $k$);
- the signal is causal (right-sided);
- there are no complex or repeated poles to deal with.

It does not give a closed form, but it is ideal for plotting or for checking the first samples of another method.

**Example 1.** $E(z) = \dfrac{23z^3 + 13z^2 - 15z}{z^3 - z^2 + z + 3}$.

$$\begin{aligned}
&23z^3 + 13z^2 - 15z \\ &\quad - 23(z^3 - z^2 + z + 3) \\ &\qquad = 36z^2 - 38z - 69 \\[4pt]
&36z^2 - 38z - 69 \\ &\quad - 36z^{-1}(z^3 - z^2 + z + 3) \\ &\qquad = -2z - 105 - 108z^{-1} \\[4pt]
&-2z - 105 - 108z^{-1} \\ &\quad - (-2z^{-2})(z^3 - z^2 + z + 3) \\ &\qquad = -107 - 106z^{-1} + 6z^{-2}
\end{aligned}$$

So $E(z) = 23 + 36z^{-1} - 2z^{-2} - 107z^{-3} - \cdots$, and $e(0) = 23$, $e(1) = 36$, $e(2) = -2$, $e(3) = -107$.

**Example 2.** $X(z) = \dfrac{1}{1 - 0.4z^{-1}}$. Dividing: $1 + 0.4z^{-1} + 0.16z^{-2} + 0.064z^{-3} + \cdots$, so $x(k) = 0.4^k$. This agrees with the table pair $z/(z - a) \to a^k$.

**Example 2b.** $F(z) = \dfrac{z + 1}{z^2 + 0.2z + 0.1}$.

$$\begin{aligned}
&z + 1 - z^{-1}(z^2 + 0.2z + 0.1) = 0.8 - 0.1z^{-1} \\
&0.8 - 0.1z^{-1} - 0.8z^{-2}(z^2 + 0.2z + 0.1) \\ &\qquad = -0.26z^{-1} - 0.08z^{-2}
\end{aligned}$$

So $F(z) = 0 + z^{-1} + 0.8z^{-2} - 0.26z^{-3} + \cdots$ and $\{f_k\} = \{0, 1, 0.8, -0.26, \ldots\}$. The first term is $z^{-1}$ because the denominator is one degree higher than the numerator: each extra degree is one more leading zero.

## 2. Partial fractions

Split $X(z)$ into simple terms found in the table, then invert each term.

The key pair, from expanding $\dfrac{z}{z - a} = \dfrac{1}{1 - az^{-1}} = 1 + az^{-1} + a^2z^{-2} + \cdots$, is

$$\boxed{\frac{z}{z - a} \;\longleftrightarrow\; a^k}$$

Almost every table entry has a $z$ in the numerator. So **expand $X(z)/z$, not $X(z)$**, then multiply back by $z$.

**Steps:**

1. Write $X(z)$ as a rational function $N(z)/D(z)$ and factor $D(z)$.
2. Divide by $z$.
3. Expand $X(z)/z$ in partial fractions.
4. Multiply by $z$ and invert each term from the table.
5. Combine the terms to get $x(k)$.

**The residue (cover-up) formula.** For a simple pole $z_i$ of $F(z)/z$, the coefficient of $\dfrac{1}{z - z_i}$ is

$$A_i = (z - z_i)\frac{F(z)}{z}\bigg|_{z = z_i}$$

and then $F(z) = \sum_i \dfrac{A_iz}{z - z_i}$, which inverts term by term to $\sum_i A_iz_i^k$.

### Real poles

**Example 3.** $E(z) = \dfrac{0.5z}{(z - 0.5)(z - 0.7)}$.

$$\begin{aligned}\frac{E(z)}{z} &= \frac{0.5}{(z - 0.5)(z - 0.7)} \\ &= \frac{A}{z - 0.5} + \frac{B}{z - 0.7}\end{aligned}$$

- Cover-up at $z = 0.5$: $A = \dfrac{0.5}{0.5 - 0.7} = -2.5$.
- At $z = 0.7$: $B = \dfrac{0.5}{0.7 - 0.5} = 2.5$.

$$\begin{gathered}E(z) = \frac{-2.5z}{z - 0.5} + \frac{2.5z}{z - 0.7} \\ \Rightarrow \boxed{e(k) = 2.5(0.7)^k - 2.5(0.5)^k}\end{gathered}$$

Check by long division: 0, 0.5, 0.6, 0.545, … ✓

**Example 4.** $X(z) = \dfrac{z^2}{(z - 1)(z - 0.5)}$.

$$\begin{aligned}\frac{X(z)}{z} &= \frac{z}{(z - 1)(z - 0.5)} \\ &= \frac{2}{z - 1} - \frac{1}{z - 0.5}\end{aligned}$$

since $A = \frac{1}{0.5} = 2$ and $B = \frac{0.5}{-0.5} = -1$. So

$$x(k) = \left[2 - (0.5)^k\right]u(k)$$

which gives 1, 1.5, 1.75, 1.875, … and rises to 2.

**Direct table look-up.** $X(z) = \dfrac{z}{z - 0.6}$ gives $x(k) = 0.6^k$. $X(z) = \dfrac{z}{z - 0.9}$ gives $x(k) = 0.9^k$. That is a decaying exponential, stable because the pole at 0.9 is inside the unit circle, but it decays slowly because 0.9 is close to 1.

**Example 4b: a pole at the origin gives an impulse.** $F(z) = \dfrac{z + 1}{z^2 + 0.3z + 0.02}$.

$F(z)$ has no factor $z$ in its numerator, so $F(z)/z$ has a pole at $z = 0$ as well as at $-0.1$ and $-0.2$:

$$\begin{aligned}\frac{F(z)}{z} &= \frac{z + 1}{z(z + 0.1)(z + 0.2)} \\ &= \frac{A}{z} + \frac{B}{z + 0.1} + \frac{C}{z + 0.2}\end{aligned}$$

- $A = F(0) = \dfrac{1}{0.02} = 50$
- $B = \dfrac{1 - 0.1}{(-0.1)(0.1)} = -90$
- $C = \dfrac{1 - 0.2}{(-0.2)(-0.1)} = 40$

$$F(z) = 50 - \frac{90z}{z + 0.1} + \frac{40z}{z + 0.2}$$

$$\boxed{\begin{aligned}f(k) &= 50\delta(k) - 90(-0.1)^k \\ &\quad + 40(-0.2)^k\end{aligned}}$$

for $k \ge 0$.

At $k = 0$: $50 - 90 + 40 = 0$. So for $k \ge 1$ the impulse can be dropped: $f(k) = -90(-0.1)^k + 40(-0.2)^k$, giving 0, 1, 0.7, −0.23, … Note the sign: $(z + 0.1)$ is a pole at $z = -0.1$, so the term is $(-0.1)^k$, an alternating sequence.

**Example 4c.** $F(z) = \dfrac{z}{(z + 0.1)(z + 0.2)(z + 0.3)}$. Here $F(z)/z$ has no pole at the origin. Cover-up at $-0.1$, $-0.2$, $-0.3$ gives $\dfrac{1}{(0.1)(0.2)} = 50$, $\dfrac{1}{(-0.1)(0.1)} = -100$ and $\dfrac{1}{(-0.2)(-0.1)} = 50$:

$$\begin{aligned}f(k) &= 50(-0.1)^k - 100(-0.2)^k \\ &\quad + 50(-0.3)^k\end{aligned}$$

for $k \ge 0$.

The samples are 0, 0, 1, −0.6, 0.25, …, matching long division (the denominator is two degrees higher, so two leading zeros).

### Complex poles

The same procedure works, with complex coefficients that come in conjugate pairs.

**Example 5.** $F(z) = \dfrac{z^2}{z^2 - z + 0.5}$. The poles are $z = 0.5 \pm j0.5$.

$$\small \begin{aligned}\frac{F(z)}{z} &= \frac{z}{(z - 0.5 - j0.5)(z - 0.5 + j0.5)} \\ &= \frac{0.5 - j0.5}{z - (0.5 + j0.5)} + \frac{0.5 + j0.5}{z - (0.5 - j0.5)}\end{aligned}$$

Check the first residue: $\dfrac{0.5 + j0.5}{j1} = 0.5 - j0.5$. So

$$\begin{aligned}f(k) &= (0.5 - j0.5)(0.5 + j0.5)^k \\ &\quad + (0.5 + j0.5)(0.5 - j0.5)^k\end{aligned}$$

The two terms are conjugates, so $f(k)$ is real. In polar form $0.5 \pm j0.5 = 0.7071\angle\pm45°$, which gives

$$f(k) = (0.7071)^k\left[\cos\frac{k\pi}{4} + \sin\frac{k\pi}{4}\right]$$

The samples are 1, 1, 0.5, 0, −0.25, −0.25, −0.125, 0, …: a decaying oscillation, since $|z| = 0.707 < 1$.

**Example 6 (the lecture assignment).** $Y(z) = \dfrac{3.894z}{z^2 + 0.6065}$.

The poles are $z = \pm j\sqrt{0.6065} = \pm j0.7788$, i.e. $a = 0.7788$ at $\pm90°$. Use the pair

$$a^k\sin\omega k \;\longleftrightarrow\; \frac{az\sin\omega}{z^2 - 2az\cos\omega + a^2}$$

With $\omega = \pi/2$ this is $\dfrac{az}{z^2 + a^2}$. So

$$\begin{gathered}Y(z) = \frac{3.894}{a}\cdot\frac{az}{z^2 + a^2} \\ \begin{aligned}\Rightarrow y(k) &= \frac{3.894}{0.7788}(0.7788)^k\sin\frac{k\pi}{2} \\ &= 5(0.7788)^k\sin\frac{k\pi}{2}\end{aligned}\end{gathered}$$

The samples are 0, 3.894, 0, −2.362, 0, 1.432, … ($0.7788 = e^{-0.25}$, so $y(k) = 5e^{-0.25k}\sin(k\pi/2)$.)

### Complex poles in general: one damped cosine per pair

With real coefficients, complex poles come in conjugate pairs $z_i = ae^{j\theta}$ and $z_i^* = ae^{-j\theta}$. The residue at $z_i^*$ is the conjugate of the residue at $z_i$, so **only one residue needs computing**. Write it in polar form, $A_i = |A_i|e^{j\varphi}$. The two terms add to one real damped cosine:

$$\begin{aligned}A_iz_i^k + A_i^*(z_i^*)^k &= 2\,\mathrm{Re}\{A_iz_i^k\} \\ &= 2|A_i|\,a^k\cos(k\theta + \varphi) \\ &= 2a^k\big[\mathrm{Re}\{A_i\}\cos k\theta \\ &\qquad - \mathrm{Im}\{A_i\}\sin k\theta\big]\end{aligned}$$

| Symbol | Meaning |
|---|---|
| $a = \lvert z_i\rvert$ | Decay per sample ($a < 1$ decays) |
| $\theta = \angle z_i$ | Frequency in rad/sample |
| $\varphi = \angle A_i$ | Phase: use atan2, not $\tan^{-1}$ |
| $2\lvert A_i\rvert$ | Amplitude: do not drop the 2 |

This is why the table lists $a^k\cos k\theta$ and $a^k\sin k\theta$.

**Alternative: real arithmetic only.** Keep the quadratic factor and write it in the table's form:

$$\begin{gathered}z^2 + c_1z + c_0 = z^2 - 2az\cos\theta + a^2, \\ a = \sqrt{c_0}, \qquad \cos\theta = -\frac{c_1}{2a}\end{gathered}$$

Expand with a $(Dz + E)$ numerator,

$$\frac{F(z)}{z} = \frac{A}{z - z_1} + \frac{Dz + E}{z^2 - 2az\cos\theta + a^2}$$

find $D$ and $E$ by matching coefficients, multiply by $z$, and split $Dz^2 + Ez$ between the two table numerators:

$$\begin{aligned}&\frac{Dz^2 + Ez}{z^2 - 2az\cos\theta + a^2} \\ &\quad\longleftrightarrow\; a^k\left[D\cos k\theta + \frac{E + Da\cos\theta}{a\sin\theta}\sin k\theta\right]\end{aligned}$$

Both routes give the same $f(k)$. The residue route gives the amplitude and phase directly; the real route avoids complex numbers and gives the cos and sin coefficients. They are linked by $D = 2\,\mathrm{Re}\{A_i\}$ and $(E + Da\cos\theta)/(a\sin\theta) = -2\,\mathrm{Im}\{A_i\}$.

**Example 7: a real pole and a complex pair.** $F(z) = \dfrac{z(z + 1)}{(z - 0.5)(z^2 - z + 0.5)}$.

*Factor the denominator.* A simple real pole $z_1 = 0.5$, and the pair

$$\begin{gathered}z_{2,3} = 0.5 \pm j0.5 = \frac{1}{\sqrt2}e^{\pm j\pi/4}, \\ a = 0.7071, \quad \theta = \frac{\pi}{4}\end{gathered}$$

<figure class="fig"><svg viewBox="0 0 600 300" role="img" aria-label="Pole-zero plot: poles at 0.5 and 0.5 plus or minus j0.5, zeros at 0 and minus 1, ROC outside the circle of radius 0.7071."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><rect x="150" y="10" width="300" height="280" class="d-box a"/><circle cx="300" cy="150" r="77.8" class="d-box" style="stroke:none;fill:var(--bg-elev)"/><circle cx="300" cy="150" r="110" class="d-ax"/><circle cx="300" cy="150" r="77.8" class="d-a dash" style="stroke-width:1.6"/><line x1="140.0" y1="150.0" x2="470.0" y2="150.0" class="d-ax" marker-end="url(#ah)"/><line x1="300.0" y1="295.0" x2="300.0" y2="8.0" class="d-ax" marker-end="url(#ah)"/><text x="466.0" y="168.0" text-anchor="end" class="d-t s">Re z</text><text x="308.0" y="22.0" text-anchor="start" class="d-t s">Im z</text><text x="184.0" y="168.0" text-anchor="end" class="d-t s m">−1</text><text x="414.0" y="168.0" text-anchor="start" class="d-t s m">1</text><text x="440.0" y="32.0" text-anchor="end" class="d-t s a">ROC</text><line x1="348.0" y1="143.0" x2="362.0" y2="157.0" class="d-r w"/><line x1="348.0" y1="157.0" x2="362.0" y2="143.0" class="d-r w"/><text x="351.0" y="172.0" text-anchor="middle" class="d-t s r">z₁</text><line x1="348.0" y1="88.0" x2="362.0" y2="102.0" class="d-r w"/><line x1="348.0" y1="102.0" x2="362.0" y2="88.0" class="d-r w"/><text x="367.0" y="87.0" text-anchor="start" class="d-t s r">z₂</text><line x1="348.0" y1="198.0" x2="362.0" y2="212.0" class="d-r w"/><line x1="348.0" y1="212.0" x2="362.0" y2="198.0" class="d-r w"/><text x="367.0" y="223.0" text-anchor="start" class="d-t s r">z₃</text><line x1="300.0" y1="150.0" x2="355.0" y2="95.0" class="d-mut"/><circle cx="300.0" cy="150" r="7" class="d-a" style="stroke-width:2.2;fill:none"/><circle cx="190.0" cy="150" r="7" class="d-a" style="stroke-width:2.2;fill:none"/><text x="160.0" y="30.0" text-anchor="start" class="d-t s a">dashed: |z| = 0.7071</text></svg><figcaption>Poles (×) at z<sub>1</sub> = 0.5 and z<sub>2,3</sub> = 0.5 ± j0.5; zeros (○) at 0 and −1. The shaded ROC lies outside the dashed circle of radius 0.7071 through the outermost poles, so f(k) is causal. All poles are inside the unit circle, so every term decays.</figcaption></figure>

*Divide by z:*

$$\begin{aligned}\frac{F(z)}{z} &= \frac{z + 1}{(z - 0.5)(z - z_2)(z - z_3)} \\ &= \frac{A}{z - 0.5} + \frac{B}{z - z_2} + \frac{C}{z - z_3}\end{aligned}$$

- Real pole, by cover-up: $A = \dfrac{1.5}{0.25 - 0.5 + 0.5} = \dfrac{1.5}{0.25} = 6$.
- Conjugate pole: $C = B^* = -3 + j$, with no extra work, once $B$ is known.

Complex pole $z_2 = 0.5 + j0.5$:

$$\begin{aligned}B &= \frac{z_2 + 1}{(z_2 - 0.5)(z_2 - z_3)} = \frac{1.5 + j0.5}{(j0.5)(j1)} \\ &= \frac{1.5 + j0.5}{-0.5} = -3 - j\end{aligned}$$

*Polar form of B.* $|B| = \sqrt{10}$, and $B$ lies in the **third quadrant**, so

$$\begin{aligned}\varphi &= \mathrm{atan2}(-1, -3) \\ &= -2.820\text{ rad} = -161.57°\end{aligned}$$

not $\tan^{-1}(1/3) = 18.43°$.

*Multiply back by z and invert:*

$$F(z) = \frac{6z}{z - 0.5} + \frac{(-3 - j)z}{z - z_2} + \frac{(-3 + j)z}{z - z_3}$$

$$\boxed{\begin{aligned}f(k) &= 6(0.5)^k \\ &\quad + 2\sqrt{10}\,(0.7071)^k\cos\left(\frac{\pi k}{4} - 2.820\right)\end{aligned}}$$

for $k \ge 0$, or equivalently

$$\begin{aligned}f(k) &= 6(0.5)^k \\ &\quad + (0.7071)^k\left[-6\cos\frac{\pi k}{4} + 2\sin\frac{\pi k}{4}\right]\end{aligned}$$

- Amplitude $2\sqrt{10} \approx 6.325$, phase $-2.820$ rad.
- Decay 0.7071 per sample, frequency $\pi/4$: one oscillation every 8 samples.
- The real-pole term $6(0.5)^k$ halves every sample.
- Check: $f(0) = 6 - 6 = 0$, $f(1) = 3 - 2 = 1$, $f(2) = 1.5 + 1 = 2.5$.

<figure class="fig"><svg viewBox="0 0 600 300" role="img" aria-label="f(k) for k = 0 to 20 as stems, with its real-root part 6 times 0.5 to the k and the damped cosine from the complex pair."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="50.0" y1="150.0" x2="595.0" y2="150.0" class="d-ax" marker-end="url(#ah)"/><line x1="50.0" y1="284.0" x2="50.0" y2="2.0" class="d-ax" marker-end="url(#ah)"/><line x1="50.0" y1="247.5" x2="580.0" y2="247.5" class="d-mut2"/><text x="44.0" y="251.5" text-anchor="end" class="d-t s m">−6</text><line x1="50.0" y1="215.0" x2="580.0" y2="215.0" class="d-mut2"/><text x="44.0" y="219.0" text-anchor="end" class="d-t s m">−4</text><line x1="50.0" y1="182.5" x2="580.0" y2="182.5" class="d-mut2"/><text x="44.0" y="186.5" text-anchor="end" class="d-t s m">−2</text><line x1="50.0" y1="117.5" x2="580.0" y2="117.5" class="d-mut2"/><text x="44.0" y="121.5" text-anchor="end" class="d-t s m">2</text><line x1="50.0" y1="85.0" x2="580.0" y2="85.0" class="d-mut2"/><text x="44.0" y="89.0" text-anchor="end" class="d-t s m">4</text><line x1="50.0" y1="52.5" x2="580.0" y2="52.5" class="d-mut2"/><text x="44.0" y="56.5" text-anchor="end" class="d-t s m">6</text><text x="62.0" y="298.0" text-anchor="middle" class="d-t s m">0</text><text x="113.0" y="298.0" text-anchor="middle" class="d-t s m">2</text><text x="164.0" y="298.0" text-anchor="middle" class="d-t s m">4</text><text x="215.0" y="298.0" text-anchor="middle" class="d-t s m">6</text><text x="266.0" y="298.0" text-anchor="middle" class="d-t s m">8</text><text x="317.0" y="298.0" text-anchor="middle" class="d-t s m">10</text><text x="368.0" y="298.0" text-anchor="middle" class="d-t s m">12</text><text x="419.0" y="298.0" text-anchor="middle" class="d-t s m">14</text><text x="470.0" y="298.0" text-anchor="middle" class="d-t s m">16</text><text x="521.0" y="298.0" text-anchor="middle" class="d-t s m">18</text><text x="572.0" y="298.0" text-anchor="middle" class="d-t s m">20</text><text x="592.0" y="298.0" text-anchor="end" class="d-t s">k</text><polyline points="62.0,52.5 87.5,101.2 113.0,125.6 138.5,137.8 164.0,143.9 189.5,147.0 215.0,148.5 240.5,149.2 266.0,149.6 291.5,149.8 317.0,149.9 342.5,150.0 368.0,150.0 393.5,150.0 419.0,150.0 444.5,150.0 470.0,150.0 495.5,150.0 521.0,150.0 546.5,150.0 572.0,150.0" class="d-a"/><polyline points="62.0,247.5 87.5,182.5 113.0,133.8 138.5,117.5 164.0,125.6 189.5,141.9 215.0,154.1 240.5,158.1 266.0,156.1 291.5,152.0 317.0,149.0 342.5,148.0 368.0,148.5 393.5,149.5 419.0,150.3 444.5,150.5 470.0,150.4 495.5,150.1 521.0,149.9 546.5,149.9 572.0,149.9" class="d-r"/><line x1="62.0" y1="150.0" x2="62.0" y2="150.0" class="d-ax"/><circle cx="62.0" cy="150.0" r="4" class="d-dot"/><line x1="87.5" y1="150.0" x2="87.5" y2="133.8" class="d-ax"/><circle cx="87.5" cy="133.8" r="4" class="d-dot"/><line x1="113.0" y1="150.0" x2="113.0" y2="109.4" class="d-ax"/><circle cx="113.0" cy="109.4" r="4" class="d-dot"/><line x1="138.5" y1="150.0" x2="138.5" y2="105.3" class="d-ax"/><circle cx="138.5" cy="105.3" r="4" class="d-dot"/><line x1="164.0" y1="150.0" x2="164.0" y2="119.5" class="d-ax"/><circle cx="164.0" cy="119.5" r="4" class="d-dot"/><line x1="189.5" y1="150.0" x2="189.5" y2="138.8" class="d-ax"/><circle cx="189.5" cy="138.8" r="4" class="d-dot"/><line x1="215.0" y1="150.0" x2="215.0" y2="152.5" class="d-ax"/><circle cx="215.0" cy="152.5" r="4" class="d-dot"/><line x1="240.5" y1="150.0" x2="240.5" y2="157.4" class="d-ax"/><circle cx="240.5" cy="157.4" r="4" class="d-dot"/><line x1="266.0" y1="150.0" x2="266.0" y2="155.7" class="d-ax"/><circle cx="266.0" cy="155.7" r="4" class="d-dot"/><line x1="291.5" y1="150.0" x2="291.5" y2="151.8" class="d-ax"/><circle cx="291.5" cy="151.8" r="4" class="d-dot"/><line x1="317.0" y1="150.0" x2="317.0" y2="148.9" class="d-ax"/><circle cx="317.0" cy="148.9" r="4" class="d-dot"/><line x1="342.5" y1="150.0" x2="342.5" y2="147.9" class="d-ax"/><circle cx="342.5" cy="147.9" r="4" class="d-dot"/><line x1="368.0" y1="150.0" x2="368.0" y2="148.5" class="d-ax"/><circle cx="368.0" cy="148.5" r="4" class="d-dot"/><line x1="393.5" y1="150.0" x2="393.5" y2="149.5" class="d-ax"/><circle cx="393.5" cy="149.5" r="4" class="d-dot"/><line x1="419.0" y1="150.0" x2="419.0" y2="150.2" class="d-ax"/><circle cx="419.0" cy="150.2" r="4" class="d-dot"/><line x1="444.5" y1="150.0" x2="444.5" y2="150.5" class="d-ax"/><circle cx="444.5" cy="150.5" r="4" class="d-dot"/><line x1="470.0" y1="150.0" x2="470.0" y2="150.4" class="d-ax"/><circle cx="470.0" cy="150.4" r="4" class="d-dot"/><line x1="495.5" y1="150.0" x2="495.5" y2="150.1" class="d-ax"/><circle cx="495.5" cy="150.1" r="4" class="d-dot"/><line x1="521.0" y1="150.0" x2="521.0" y2="149.9" class="d-ax"/><circle cx="521.0" cy="149.9" r="4" class="d-dot"/><line x1="546.5" y1="150.0" x2="546.5" y2="149.9" class="d-ax"/><circle cx="546.5" cy="149.9" r="4" class="d-dot"/><line x1="572.0" y1="150.0" x2="572.0" y2="149.9" class="d-ax"/><circle cx="572.0" cy="149.9" r="4" class="d-dot"/><text x="95.2" y="67.1" text-anchor="start" class="d-t s a">6(0.5)ᵏ, real root</text><text x="102.8" y="232.9" text-anchor="start" class="d-t s r">pair: 2√10 (0.7071)ᵏ cos(πk/4 − 2.820)</text><text x="194.6" y="101.2" text-anchor="start" class="d-t s">f(k), the sum (stems)</text></svg><figcaption>f(k) (stems) and its two parts. The real-root term (blue) and the damped cosine from the pair (red) cancel at k = 0, so f(0) = 0. Both decay, because every pole is inside the unit circle; the pair oscillates once every 8 samples (θ = π/4). The lines only guide the eye: the sequences exist at integer k only.</figcaption></figure>

*Cross-check by real arithmetic.* Clear the denominators of $\dfrac{F(z)}{z} = \dfrac{6}{z - 0.5} + \dfrac{Dz + E}{z^2 - z + 0.5}$:

$$z + 1 = 6(z^2 - z + 0.5) + (Dz + E)(z - 0.5)$$

- $z^2$ coefficient: $0 = 6 + D$, so $D = -6$.
- $z = 0$: $1 = 3 - 0.5E$, so $E = 4$.
- With $a\cos\theta = a\sin\theta = 0.5$: $\dfrac{E + Da\cos\theta}{a\sin\theta} = \dfrac{4 - 3}{0.5} = 2$.

This gives $(0.7071)^k[-6\cos(\pi k/4) + 2\sin(\pi k/4)]$, the same result. Indeed $D = 2\,\mathrm{Re}\{B\} = -6$ and $-2\,\mathrm{Im}\{B\} = 2$.

*Check by long division.* In powers of $z^{-1}$,

$$F(z) = \frac{z^{-1} + z^{-2}}{1 - 1.5z^{-1} + z^{-2} - 0.25z^{-3}}$$

| $k$ | $6(0.5)^k$ | pair term | closed form | long division |
|---|---|---|---|---|
| 0 | 6 | −6 | 0 | 0 |
| 1 | 3 | −2 | 1 | 1 |
| 2 | 1.5 | 1 | 2.5 | 2.5 |
| 3 | 0.75 | 2 | 2.75 | 2.75 |
| 4 | 0.375 | 1.5 | 1.875 | 1.875 |
| 5 | 0.1875 | 0.5 | 0.6875 | 0.6875 |
| 6 | 0.09375 | −0.25 | −0.15625 | −0.15625 |
| 7 | 0.046875 | −0.5 | −0.453125 | −0.453125 |

The initial value theorem gives $f(0) = \lim_{z\to\infty}F(z) = 0$, and the final value theorem $(z - 1)F(z) \to 0$ as $z \to 1$, so $f(k) \to 0$. Both agree.

**Lab work: check in MATLAB.** `residuez` gives the residues `r` and poles `p` of $F(z)$ written in powers of $z^{-1}$: $r = 6$ at 0.5, and $-3 \mp j$ at $0.5 \pm j0.5$, as found by hand. `filter` applied to a unit impulse gives the power series of $F(z)$, which is long division done numerically.

```matlab
b = [0 1 1];  a = [1 -1.5 1 -0.25];    % F(z) in z^-1
[r, p] = residuez(b, a);               % residues, poles
i = find(imag(p) > 1e-9);              % upper pole
m = find(abs(imag(p)) < 1e-9);         % real pole
k = 0:29;
f_cf = real(r(m))*real(p(m)).^k ...
     + 2*abs(r(i))*abs(p(i)).^k ...
       .* cos(angle(p(i))*k + angle(r(i)));
f_ld = filter(b, a, [1 zeros(1,29)]);  % long division
max(abs(f_cf - f_ld))                  % about 1e-14
stem(k, f_ld); hold on; plot(k, f_cf, 'o')
```

The value printed by `max(...)` is of the order of $10^{-14}$ (machine precision), and the stems and circles coincide at every $k$. `residuez` needs the Signal Processing Toolbox; `filter` is core MATLAB. The code assumes one real pole and one complex pair.

**Common mistakes, and how to catch them.**

| Mistake | Fix |
|---|---|
| Dropping the factor 2 | A conjugate pair's amplitude is **twice** the residue magnitude |
| Wrong quadrant for $\varphi$ | $B = -3 - j$ gives $-161.57°$, not $\tan^{-1}(1/3) = 18.43°$: use atan2 |
| Skipping the $\times z$ step | Expand $F(z)/z$, then multiply each term by $z$ before using the table |
| Missing the $\delta(k)$ term | If $F(0) \ne 0$, $F(z)/z$ has a pole at 0 whose residue $F(0)$ gives $F(0)\delta(k)$, like the $50\delta(k)$ of Example 4b |
| Wrong sign of a root | $(z + 0.1)$ is a pole at $-0.1$, giving $(-0.1)^k$, not $(0.1)^k$ |

The habit that catches all of them: **compare $f(0)$, $f(1)$, $f(2)$ with long division before moving on.** Factor the denominator first and plot the poles; the plot tells you which terms to expect.

Example 5 above is the "complex pair only" case. By the residue route, $A = 0.5 - j0.5 = 0.7071\angle-45°$, so $f(k) = \sqrt2\,(0.7071)^k\cos(\pi k/4 - \pi/4)$, the same samples 1, 1, 0.5, 0, …

### Repeated poles

A pole $z_1$ repeated $r$ times gives $r$ partial-fraction terms:

$$\begin{aligned}\frac{F(z)}{z} &= \frac{A_{11}}{(z - z_1)^r} + \frac{A_{12}}{(z - z_1)^{r-1}} \\ &\quad + \cdots + \frac{A_{1r}}{z - z_1} \\ &\quad + \sum_{j=r+1}^{n}\frac{A_j}{z - z_j}\end{aligned}$$

with

$$A_{1i} = \frac{1}{(i - 1)!}\,\frac{d^{\,i-1}}{dz^{\,i-1}}\left[(z - z_1)^r\frac{F(z)}{z}\right]_{z\to z_1}$$

for $i = 1, 2, \ldots, r$. For $i = 1$ no derivative is needed (plain cover-up). **Differentiate first, then substitute.** Simple and complex poles are found as before.

The table pairs needed:

$$\begin{gathered}\frac{az}{(z - a)^2} \leftrightarrow ka^k \;\Rightarrow\; \frac{z}{(z - a)^2} \leftrightarrow ka^{k-1} \\ z^{-m} \leftrightarrow \delta(k - m) \\ \frac{z}{(z - a)^m} \leftrightarrow \frac{k(k - 1)\cdots(k - m + 2)}{(m - 1)!}\,a^{k-m+1}\end{gathered}$$

The middle pair says that a pole at the origin is a pure delay. Each extra power of $(z - a)$ brings in another factor of $k$: repeated poles give $ka^k$-type terms, not just $a^k$.

**Example 8: a triple pole at the origin.** $F(z) = \dfrac{1}{z^2(z - 0.5)}$.

$$\begin{aligned}\frac{F(z)}{z} &= \frac{1}{z^3(z - 0.5)} \\ &= \frac{A_{11}}{z^3} + \frac{A_{12}}{z^2} + \frac{A_{13}}{z} + \frac{A_4}{z - 0.5}\end{aligned}$$

- $A_{11} = \dfrac{1}{z - 0.5}\Big|_{z=0} = -2$
- $A_{12} = \dfrac{d}{dz}\left[\dfrac{1}{z - 0.5}\right]_{z=0} = \dfrac{-1}{(z - 0.5)^2}\Big|_{z=0} = -4$
- $A_{13} = \dfrac{1}{2!}\dfrac{d^2}{dz^2}\left[\dfrac{1}{z - 0.5}\right]_{z=0} = \dfrac12\cdot\dfrac{2}{(z - 0.5)^3}\Big|_{z=0} = -8$
- $A_4 = \dfrac{1}{z^3}\Big|_{z=0.5} = 8$

Multiplying by $z$: $F(z) = \dfrac{8z}{z - 0.5} - 2z^{-2} - 4z^{-1} - 8$, so

$$\begin{aligned}f(k) &= 8(0.5)^k - 2\delta(k - 2) \\ &\quad - 4\delta(k - 1) - 8\delta(k)\end{aligned}$$

At $k = 0, 1, 2$: $8 - 8 = 0$, $4 - 4 = 0$, $2 - 2 = 0$. So

$$\boxed{f(k) = (0.5)^{k-3} \text{ for } k \ge 3, \quad 0 \text{ for } k < 3}$$

Long division agrees: $F(z) = z^{-3} + 0.5z^{-4} + 0.25z^{-5} + \cdots$ **Shortcut:** $F(z) = \dfrac{z}{z - 0.5}z^{-3}$ is $(0.5)^k$ delayed by three samples, with no partial fractions needed.

**Example 9: a double pole.** $F(z) = \dfrac{z}{(z - 1)(z - 0.5)^2}$.

$$\begin{aligned}\frac{F(z)}{z} &= \frac{1}{(z - 1)(z - 0.5)^2} \\ &= \frac{A}{z - 1} + \frac{B}{(z - 0.5)^2} + \frac{C}{z - 0.5}\end{aligned}$$

- $A = \dfrac{1}{(1 - 0.5)^2} = 4$
- $B = \dfrac{1}{z - 1}\Big|_{z=0.5} = -2$
- $C = \dfrac{d}{dz}\left[\dfrac{1}{z - 1}\right]_{z=0.5} = \dfrac{-1}{(z - 1)^2}\Big|_{z=0.5} = -4$

$$F(z) = \frac{4z}{z - 1} - \frac{2z}{(z - 0.5)^2} - \frac{4z}{z - 0.5}$$

With $z/(z - a)^2 \leftrightarrow ka^{k-1}$:

$$\begin{aligned}f(k) &= 4 - 2k(0.5)^{k-1} - 4(0.5)^k \\ &= \boxed{4 - 4(k + 1)(0.5)^k}, \quad k \ge 0\end{aligned}$$

Long division gives 0, 0, 1, 2, 2.75, 3.25, …, rising to the final value 4.

## 3. Residues (inversion integral)

$$\begin{aligned}x(k) &= \frac{1}{2\pi j}\oint_C X(z)z^{k - 1}\,dz \\ &= \sum \text{residues of } X(z)z^{k - 1} \\ &\qquad \text{at the poles inside } C\end{aligned}$$

Here $C$ is a circle inside the ROC enclosing all the poles. This method suits signals with complex or repeated poles.

*For Example 3:* the residues of $\dfrac{0.5z^k}{(z - 0.5)(z - 0.7)}$ are $\dfrac{0.5(0.5)^k}{-0.2} = -2.5(0.5)^k$ and $\dfrac{0.5(0.7)^k}{0.2} = 2.5(0.7)^k$, the same as before.

## The ROC and uniqueness

The same algebraic $X(z)$ can belong to **different** sequences. The ROC decides which one:

- **Causal (right-sided):** the ROC is outside the outermost pole. $\dfrac{z}{z - a}$ with $|z| > |a|$ is $a^ku(k)$.
- **Anti-causal (left-sided):** the ROC is inside the innermost pole. $\dfrac{z}{z - a}$ with $|z| < |a|$ is $-a^ku(-k - 1)$.
- **Two-sided:** the ROC is a ring between poles.

A system is **stable** if its ROC contains the unit circle. In digital control the signals are causal, so the ROC is always the outside of a circle, and the one-sided transform is enough.

## Initial and final value theorems

These give the first sample and the limit of $f(k)$ straight from $F(z)$, with no inversion. They are the quickest checks on any inversion.

### Final value theorem

If $f(k)$ approaches a constant limit,

$$\begin{aligned}f(\infty) = \lim_{k\to\infty}f(k) &= \lim_{z\to1}\left(\frac{z - 1}{z}\right)F(z) \\ &= \lim_{z\to1}(z - 1)F(z)\end{aligned}$$

**Proof.** Write $f(k) = f(\infty) + g(k)$, where $g(k) \to 0$. Taking z-transforms,

$$F(z) = \frac{f(\infty)\,z}{z - 1} + G(z)$$

so $f(\infty)$ is the partial-fraction coefficient of the $z = 1$ term of $F(z)/z$: the cover-up rule at $z = 1$.

**Caution: the limit must exist.** Check first that **every pole of $(z - 1)F(z)$ lies inside the unit circle**. Otherwise the formula gives a misleading number:

- Unbounded: $F(z) = \dfrac{z}{z - 2}$ is $2^k \to \infty$, yet $\lim_{z\to1}(z - 1)F(z) = 0$.
- Oscillatory: $F(z) = \dfrac{z}{z + 1}$ is $(-1)^k$, which has no limit, yet the formula again gives 0.

**Example: a decaying exponential.** $\{e^{-akT}\} \leftrightarrow \dfrac{z}{z - e^{-aT}}$, $a > 0$. In the time domain $e^{-akT} \to 0$. The theorem gives $\lim_{z\to1}\dfrac{z - 1}{z}\cdot\dfrac{z}{z - e^{-aT}} = 0$. Both give 0 ✓.

**Example: what must hold for the limit to exist?** $F(z) = \dfrac{z^2(z - a)}{(z - 1)(z - b)(z - c)}$.

$$f(\infty) = \lim_{z\to1}\frac{z^2(z - a)}{(z - b)(z - c)} = \frac{1 - a}{(1 - b)(1 - c)}$$

Partial fractions would give a step plus $b^k$ and $c^k$ terms, so the limit exists, and the result is valid, only if $|b| < 1$ and $|c| < 1$.

**Problems.**

- (a) $F(z) = \dfrac{z}{z^2 - 1.2z + 0.2} = \dfrac{z}{(z - 1)(z - 0.2)}$. Poles at 1 and 0.2, so the limit exists: $f(\infty) = \dfrac{1}{1 - 0.2} = 1.25$.
- (b) $F(z) = \dfrac{z}{z^2 + 0.3z + 2}$. The poles $z = -0.15 \pm j1.406$ have $|z| = \sqrt2 > 1$, so $f(k)$ is a growing oscillation with no final value. Applying the formula blindly gives 0, which is wrong.

### Initial value theorem

$$f(0) = \lim_{z\to\infty}F(z)$$

**Proof.** $F(z) = f(0) + f(1)z^{-1} + f(2)z^{-2} + \cdots$, and every term except $f(0)$ vanishes as $z \to \infty$. Unlike the final value theorem, it needs no stability condition. The next sample follows in the same way:

$$f(1) = \lim_{z\to\infty}z\left[F(z) - f(0)\right]$$

**Quick checks on an inversion.**

1. $\dfrac{z}{z - e^{-aT}}$: $f(0) = 1$.
2. Example 4b, $F(z) = \dfrac{z + 1}{z^2 + 0.3z + 0.02}$: $f(0) = 0$ and $f(1) = \lim zF(z) = 1$. These match $50\delta(k) - 90(-0.1)^k + 40(-0.2)^k$: $50 - 90 + 40 = 0$ and $9 - 8 = 1$ ✓.
3. Example 7: $f(0) = 0$, $f(1) = 1$ and $f(\infty) = 0$, matching long division (0, 1, 2.5, …) and the decay to 0 ✓.

> **Notes on Lecture Notes 1.**
> - One slide repeats the real-pole example (poles at 0, −0.1, −0.2) under the heading "complex conjugate and simple real roots". The complex-pole method and its example follow on the next slides; here they are Example 7.
> - The slides set Examples 4 and 5 of the properties (the sampled exponential and $\mathcal{Z}\{k\}$) without solutions. They are worked in Chapter 3.
