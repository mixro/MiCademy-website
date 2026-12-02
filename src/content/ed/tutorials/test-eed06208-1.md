**Electric Drives, EED 06208, Test I** (1 hour). Two questions on motor heating. The questions are retyped from the paper (the scan is under **Past papers**). This test came without a marking scheme, so the answers below were solved here and checked numerically. See *Heating, cooling and motor rating* for the theory.

Both questions use the heating equation for a motor that starts cold (at ambient temperature):

$$\theta = \theta_{ss}\left(1 - e^{-t/\tau}\right)$$

where $\theta$ is the temperature rise above ambient, $\theta_{ss}$ the final (steady-state) rise and $\tau$ the heating time constant.

## Q1 Final temperature rise on an intermittent load
The temperature rise of an electric motor is 50 °C after one hour and 60 °C after two hours. The motor current is 70 A. Determine approximately its final temperature rise when it works on a load cycle of 6 minutes working and 10 minutes rest with a current of 80 A. Neglect the effect of iron losses.

::: answer
**Step 1: time constant and final rise at 70 A.** Let $x = e^{-1/\tau}$ with $t$ in hours. Then

$$50 = \theta_{ss}(1 - x), \qquad 60 = \theta_{ss}(1 - x^2) = \theta_{ss}(1 - x)(1 + x)$$

Dividing the second by the first: $1 + x = 60/50 = 1.2$, so $x = 0.2$.

$$\theta_{ss} = \frac{50}{1 - 0.2} = 62.5\ \text{°C}, \qquad \tau = \frac{-1}{\ln 0.2} = 0.621\ \text{h} = 37.3\ \text{min}$$

**Step 2: final rise if 80 A flowed continuously.** With iron losses neglected, the losses are copper losses, proportional to $I^2$, and the final rise is proportional to the losses:

$$\theta_{ss,80} = 62.5\left(\frac{80}{70}\right)^2 = 81.6\ \text{°C}$$

**Step 3: the 6 min on, 10 min off cycle.** The cycle (16 min) is short compared with $\tau$ (37 min), so the temperature only ripples a little about a mean value. The mean rise follows the **average** loss over the cycle:

$$\theta_{final} \approx 81.6 \times \frac{6}{6 + 10} = \boxed{30.6\ \text{°C}}$$

**Check with the exact cycle** (taking the cooling time constant equal to the heating one). In the steady cycle the rise climbs to $\theta_{max}$ during the 6 min on and falls to $\theta_{min}$ during the 10 min off:

$$\theta_{max} = \theta_{ss,80}\,\frac{1 - e^{-6/37.3}}{1 - e^{-16/37.3}} = 81.6 \times \frac{0.1487}{0.3490} = 34.8\ \text{°C}, \qquad \theta_{min} = 34.8\,e^{-10/37.3} = 26.6\ \text{°C}$$

