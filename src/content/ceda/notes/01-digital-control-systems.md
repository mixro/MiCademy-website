# Digital control systems

*Lecture 1 · EEU 08101 Control Engineering Digital Analysis*

**What this module covers:**

- the idea of a discrete-time (digital) control system;
- sampling, quantisation and coding;
- modelling with difference equations and the z-transform;
- block diagrams of sampled-data systems;
- stability in the z-plane;
- the design of digital controllers.

The prerequisite is *Analogue Analysis and Design*. Chapters 9 and 10 summarise the parts of it that this module builds on.

## What a digital control system is

A **digital (discrete-time) control system** is a feedback control system in which the signals are **measured, processed and generated at discrete instants of time**.

1. An **analog-to-digital converter (ADC)** turns the continuous signals into numbers.
2. A **digital controller** (a microprocessor, DSP or PLC) processes the numbers.
3. A **digital-to-analog converter (DAC)** turns the controller's output back into an analog signal for the plant.

*Analogy:* a digital camera takes snapshots at a fixed rate (frames per second). In the same way, a digital controller samples the system variables at fixed intervals and computes a control action from each sample.

**Examples:**

- the speed control of a motor with a digital PID controller;
- industrial process control with programmable logic controllers (PLCs);
- a **closed-loop drug delivery system**, where a computer measures a patient's response (blood pressure, say) and adjusts the infusion rate;
- the **control of a robotic manipulator**, where each joint's position is sampled and its motor drive updated every sampling period.

The terms *sampled-data system*, *discrete-time system* and *digital control system* are used loosely, often interchangeably. All of them mean a system in which some signal is sampled or digital.

## Structure

<figure class="fig"><svg viewBox="0 0 610 235" role="img" aria-label="Digital control system: the error is sampled by an ADC, processed by a digital controller and returned to the plant through a DAC."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><text x="28" y="85" text-anchor="middle" class="d-t b">r</text><line x1="38" y1="80" x2="64" y2="80" class="d-ax"  marker-end="url(#ah)"/><circle cx="78" cy="80" r="14" class="d-box"/><line x1="68.2" y1="70.2" x2="87.8" y2="89.8" class="d-ax" /><line x1="68.2" y1="89.8" x2="87.8" y2="70.2" class="d-ax" /><text x="66" y="64" text-anchor="middle" class="d-t s">+</text><text x="70" y="110" text-anchor="middle" class="d-t s">−</text><line x1="92" y1="80" x2="112" y2="80" class="d-ax"  marker-end="url(#ah)"/><rect x="112" y="56" width="70" height="48" rx="10" class="d-box c"/><text x="147.0" y="85.0" text-anchor="middle" class="d-t b">ADC</text><line x1="182" y1="80" x2="206" y2="80" class="d-ax"  marker-end="url(#ah)"/><rect x="206" y="56" width="120" height="48" rx="10" class="d-box a"/><text x="266.0" y="85.0" text-anchor="middle" class="d-t b">Controller</text><line x1="326" y1="80" x2="350" y2="80" class="d-ax"  marker-end="url(#ah)"/><rect x="350" y="56" width="70" height="48" rx="10" class="d-box c"/><text x="385.0" y="85.0" text-anchor="middle" class="d-t b">DAC</text><line x1="420" y1="80" x2="444" y2="80" class="d-ax"  marker-end="url(#ah)"/><rect x="444" y="56" width="90" height="48" rx="10" class="d-box b"/><text x="489.0" y="85.0" text-anchor="middle" class="d-t b">Plant</text><line x1="534" y1="80" x2="575" y2="80" class="d-ax" /><line x1="575" y1="80" x2="596" y2="80" class="d-ax"  marker-end="url(#ah)"/><text x="588" y="70" text-anchor="middle" class="d-t b">y</text><circle cx="560" cy="80" r="3.5" class="d-dot"/><line x1="560" y1="80" x2="560" y2="170" class="d-ax" /><line x1="560" y1="170" x2="78" y2="170" class="d-ax" /><line x1="78" y1="170" x2="78" y2="94" class="d-ax"  marker-end="url(#ah)"/><rect x="270" y="148" width="110" height="44" rx="10" class="d-box"/><text x="325.0" y="175.0" text-anchor="middle" class="d-t b">Sensor</text><text x="196" y="46" text-anchor="middle" class="d-t s m">e(kT)</text><text x="338" y="46" text-anchor="middle" class="d-t s m">u(kT)</text><text x="432" y="46" text-anchor="middle" class="d-t s m">u(t)</text><text x="160" y="222" text-anchor="middle" class="d-t s a">digital (numbers at t = kT)</text><line x1="112" y1="210" x2="420" y2="210" class="d-a" /><text x="500" y="222" text-anchor="middle" class="d-t s r">continuous</text><line x1="444" y1="210" x2="560" y2="210" class="d-r" /></svg><figcaption>Structure of a digital control system. The ADC turns the measured error into numbers at the sampling instants t = kT, the controller computes u(kT), and the DAC (with its hold) gives the plant a continuous signal again.</figcaption></figure>

