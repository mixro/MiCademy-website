Exercises from the 2026/27 Lecture 2 (modelling of digital control systems) and Lecture 3 (state-space models), taken from Fadali and Visioli, chapters 3 and 7. The lectures give only the final answers. Here each one is worked in full, and every number was recomputed.

## L2 Q1 ZOH magnitude and phase
Find the magnitude and phase at $\omega = 1$ rad/s of a zero-order hold with $T = 0.1$ s.

::: answer
$$G_{ZOH}(j\omega) = Te^{-j\omega T/2}\,\frac{\sin(\omega T/2)}{\omega T/2}$$

With $\omega T/2 = 0.05$ rad:

- **Magnitude:** $0.1 \times \dfrac{\sin0.05}{0.05} = 0.1 \times 0.99958 = 0.09996$.
- **Phase:** $-0.05$ rad $= -2.86°$.

At a frequency far below $\omega_s = 62.8$ rad/s the hold is almost a pure gain $T$ with a delay of $T/2$.
:::

## L2 Q2 Point mass
A point mass $m$ has a force input and a displacement output. Find $G(s)$ and $G_{ZAS}(z)$.

::: answer
$m\ddot y = f$ gives $G(s) = \dfrac{1}{ms^2}$, so $\dfrac{G(s)}{s} = \dfrac{1}{ms^3}$.

From the table, $\dfrac{1}{s^3}$ (that is, $t^2/2$) transforms to $\dfrac{T^2z(z + 1)}{2(z - 1)^3}$. Then

$$\begin{aligned}G_{ZAS}(z) &= \frac{z - 1}{z}\cdot\frac{T^2z(z + 1)}{2m(z - 1)^3} \\ &= \frac{T^2(z + 1)}{2m(z - 1)^2}\end{aligned}$$

The two analog poles at $s = 0$ map to two poles at $z = 1$. The zero at $-1$ is created by the hold.
:::

## L2 Q3 Cascade with and without a sampler
For $H_1(s) = \dfrac{1}{s + 6}$ and $H_2(s) = \dfrac{10}{s + 1}$ with a sampled input, find the sampled impulse response and the z-transfer function when the blocks are (a) directly connected, (b) separated by a sampler.

::: answer
**(a) Directly connected.** Multiply first:

$$\begin{aligned}H(s) &= \frac{10}{(s + 1)(s + 6)} \\ &= \frac{2}{s + 1} - \frac{2}{s + 6}\end{aligned}$$

$$h(kT) = 2\left(e^{-kT} - e^{-6kT}\right)$$

$$\begin{aligned}H(z) &= \frac{2z}{z - e^{-T}} - \frac{2z}{z - e^{-6T}} \\ &= \frac{2(e^{-T} - e^{-6T})z}{(z - e^{-T})(z - e^{-6T})}\end{aligned}$$

**(b) Separated by a sampler.** Transform first, then multiply:

$$H(z) = \frac{z}{z - e^{-6T}}\cdot\frac{10z}{z - e^{-T}}$$

Expanding $H(z)/z$ in partial fractions gives

$$h(kT) = \frac{10\left(e^{-(k+1)T} - e^{-6(k+1)T}\right)}{e^{-T} - e^{-6T}}$$

Check at $k = 0$: (a) gives 0 and (b) gives 10. In (b), the first sample passes through both blocks at once.
:::

## L2 Q4 First-order lag with a whole-period delay
Find $G_{ZAS}(z)$ for $G(s) = \dfrac{Ke^{-T_ds}}{\tau s + 1}$ when $T_d = lT$.

::: answer
The delay is exactly $l$ periods, so $m = 0$ and it only multiplies the undelayed result by $z^{-l}$:

$$G_{ZAS}(z) = \frac{K(1 - e^{-T/\tau})}{z^l(z - e^{-T/\tau})}$$

The delay adds $l$ poles at $z = 0$.
:::

## L2 Q5 Error constants
With unity feedback, find $K_p$, $K_v$ and the steady-state errors for a unit step and a unit ramp:

(i) $G(z) = \dfrac{0.4(z + 0.2)}{(z - 1)(z - 0.1)}$; (ii) $G(z) = \dfrac{0.5(z + 0.2)}{(z - 0.1)(z - 0.8)}$.

::: answer
**(i)** One pole at $z = 1$: **type 1**.

- $K_p = \infty$, so $e_{step} = 0$.
- $K_v = \dfrac1T\cdot\dfrac{0.4(1.2)}{0.9} = \dfrac{0.533}{T}$, so $e_{ramp} = 1.875T$.

**(ii)** No pole at $z = 1$: **type 0**.