So the rise swings between about 27 °C and 35 °C, around the 30.6 °C mean. A motor at rest cools more slowly ($\tau' > \tau$), which would push these figures up a little.
:::

## Q2 Heating time constant and final rise
At the beginning of loading, the temperature of an electric motor is 30 °C. After 2 hours on full load its temperature is 60 °C, and after 4 hours it is 80 °C. Calculate:
- a. the heating time constant
- b. the maximum final temperature rise with full load on the motor
- c. the time it takes after starting for the motor to reach 3/4 of its final steady [temperature]

*The paper stops at "final steady"; the missing word is most likely "temperature rise". Both readings are solved below.*

::: answer
Take 30 °C as the ambient (the motor starts cold). The temperature **rises** are then 30 °C at 2 h and 50 °C at 4 h. The readings are 2 h apart, so let $x = e^{-2/\tau}$:

$$30 = \theta_{ss}(1 - x), \qquad 50 = \theta_{ss}(1 - x^2) = \theta_{ss}(1 - x)(1 + x)$$

so $1 + x = 50/30$ and $x = 2/3$.

**a. Heating time constant**

$$\tau = \frac{2}{\ln(3/2)} = \boxed{4.93\ \text{h}}$$

**b. Final temperature rise**

$$\theta_{ss} = \frac{30}{1 - 2/3} = \boxed{90\ \text{°C}}$$

The final temperature is therefore $30 + 90 = 120$ °C.

**c. Time to reach 3/4 of the final rise**

$$1 - e^{-t/\tau} = 0.75 \;\Rightarrow\; t = \tau\ln 4 = 4.93 \times 1.386 = \boxed{6.84\ \text{h}}$$

At that moment the rise is $0.75 \times 90 = 67.5$ °C, so the motor is at 97.5 °C.

*If the question means 3/4 of the final temperature (0.75 × 120 = 90 °C, a rise of 60 °C):* $1 - e^{-t/\tau} = 2/3$, so $t = \tau\ln 3 = 5.42$ h. State which reading you use.

<figure class="fig"><svg viewBox="0 0 580 290" role="img" aria-label="Heating curve of the motor in Test I question 2"><defs><marker id="ahx" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="60" y1="260" x2="570" y2="260" class="d-ax" marker-end="url(#ahx)"/><line x1="60" y1="260" x2="60" y2="30" class="d-ax" marker-end="url(#ahx)"/><text x="570" y="250" text-anchor="end" class="d-t s m">time t (h)</text><text x="52" y="34" text-anchor="end" class="d-t s">°C</text><line x1="60" y1="260" x2="60" y2="264" class="d-ax"/><text x="60" y="278" text-anchor="middle" class="d-t s m">0</text><line x1="120" y1="260" x2="120" y2="264" class="d-ax"/><text x="120" y="278" text-anchor="middle" class="d-t s m">2</text><line x1="180" y1="260" x2="180" y2="264" class="d-ax"/><text x="180" y="278" text-anchor="middle" class="d-t s m">4</text><line x1="240" y1="260" x2="240" y2="264" class="d-ax"/><text x="240" y="278" text-anchor="middle" class="d-t s m">6</text><line x1="300" y1="260" x2="300" y2="264" class="d-ax"/><text x="300" y="278" text-anchor="middle" class="d-t s m">8</text><line x1="360" y1="260" x2="360" y2="264" class="d-ax"/><text x="360" y="278" text-anchor="middle" class="d-t s m">10</text><line x1="420" y1="260" x2="420" y2="264" class="d-ax"/><text x="420" y="278" text-anchor="middle" class="d-t s m">12</text><line x1="480" y1="260" x2="480" y2="264" class="d-ax"/><text x="480" y="278" text-anchor="middle" class="d-t s m">14</text><line x1="540" y1="260" x2="540" y2="264" class="d-ax"/><text x="540" y="278" text-anchor="middle" class="d-t s m">16</text><line x1="56" y1="242" x2="60" y2="242" class="d-ax"/><text x="52" y="246" text-anchor="end" class="d-t s m">30</text><line x1="56" y1="188" x2="60" y2="188" class="d-ax"/><text x="52" y="192" text-anchor="end" class="d-t s m">60</text><line x1="56" y1="134" x2="60" y2="134" class="d-ax"/><text x="52" y="138" text-anchor="end" class="d-t s m">90</text><line x1="56" y1="80" x2="60" y2="80" class="d-ax"/><text x="52" y="84" text-anchor="end" class="d-t s m">120</text><line x1="60" y1="80" x2="555" y2="80" class="d-mut"/><text x="555" y="72" text-anchor="end" class="d-t s m">final 120 °C (rise 90 °C)</text><path d="M60 242 L67.5 234 L75 226.4 L82.5 219.1 L90 212.3 L97.5 205.7 L105 199.5 L112.5 193.6 L120 188 L127.5 182.7 L135 177.6 L142.5 172.8 L150 168.2 L157.5 163.8 L165 159.7 L172.5 155.7 L180 152 L187.5 148.4 L195 145.1 L202.5 141.8 L210 138.8 L217.5 135.9 L225 133.1 L232.5 130.5 L240 128 L247.5 125.6 L255 123.4 L262.5 121.2 L270 119.2 L277.5 117.3 L285 115.4 L292.5 113.7 L300 112 L307.5 110.4 L315 108.9 L322.5 107.5 L330 106.1 L337.5 104.8 L345 103.6 L352.5 102.4 L360 101.3 L367.5 100.3 L375 99.3 L382.5 98.3 L390 97.4 L397.5 96.6 L405 95.7 L412.5 95 L420 94.2 L427.5 93.5 L435 92.9 L442.5 92.2 L450 91.6 L457.5 91 L465 90.5 L472.5 90 L480 89.5 L487.5 89 L495 88.6 L502.5 88.1 L510 87.7 L517.5 87.4 L525 87 L532.5 86.6 L540 86.3 L547.5 86 L555 85.7" class="d-a w" fill="none"/><circle cx="120" cy="188" r="4.5" class="d-dot"/><text x="128" y="204" text-anchor="start" class="d-t s">2 h, 60 °C</text><circle cx="180" cy="152" r="4.5" class="d-dot"/><text x="188" y="168" text-anchor="start" class="d-t s">4 h, 80 °C</text><line x1="265.1" y1="260" x2="265.1" y2="120.5" class="d-mut"/><circle cx="265.1" cy="120.5" r="4.5" class="d-dot"/><text x="273.1" y="138.5" text-anchor="start" class="d-t s b">3/4 of the rise: 6.84 h, 97.5 °C</text></svg><figcaption>Heating curve for Q2. The two readings fix τ = 4.93 h and a final rise of 90 °C; the curve reaches 3/4 of that rise after 6.84 h.</figcaption></figure>
:::