| Block | Job |
|---|---|
| **ADC** | Converts the physical (measured) signal into digital form |
| **Digital controller** | Implements the control law, e.g. a digital PID |
| **DAC** | Converts the controller output back into an analog signal |
| **Plant** | The physical system being controlled, e.g. a motor |

All the numbers enter and leave the computer at the same fixed **sampling period** $T$. So the reference and the controller signals are sequences $r(kT)$, $e(kT)$, $u(kT)$, while the plant input $u(t)$ and output $y(t)$ are continuous functions of time.

## Advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| **Lower cost:** the control law is software, not analog components, and processors keep getting cheaper | **Limited by the sampling frequency:** changes faster than the sampling can follow are missed |
| **Flexibility:** the controller is changed by reprogramming the firmware or software, not rewiring | **Needs an ADC and a DAC** |
| **Accuracy:** values are held as 1s and 0s, typically with 12 bits or more | **Computational delay:** the time to compute $u(kT)$ can degrade performance |
| **Negligible implementation error:** the control law is additions and multiplications, not resistor and capacitor values that drift | |
| **Speed:** modern processors compute the control law well within a sampling period | |

## Inside the ADC

The ADC performs three processes in turn:

1. **Sampling:** it reads the signal at the instants $t = kT$.
2. **Quantisation:** it rounds each sample to the nearest of a finite set of levels.
3. **Encoding:** it writes each level as a binary word.

The next chapter treats each of them.

## The discrete-time system

The digital controller is a **discrete-time system**: its signals can change value only at the sampling instants. In this module the systems are **linear time-invariant (LTI)**:

- **Linear:** superposition and homogeneity hold. If $e_1 \to x_1$ and $e_2 \to x_2$, then $a_1e_1 + a_2e_2 \to a_1x_1 + a_2x_2$.
- **Time-invariant:** the parameters do not change with time, so a delayed input gives the same output, delayed.

An LTI discrete-time system is described by a **difference equation**, the discrete counterpart of a differential equation:

$$\small \begin{aligned}x(k) &= b_ne(k) + b_{n-1}e(k - 1) \\ &\quad + \cdots + b_0e(k - n) \\ &\quad - a_{n-1}x(k - 1) - \cdots - a_0x(k - n)\end{aligned}$$

Here $e(k)$ is the input sequence and $x(k)$ the output sequence. $x(k)$ is short for $x(kT)$; the $T$ is usually dropped. The output now depends on the present and past inputs and on past outputs. The z-transform (Chapter 3) turns such an equation into an algebraic transfer function, just as the Laplace transform does for differential equations.

*Example:* $y(k) = 0.5y(k - 1) + x(k)$ is a first-order system. Each output is half the previous one plus the new input.

**Notation.** Signals exist only at the sampling instants $t = kT_s$, where $T_s$ (often just $T$) is the **sampling period** and $k = 0, 1, 2, \ldots$ the **sample number**. $x(kT_s)$ is written $x(k)$ for short. Typically the plant is analog and the control is **piecewise constant**: held over each sampling period and updated at $t = kT_s$ (the zero-order hold of Chapter 5).

## From an analog plant to a discrete-time model

An analog plant driven by a piecewise-constant input has an **exact** discrete-time model: solve its differential equation over one sampling period, from $t = kT$ to $(k + 1)T$, with the input held constant.

**Example: tank level.** Keep the level of a tank at $H$ by adjusting the inflow around $Q$. Find a discrete-time model with the piecewise-constant inflow perturbation $q_i$ as input and the level perturbation $h$ as output.

<figure class="fig"><svg viewBox="0 0 600 245" role="img" aria-label="A tank of area C with inflow qi plus Q at the top and outflow qo plus Q through a valve R at the bottom; the level is H plus h."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><rect x="200" y="95" width="180" height="125" class="d-box a"/><polyline points="200,40 200,220 380,220 380,40" class="d-ax" style="stroke-width:2.6"/><line x1="290.0" y1="20.0" x2="290.0" y2="88.0" class="d-a w" marker-end="url(#ah)"/><text x="300.0" y="32.0" text-anchor="start" class="d-t s a">q<tspan baseline-shift="sub" font-size="10">i</tspan> + Q</text><text x="212.0" y="118.0" text-anchor="start" class="d-t b">C</text><line x1="170.0" y1="95.0" x2="170.0" y2="220.0" class="d-ax" marker-end="url(#ah)"/><line x1="170.0" y1="220.0" x2="170.0" y2="95.0" class="d-ax" marker-end="url(#ah)"/><text x="160.0" y="162.0" text-anchor="end" class="d-t s">H + h</text><line x1="380.0" y1="205.0" x2="470.0" y2="205.0" class="d-a w" marker-end="url(#ah)"/><path d="M400 196 L400 214 L420 205 Z M440 196 L440 214 L420 205 Z" class="d-fill"/><text x="420.0" y="188.0" text-anchor="middle" class="d-t s b2">R</text><text x="420.0" y="234.0" text-anchor="middle" class="d-t s a">q<tspan baseline-shift="sub" font-size="10">o</tspan> + Q</text></svg><figcaption>The level-control tank. The inflow perturbation q<sub>i</sub> is the control input, held constant over each sampling period; the outflow valve behaves like a resistor R, so h = Rq<sub>o</sub>.</figcaption></figure>