- $K_p = \dfrac{0.5(1.2)}{(0.9)(0.2)} = 3.333$, so $e_{step} = \dfrac{1}{1 + 3.333} = 0.2308$.
- $K_v = 0$, so $e_{ramp} = \infty$.

**Are the loops stable?** The answers mean nothing otherwise. The characteristic polynomials are (i) $z^2 - 0.7z + 0.18$ and (ii) $z^2 - 0.4z + 0.18$. Both have complex poles with $|z| = \sqrt{0.18} = 0.424 < 1$ ✓.
:::

## L2 Q6 Plant with an integrator and a zero
For $G(s) = \dfrac{10(s + 2)}{s(s + 5)}$ and $T = 0.05$ s, find $G_{ZAS}(z)$ and compare its poles with $e^{pT}$. (The lecture asks for MATLAB's `c2d`; the hand working is shown too.)

::: answer
$$\begin{aligned}\frac{G(s)}{s} &= \frac{10(s + 2)}{s^2(s + 5)} \\ &= \frac{4}{s^2} + \frac{1.2}{s} - \frac{1.2}{s + 5}\end{aligned}$$

$$G_{ZAS}(z) = \frac{4T}{z - 1} + 1.2 - \frac{1.2(z - 1)}{z - e^{-0.25}}$$

With $4T = 0.2$ and $e^{-0.25} = 0.7788$:

$$G_{ZAS}(z) = \frac{0.4654z - 0.4212}{(z - 1)(z - 0.7788)}$$

The poles are $1 = e^{0}$ and $0.7788 = e^{-5T}$: the analog poles 0 and −5 mapped by $z = e^{pT}$. The zero is at $0.905$; it is close to $e^{-2T} = 0.9048$ here, but zeros do not follow that rule in general.

```matlab
c2d(tf([10 20], [1 5 0]), 0.05, 'zoh')
```
:::

## L3 Q1 Diagonal state matrix
$A = \text{diag}\{-3, -5, -7\}$ and $b = [0\;\;0\;\;1]^T$. Find $e^{At}$, and $A_d$ and $B_d$ in terms of $T$.

::: answer
The exponential of a diagonal matrix is taken entry by entry:

$$\begin{gathered}e^{At} = \text{diag}\{e^{-3t}, e^{-5t}, e^{-7t}\} \\ A_d = \text{diag}\{e^{-3T}, e^{-5T}, e^{-7T}\}\end{gathered}$$

Only the third state has an input:

$$\begin{aligned}B_d &= \int_0^Te^{A\lambda}b\,d\lambda \\ &= \begin{bmatrix}0 & 0 & \dfrac{1 - e^{-7T}}{7}\end{bmatrix}^T\end{aligned}$$

The first two modes are never excited by the input: they are input-decoupled.
:::

## L3 Q2 Powers of the state matrix and G(z)
For $x(k + 1) = \begin{bmatrix}0 & 1\\-0.16 & -1\end{bmatrix}x(k) + \begin{bmatrix}0\\1\end{bmatrix}u(k)$ and $y = x_1$, find the eigenvalues, $A_d^k$ and $G(z)$.

::: answer
**Eigenvalues:** $z^2 + z + 0.16 = (z + 0.2)(z + 0.8)$, so $\lambda = -0.2, -0.8$.

**Constituent matrices:**

$$\begin{aligned}Z_1 &= \frac{A_d + 0.8I}{-0.2 + 0.8} \\ &= \frac13\begin{bmatrix}4 & 5\\-0.8 & -1\end{bmatrix}\end{aligned}$$

$$\begin{aligned}Z_2 &= \frac{A_d + 0.2I}{-0.8 + 0.2} \\ &= \frac13\begin{bmatrix}-1 & -5\\0.8 & 4\end{bmatrix}\end{aligned}$$

Check: $Z_1 + Z_2 = I$ ✓. So $A_d^k = Z_1(-0.2)^k + Z_2(-0.8)^k$.

**Transfer function:**

$$G(z) = \frac{1}{z^2 + z + 0.16}$$

The matrix is in companion form, so the last row holds the negated denominator coefficients.
:::

## L3 Q3 Point mass with new states
A point mass has $m = 1$. Use the new states $z_1 = y$ and $z_2 = y + \dot y$. Find $(\bar A, \bar B, \bar C)$ and check the eigenvalues.

::: answer
From $\dot y = z_2 - z_1$ and $\ddot y = u$:

- $\dot z_1 = \dot y = -z_1 + z_2$;
- $\dot z_2 = \dot y + \ddot y = -z_1 + z_2 + u$.

$$\begin{gathered}\bar A = \begin{bmatrix}-1 & 1\\-1 & 1\end{bmatrix}, \quad \bar B = \begin{bmatrix}0\\1\end{bmatrix} \\ \bar C = \begin{bmatrix}1 & 0\end{bmatrix}\end{gathered}$$

**Eigenvalues:** $\det(\lambda I - \bar A) = (\lambda + 1)(\lambda - 1) + 1 = \lambda^2$. Both are 0, the same as for the original states $y$ and $\dot y$ ✓.
:::

## L3 Q4 Discretise with the real form
Discretise $A = \begin{bmatrix}0 & 1\\-10 & -2\end{bmatrix}$, $B = \begin{bmatrix}0\\1\end{bmatrix}$ with $T = 0.05$ s, using the real form for $\lambda = -1 \pm j3$.

::: answer
$\sigma = -1$, $\omega_d = 3$, $\omega_dT = 0.15$ and $e^{-0.05} = 0.9512$:

$$\begin{aligned}A_d &= e^{-0.05}\Big(\cos0.15\;I \\ &\qquad + \frac{\sin0.15}{3}\begin{bmatrix}1 & 1\\-10 & -1\end{bmatrix}\Big) \\ &= \begin{bmatrix}0.9879 & 0.0474\\-0.4738 & 0.8932\end{bmatrix}\end{aligned}$$

$$B_d = A^{-1}(A_d - I)B = \begin{bmatrix}0.0012\\0.0474\end{bmatrix}$$

Check: the determinant of $A_d$ is $e^{2\sigma T} = e^{-0.1} = 0.9048$ ✓.
:::

## L3 Q5 DC gain of the MIMO motor
For the MIMO motor of Chapter 12, Example 6, show that $G(1) = G_c(0)$ and explain each entry.

::: answer
**Why it holds.** At $z = 1$, using $B_d = A^{-1}(A_d - I)B$ and the fact that $A^{-1}$ commutes with $A_d$:

$$\begin{aligned}G(1) &= C(I - A_d)^{-1}B_d \\ &= C(I - A_d)^{-1}(A_d - I)A^{-1}B \\ &= -CA^{-1}B = G_c(0)\end{aligned}$$

**With the numbers:**

$$\begin{aligned}-A^{-1}B &= \begin{bmatrix}1.1 & 0.1\\-1 & 0\end{bmatrix}\begin{bmatrix}0 & -1\\10 & 0\end{bmatrix} \\ &= \begin{bmatrix}1 & -1.1\\0 & 1\end{bmatrix}\end{aligned}$$

| Entry | Meaning in steady state |
|---|---|
| $G_{11} = 1$ | At no load, 1 V gives 1 rad/s |
| $G_{12} = -1.1$ | 1 N m of load costs 1.1 rad/s of speed |
| $G_{21} = 0$ | The no-load current is 0 |
| $G_{22} = 1$ | 1 N m of load needs 1 A |
:::

## L3 Q6 Underwater vehicle (MATLAB)
Discretise the autonomous underwater vehicle (AUV) model with $T = 50$ ms. The outputs are the sway speed and the yaw angle.

::: answer
The slide does not print the matrices, which come from the textbook problem (7.14). The values below reproduce the lecture's answer. The states are the sway speed, the yaw rate and the yaw angle:

$$\small \begin{gathered}A = \begin{bmatrix}-0.14 & -0.69 & 0\\-0.19 & -0.048 & 0\\0 & 1 & 0\end{bmatrix} \\ B = \begin{bmatrix}0.056\\-0.23\\0\end{bmatrix} \\ C = \begin{bmatrix}1 & 0 & 0\\0 & 0 & 1\end{bmatrix}\end{gathered}$$

```matlab
A = [-0.14 -0.69 0; -0.19 -0.048 0; 0 1 0];
B = [0.056; -0.23; 0];
C = [1 0 0; 0 0 1];
sysd = c2d(ss(A, B, C, 0), 0.05)
```

$$\small A_d = \begin{bmatrix}0.9932 & -0.0343 & 0\\-0.0095 & 0.9978 & 0\\-0.0002 & 0.0499 & 1\end{bmatrix}$$

$$B_d = \begin{bmatrix}0.0030\\-0.0115\\-0.0003\end{bmatrix}$$

$A$ is singular, because the yaw angle is an integrator, so $B_d = A^{-1}(A_d - I)B$ cannot be used here. `c2d` still works.

The eigenvalues of $A_d$ are 1, 0.9773 and **1.0136**. The last is outside the unit circle: the vehicle is unstable without a controller, just as the continuous model is (an eigenvalue at $+0.27$).
:::