**Valve.** Linearised about the operating point, the outflow valve behaves like a resistor: $h = Rq_o$.

**Volume balance.** With $C$ the tank area (the fluid capacitance):

$$C\frac{d(h + H)}{dt} = (q_i + Q) - (q_o + Q)$$

**Substitute** $q_o = h/R$. The constants $H$ and $Q$ drop out:

$$\frac{dh}{dt} + \frac{h}{\tau} = \frac{q_i}{C}, \qquad \tau = RC$$

$\tau = RC$ is the fluid time constant of the tank.

**Solve over one sampling period.** The solution of the analog model from $t_0$ is

$$\begin{aligned}h(t) &= e^{-(t - t_0)/\tau}h(t_0) \\ &\quad + \frac1C\int_{t_0}^{t}e^{-(t - \lambda)/\tau}q_i(\lambda)\,d\lambda\end{aligned}$$

The inflow is piecewise constant, $q_i(t) = q_i(k)$ for $kT \le t < (k + 1)T$. Take $t_0 = kT$ and $t = (k + 1)T$; $q_i(k)$ comes out of the integral, and

$$\begin{gathered}\int_{kT}^{(k + 1)T}e^{-[(k + 1)T - \lambda]/\tau}\,d\lambda = \tau\left(1 - e^{-T/\tau}\right), \\ \frac{\tau}{C} = R\end{gathered}$$

So the **discrete-time model** is

$$\boxed{\begin{aligned}h(k + 1) &= e^{-T/\tau}h(k) \\ &\quad + R\left[1 - e^{-T/\tau}\right]q_i(k)\end{aligned}}$$

for $k = 0, 1, 2, \ldots$ It is a first-order difference equation, and it is LTI because the analog plant is LTI.

*Numbers:* with $R = 1$, $\tau = 1$ s and $T = 0.5$ s, $e^{-0.5} = 0.6065$, so $h(k + 1) = 0.6065h(k) + 0.3935q_i(k)$. A unit step in $q_i$ from $h(0) = 0$ gives 0, 0.3935, 0.6321, 0.7769, 0.8647, …, which are exactly $1 - e^{-0.5k}$.

<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="Unit step in qi with R = 1, tau = 1 s, T = 0.5 s: the samples of the difference equation lie exactly on the analog response."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="60.0" y1="200.0" x2="585.0" y2="200.0" class="d-ax" marker-end="url(#ah)"/><line x1="60.0" y1="205.0" x2="60.0" y2="15.0" class="d-ax" marker-end="url(#ah)"/><line x1="60.0" y1="120.0" x2="560.0" y2="120.0" class="d-mut2"/><text x="52.0" y="124.0" text-anchor="end" class="d-t s m">0.5</text><line x1="60.0" y1="40.0" x2="560.0" y2="40.0" class="d-mut2"/><text x="52.0" y="44.0" text-anchor="end" class="d-t s m">1</text><text x="160.0" y="218.0" text-anchor="middle" class="d-t s m">1</text><text x="260.0" y="218.0" text-anchor="middle" class="d-t s m">2</text><text x="360.0" y="218.0" text-anchor="middle" class="d-t s m">3</text><text x="460.0" y="218.0" text-anchor="middle" class="d-t s m">4</text><text x="560.0" y="218.0" text-anchor="middle" class="d-t s m">5</text><text x="585.0" y="192.0" text-anchor="end" class="d-t s">t (s)</text><text x="68.0" y="22.0" text-anchor="start" class="d-t b">h</text><polyline points="60.0,200.0 65.0,192.2 70.0,184.8 75.0,177.7 80.0,171.0 85.0,164.6 90.0,158.5 95.0,152.8 100.0,147.3 105.0,142.0 110.0,137.0 115.0,132.3 120.0,127.8 125.0,123.5 130.0,119.5 135.0,115.6 140.0,111.9 145.0,108.4 150.0,105.1 155.0,101.9 160.0,98.9 165.0,96.0 170.0,93.3 175.0,90.7 180.0,88.2 185.0,85.8 190.0,83.6 195.0,81.5 200.0,79.5 205.0,77.5 210.0,75.7 215.0,74.0 220.0,72.3 225.0,70.7 230.0,69.2 235.0,67.8 240.0,66.4 245.0,65.2 250.0,63.9 255.0,62.8 260.0,61.7 265.0,60.6 270.0,59.6 275.0,58.6 280.0,57.7 285.0,56.9 290.0,56.0 295.0,55.3 300.0,54.5 305.0,53.8 310.0,53.1 315.0,52.5 320.0,51.9 325.0,51.3 330.0,50.8 335.0,50.2 340.0,49.7 345.0,49.3 350.0,48.8 355.0,48.4 360.0,48.0 365.0,47.6 370.0,47.2 375.0,46.9 380.0,46.5 385.0,46.2 390.0,45.9 395.0,45.6 400.0,45.3 405.0,45.1 410.0,44.8 415.0,44.6 420.0,44.4 425.0,44.2 430.0,44.0 435.0,43.8 440.0,43.6 445.0,43.4 450.0,43.2 455.0,43.1 460.0,42.9 465.0,42.8 470.0,42.7 475.0,42.5 480.0,42.4 485.0,42.3 490.0,42.2 495.0,42.1 500.0,42.0 505.0,41.9 510.0,41.8 515.0,41.7 520.0,41.6 525.0,41.5 530.0,41.5 535.0,41.4 540.0,41.3 545.0,41.3 550.0,41.2 555.0,41.1 560.0,41.1" class="d-a"/><circle cx="60.0" cy="200.0" r="4.5" class="d-dot"/><circle cx="110.0" cy="137.0" r="4.5" class="d-dot"/><circle cx="160.0" cy="98.9" r="4.5" class="d-dot"/><circle cx="210.0" cy="75.7" r="4.5" class="d-dot"/><circle cx="260.0" cy="61.7" r="4.5" class="d-dot"/><circle cx="310.0" cy="53.1" r="4.5" class="d-dot"/><circle cx="360.0" cy="48.0" r="4.5" class="d-dot"/><circle cx="410.0" cy="44.8" r="4.5" class="d-dot"/><circle cx="460.0" cy="42.9" r="4.5" class="d-dot"/><circle cx="510.0" cy="41.8" r="4.5" class="d-dot"/><circle cx="560.0" cy="41.1" r="4.5" class="d-dot"/><line x1="370.0" y1="108.0" x2="380.0" y2="108.0" class="d-a"/><text x="384.0" y="112.0" text-anchor="start" class="d-t s a">analog h(t)</text><circle cx="374.0" cy="128.8" r="4.5" class="d-dot"/><text x="384.0" y="132.8" text-anchor="start" class="d-t s">difference equation h(k)</text></svg><figcaption>Unit step in q<sub>i</sub> with R = 1, τ = 1 s and T = 0.5 s. The dots from h(k + 1) = 0.6065h(k) + 0.3935q<sub>i</sub>(k) lie exactly on the analog curve 1 − e<sup>−t</sup>: the model is exact at the sampling instants, not an approximation.</figcaption></figure>

## Classifying difference equations

In a difference equation time takes only the discrete values $k = 0, 1, 2, \ldots$ The general (possibly nonlinear) equation of **order $n$** is

$$\begin{aligned}y(k + n) = f\big[&y(k + n - 1), \ldots, y(k), \\ &u(k + n), \ldots, u(k)\big]\end{aligned}$$

The **order** is the difference between the highest and the lowest time arguments. The **linear** form is

$$\begin{aligned}&y(k + n) + a_{n-1}y(k + n - 1) + \cdots + a_0y(k) \\ &\quad = b_nu(k + n) + \cdots + b_0u(k)\end{aligned}$$

- **Linear time-invariant (LTI):** the coefficients $a_i$, $b_i$ are constants.
- **Linear time-varying:** some coefficient depends on $k$.
- **Homogeneous:** there is no forcing function, $u(k) = 0$.

This forward-shift form is the same equation as the delay form above, shifted by $n$ samples.

| Equation | Order | Type |
|---|---|---|
| $y(k + 2) + 0.8y(k + 1) + 0.07y(k) = u(k)$ | 2 | LTI, nonhomogeneous |
| $y(k + 4) + \sin(0.4k)\,y(k + 1) + 0.3y(k) = 0$ | 4 | Linear time-varying, homogeneous |
| $y(k + 1) = -0.1y^2(k)$ | 1 | Nonlinear ($y^2$), time-invariant, homogeneous |

A difference equation is solved by **recursion** (compute $y(k)$ sample by sample from the initial conditions) or with the **z-transform** (Chapter 3), which also gives a closed form.
