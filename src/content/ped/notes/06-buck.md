# DC–DC converters: the buck converter

*Lecture 2 · EEU 08104 Power Electronics Design*

A **DC–DC converter** converts power directly from DC to DC. It is also called a **chopper**, and can be thought of as the DC equivalent of an AC transformer with a continuously variable turns ratio: it can step a DC voltage down or up. The basic types are the **buck**, **boost**, **buck-boost** and **Ćuk** converters.

## Circuit and modes

A **buck converter** gives an output voltage **lower** than the input.

<figure class="fig"><svg viewBox="0 0 600 250" role="img" aria-label="Buck converter: switch S, freewheeling diode D, inductor L, capacitor C and load R."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="70" y1="60" x2="70" y2="118.0" class="d-ax" /><line x1="70" y1="162.0" x2="70" y2="220" class="d-ax" /><circle cx="70" cy="140.0" r="22" class="d-box"/><text x="70" y="134.0" text-anchor="middle" class="d-t s">+</text><text x="70" y="154.0" text-anchor="middle" class="d-t s">−</text><text x="38" y="145.0" text-anchor="end" class="d-t b">E</text><line x1="70" y1="60" x2="110" y2="60" class="d-ax" /><line x1="110" y1="60" x2="122" y2="60" class="d-ax" /><circle cx="122" cy="60" r="3.5" class="d-dot"/><line x1="122" y1="60" x2="168" y2="44" class="d-ax w" /><circle cx="168" cy="60" r="3.5" class="d-dot"/><line x1="168" y1="60" x2="180" y2="60" class="d-ax" /><text x="145.0" y="36" text-anchor="middle" class="d-t s">S</text><line x1="180" y1="60" x2="220" y2="60" class="d-ax" /><circle cx="220" cy="60" r="3.5" class="d-dot"/><line x1="220" y1="60" x2="220" y2="130.0" class="d-ax" /><line x1="220" y1="150.0" x2="220" y2="220" class="d-ax" /><path d="M208 150.0 L232 150.0 L220 130.0 Z" class="d-box b"/><line x1="208" y1="130.0" x2="232" y2="130.0" class="d-ax w" /><text x="200" y="145.0" text-anchor="end" class="d-t s">D</text><path d="M220 60 h10 a11.25 11.25 0 0 1 22.5 0 a11.25 11.25 0 0 1 22.5 0 a11.25 11.25 0 0 1 22.5 0 a11.25 11.25 0 0 1 22.5 0 h10" class="d-a" /><text x="275.0" y="38.75" text-anchor="middle" class="d-t s">L</text><line x1="330" y1="60" x2="400" y2="60" class="d-ax" /><circle cx="400" cy="60" r="3.5" class="d-dot"/><line x1="400" y1="60" x2="400" y2="134.0" class="d-ax" /><line x1="400" y1="146.0" x2="400" y2="220" class="d-ax" /><line x1="384" y1="134.0" x2="416" y2="134.0" class="d-ax w" /><line x1="384" y1="146.0" x2="416" y2="146.0" class="d-ax w" /><text x="422" y="145.0" text-anchor="start" class="d-t s">C</text><line x1="400" y1="60" x2="500" y2="60" class="d-ax" /><line x1="500" y1="60" x2="500" y2="115.0" class="d-ax" /><line x1="500" y1="165.0" x2="500" y2="220" class="d-ax" /><polyline class="d-ax" points="500.0,115.0 508.0,119.2 492.0,127.5 508.0,135.8 492.0,144.2 508.0,152.5 492.0,160.8 500.0,165.0"/><text x="516" y="145.0" text-anchor="start" class="d-t s">R</text><line x1="70" y1="220" x2="500" y2="220" class="d-ax" /><circle cx="220" cy="220" r="3.5" class="d-dot"/><circle cx="400" cy="220" r="3.5" class="d-dot"/><text x="540" y="85" text-anchor="middle" class="d-t s">+</text><text x="540" y="205" text-anchor="middle" class="d-t s">−</text><text x="548" y="145.0" text-anchor="start" class="d-t b">V<tspan dy="4" font-size="10">o</tspan></text><line x1="240" y1="90" x2="300" y2="90" class="d-ax"  marker-end="url(#ah)"/><text x="270" y="108" text-anchor="middle" class="d-t s m">i<tspan dy="4" font-size="10">L</tspan></text></svg><figcaption>Buck (step-down) converter. When S is closed the source drives current through L to the load; when S opens, the diode D carries the inductor current.</figcaption></figure>

- The inductor and capacitor smooth the output, so the output voltage has only a limited ripple. How much filtering is needed depends on the load.
- **Continuous conduction mode (CCM):** the inductance is large enough that the inductor current **never becomes zero**.
- **Discontinuous conduction mode (DCM):** with a smaller inductor, the current is **zero for part of each cycle**.

**Notation.** $T$ is the switching period, $\delta$ the **duty cycle** (the fraction of $T$ the switch is closed) and $1 - \delta$ the fraction it is open. $V_c$ is the output (capacitor) voltage, assumed constant: $C$ is large enough that the ripple on $V_c$ is negligible.

## Continuous conduction

<figure class="fig"><svg viewBox="0 0 600 270" role="img" aria-label="Inductor current in continuous conduction: rises from Imin to Imax during δT, falls back during (1−δ)T."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="60" y1="210" x2="570" y2="210" class="d-ax"  marker-end="url(#ah)"/><line x1="60" y1="210" x2="60" y2="30" class="d-ax"  marker-end="url(#ah)"/><text x="52" y="40" text-anchor="end" class="d-t b">i<tspan dy="4" font-size="10">L</tspan></text><text x="570" y="230" text-anchor="end" class="d-t s">t</text><polyline class="d-a w" points="60,140 280,60 540,140"/><line x1="60" y1="60" x2="280" y2="60" class="d-mut" /><line x1="60" y1="140" x2="540" y2="140" class="d-mut" /><line x1="280" y1="60" x2="280" y2="210" class="d-mut" /><line x1="540" y1="140" x2="540" y2="210" class="d-mut" /><text x="52" y="65" text-anchor="end" class="d-t s">I<tspan dy="4" font-size="10">max</tspan></text><text x="52" y="145" text-anchor="end" class="d-t s">I<tspan dy="4" font-size="10">min</tspan></text><line x1="64" y1="232" x2="276" y2="232" class="d-ax"  marker-start="url(#ah)" marker-end="url(#ah)"/><text x="170.0" y="250" text-anchor="middle" class="d-t s">δT  (S closed)</text><line x1="284" y1="232" x2="536" y2="232" class="d-ax"  marker-start="url(#ah)" marker-end="url(#ah)"/><text x="410.0" y="250" text-anchor="middle" class="d-t s">(1 − δ)T  (S open)</text><text x="200" y="128" text-anchor="middle" class="d-t s a">slope (E − V<tspan dy="4" font-size="10">c</tspan><tspan dy="-4">)/L</tspan></text><text x="440" y="90" text-anchor="middle" class="d-t s r">slope −V<tspan dy="4" font-size="10">c</tspan><tspan dy="-4">/L</tspan></text></svg><figcaption>Inductor current in continuous conduction. It rises with slope (E − V<sub>c</sub>)/L while the switch is closed and falls with slope −V<sub>c</sub>/L while it is open.</figcaption></figure>

**Switch closed** ($0 < t < \delta T$): $E = L\dfrac{di}{dt} + V_c$, so the current rises linearly:

$$i(t) = \frac{E - V_c}{L}t + I_{min}, \qquad I_{max} - I_{min} = \frac{E - V_c}{L}\delta T \quad (1)$$

**Switch open** ($\delta T < t < T$): the diode carries the current, $0 = L\dfrac{di}{dt} + V_c$, and the current falls:

$$I_{min} - I_{max} = -\frac{V_c}{L}(1 - \delta)T \quad (2)$$

Equating the rise and the fall: $(E - V_c)\delta = V_c(1 - \delta)$, so

$$\boxed{V_c = \delta E}$$

The output depends only on the fraction of time the switch is closed, and is always less than the input.

**Circuit currents.** The capacitor's average current is zero, so the average inductor current equals the load current: $\dfrac{I_{max} + I_{min}}{2} = I_o = \dfrac{V_c}{R}$ (3). Combining (1) and (3):

$$I_{max} = \delta E\left[\frac{1}{R} + \frac{(1 - \delta)T}{2L}\right], \qquad I_{min} = \delta E\left[\frac{1}{R} - \frac{(1 - \delta)T}{2L}\right]$$

**Minimum inductance for continuous current** (set $I_{min} = 0$):

$$L_{min} = \frac{(1 - \delta)RT}{2} = \frac{(1 - \delta)R}{2f}$$

**Ripple.** The peak-to-peak inductor ripple is $\Delta I_L = \dfrac{(E - V_c)\delta T}{L}$. The output-voltage ripple, with the capacitor absorbing the inductor ripple current, is

$$\frac{\Delta V_o}{V_o} = \frac{1 - \delta}{8LCf^2}$$

**Switch and diode currents** (small ripple): the switch carries the inductor current while closed and the diode while open, so

- switch: average $\delta I_o$, rms $\approx I_o\sqrt\delta$;
- diode: average $(1 - \delta)I_o$, rms $\approx I_o\sqrt{1 - \delta}$;
- average source current $I_s = \delta I_o$, so input power $EI_s = \delta EI_o = V_cI_o$, the output power (ideal converter).

**When is the output voltage highest?** The capacitor current is $i_C = i_L - I_o$. It is positive from the middle of the on-time ($\delta T/2$, where $i_L$ rises through $I_o$) to the middle of the off-time, where $i_L$ falls back through $I_o$:

$$t = \delta T + \frac{(1 - \delta)T}{2} = \frac{(1 + \delta)T}{2}$$

So the capacitor voltage peaks at $t = (1 + \delta)T/2$ and is lowest at $t = \delta T/2$.

## Discontinuous conduction

<figure class="fig"><svg viewBox="0 0 600 240" role="img" aria-label="Discontinuous inductor current: rises during delta T, falls to zero at delta2 T, then stays zero until T."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="60" y1="210" x2="570" y2="210" class="d-ax"  marker-end="url(#ah)"/><line x1="60" y1="210" x2="60" y2="30" class="d-ax"  marker-end="url(#ah)"/><text x="52" y="40" text-anchor="end" class="d-t b">i<tspan dy="4" font-size="10">L</tspan></text><text x="570" y="230" text-anchor="end" class="d-t s">t</text><polyline class="d-a w" points="60.0,210.0 170.0,60.0 250.0,210.0 310.0,210.0"/><polyline class="d-a w" points="310.0,210.0 420.0,60.0 500.0,210.0 560.0,210.0"/><line x1="170" y1="60" x2="170" y2="210" class="d-mut" /><line x1="250" y1="60" x2="250" y2="210" class="d-mut" /><line x1="60" y1="60" x2="170" y2="60" class="d-mut" /><text x="52" y="65" text-anchor="end" class="d-t s">I<tspan dy="4" font-size="10">max</tspan></text><text x="170" y="230" text-anchor="middle" class="d-t s">δT</text><text x="250" y="230" text-anchor="middle" class="d-t s">δ<tspan dy="4" font-size="10">2</tspan><tspan dy="-4">T</tspan></text><text x="310" y="230" text-anchor="middle" class="d-t s">T</text><text x="280" y="198" text-anchor="middle" class="d-t s r">i = 0</text></svg><figcaption>Discontinuous conduction. The inductor current rises from zero during δT, falls to zero at δ<sub>2</sub>T, and stays at zero until the next period. δ<sub>2</sub> is a new unknown.</figcaption></figure>

The current rises from zero during $\delta T$ and falls to zero at $\delta_2T$. There are now three unknowns, $V_c$, $I_{max}$ and $\delta_2$:

$$I_{max} = \frac{E - V_c}{L}\delta T, \qquad I_{max} = \frac{V_c}{L}(\delta_2 - \delta)T$$

and the average power balance $\dfrac{I_{max}}{2}\,\delta E = \dfrac{V_c^2}{R}$ (the source supplies a triangle of current only while the switch is closed). With $K = \dfrac{TR\delta^2}{4L}$:

$$\frac{V_c}{E} = K\left[-1 + \sqrt{1 + \frac{2}{K}}\right], \qquad \delta_2 = \frac{\delta}{2}\left[1 + \sqrt{1 + \frac{2}{K}}\right], \qquad \frac{I_{max}R}{E} = \frac{4K}{\delta}\left[1 + K - K\sqrt{1 + \frac{2}{K}}\right]$$

In DCM the output voltage depends on the load ($K$ contains $R$), so it is no longer just $\delta E$.

## Choppers: principle, devices and uses

A **chopper** is a high-speed switch that connects the load to the source and disconnects it again at a high rate. The output is a "chopped" voltage whose average can be varied. Because the device is either fully on or fully off, a chopper is **very efficient**. This is also why choppers are used in DC voltage regulators.

**Devices.** For low power: GTO, IGBT, power BJT or power MOSFET. For high power: thyristor (SCR). Circuit diagrams draw the device as a **switch in a dotted box**. When the switch is closed, current flows only in the direction of the arrow.

**Step-down chopper with a resistive load.** With the switch (CH) on for $T_{ON}$ of every period $T$, the load sees $V_s$ while CH is on and 0 while it is off. With $\delta = T_{ON}/T$ (written $D$ in the slides):

$$\begin{aligned} V_o &= \frac{1}{T}\int_0^{T_{ON}} V_s\,dt = \delta V_s \\ V_{or} &= \sqrt{\frac{1}{T}\int_0^{T_{ON}} V_s^2\,dt} = \sqrt{\delta}\,V_s \\ R_i &= \frac{V_s}{I_{s,avg}} = \frac{V_s}{\delta V_s/R} = \frac{R}{\delta} \end{aligned}$$

$R_i$ is the effective input resistance the source sees. As $\delta$ goes from 0 to 1, $V_o$ goes from 0 to $V_s$, so the output is never above the input. For an inductive load, a **freewheeling diode** across the load carries the current while the switch is off.

**Step-up chopper.** While CH is on, it shorts the inductor across the source, and the inductor current rises by $\Delta I = \dfrac{V_s}{L}T_{ON}$. When CH turns off, the inductor voltage adds to the source, and the current falls by $\Delta I = \dfrac{V_o - V_s}{L}T_{OFF}$. Equating the two:

$$V_sT_{ON} = (V_o - V_s)T_{OFF} \;\Rightarrow\; V_o = \frac{V_s}{1 - \delta}$$

In the ideal case $V_o$ ranges from $V_s$ up to infinity as $\delta \to 1$. In practice losses limit it (see *The boost converter*).

**Advantages:** high efficiency, fast response, little maintenance, compact size, smooth control, and lower cost than a motor-generator set.

**Applications:**

- DC motor drives from a DC supply;
- battery-operated vehicles;
- switched-mode power supplies;
- battery chargers fed by an uncontrolled rectifier;
- traction drives, which use **four-quadrant choppers** to recover braking energy;
- lighting and lamp control.

## Worked example: inductance for continuous current

*A buck chopper operating at 10 kHz supplies 100 W at 12 V to a load from a 20 V source. Find (a) the inductance for continuous inductor current, (b) $I_{max} - I_{min}$.*

$I_o = 100/12 = 8.33$ A; $R = 12/8.33 = 1.44\ \Omega$; $\delta = 12/20 = 0.6$; $T = 1/10\,000 = 0.0001$ s.

**(a)** $L = \dfrac{TR}{2}(1 - \delta) = \dfrac{0.0001 \times 1.44}{2}(0.4) = 28.8\ \mu$H.

**(b)** $I_{max} - I_{min} = \dfrac{(20 - 12)(0.6)(0.0001)}{28.8 \times 10^{-6}} = 16.67$ A. At the critical inductance $I_{min} = 0$, so $I_{max} = 2I_o = 16.67$ A, as expected.

## Buck converter design

The table gives the design equations for a buck converter in CCM. $D_{max}$ occurs at the lowest input voltage and $D_{min}$ at the highest. $R_{max} = V_o/I_{o,min}$ is the load at the **lightest** current that must still be in CCM.

| # | Quantity | Equation |
|---|---|---|
| 1 | Maximum (average) switch current | $I_{sw,max} = I_{o,max}\,D$ |
| 2 | Maximum switch voltage | $V_{sw,max} = V_{dc,max}$ |
| 3 | Peak inductor current at light load | $I_{L,max} = V_o\left[\dfrac{1}{R_{max}} + \dfrac{1 - D_{max}}{2Lf}\right]$ |
| 4 | Critical inductance | $L_c = \dfrac{(1 - D_{max})R_{max}}{2f}$ |
| 5 | Diode peak inverse voltage | $V_{PIV} = V_{RRM} = V_{dc,max}$ |
| 6 | Diode (average) current | $I_{F,max} \ge I_{o,max}(1 - D_{min})$ |
| 7 | Minimum capacitance | $C = \dfrac{1 - D_{min}}{8Lf^2\,(\Delta V_o/V_o)}$ |
| 8 | rms capacitor current | $I_{C,rms} = \dfrac{(1 - D_{min})V_o}{2\sqrt3\,Lf} = \dfrac{\Delta I_L}{\sqrt{12}}$ |
| 9 | Capacitor voltage rating | $V_{C,max} = V_o + \Delta V_o/2$ |

**Choosing the numbers:**

- $I_{o,min}$ is usually taken as **10% of full load**, the lightest load that must stay in CCM. Equivalently, it can be set from the largest ripple you will accept: $I_{o,min} = \Delta I_L/2$.
- The switching frequency $f$ is the designer's choice. $L_c$ is **inversely proportional to $f$**, so a higher frequency means a smaller inductor and a smaller converter. The price is higher switching losses.
- Row 3 is the peak at the light load $R_{max}$. The inductor and switch must also carry the **full-load peak**, $I_{o,max} + \Delta I_L/2$. Check both.

### Worked example: buck converter, 12 V to 2.5 V at 1 A

*Given $V_{dc} = 12$ V, $V_o = 2.5$ V, $I_{o,max} = 1$ A, $I_{o,ccm} = 0.1$ A (10%), output ripple 1%, $f = 50$ kHz.*

- Duty cycle: $D = \dfrac{2.5}{12} = 0.208$.
- Lightest CCM load: $R_{max} = \dfrac{2.5}{0.1} = 25\ \Omega$.
- Critical inductance: $L_c = \dfrac{(1 - 0.208)(25)}{2 \times 50\,000} = 198\ \mu$H. **Choose 200 µH.**
- Ripple with 200 µH: $\Delta I_L = \dfrac{V_o(1 - D)}{Lf} = \dfrac{2.5 \times 0.792}{200\ \mu\text{H} \times 50\,000} = 0.198$ A.
- Peak inductor current at light load (row 3): $2.5\left[\dfrac{1}{25} + \dfrac{0.792}{2 \times 200\ \mu\text{H} \times 50\,000}\right] = 2.5(0.04 + 0.0396) = 0.199$ A. This is $0.1 + 0.099$: at the CCM boundary the current just touches zero.
- Peak inductor current at **full load**: $1 + 0.099 = 1.10$ A. Rate the inductor and the MOSFET for at least this.
- Capacitance (row 7): $C = \dfrac{0.792}{8 \times 200\ \mu\text{H} \times (50\,000)^2 \times 0.01} = 19.8\ \mu$F. Choose a standard **22 µF**.
- Capacitor: $I_{C,rms} = 0.198/\sqrt{12} = 57$ mA, voltage $2.5 + 0.0125 \approx 2.51$ V. A 6.3 V or 10 V part gives margin.
- Diode: $V_{RRM} = 12$ V; $I_F = 1 \times (1 - 0.208) = 0.792$ A.
- MOSFET: $V_{sw,max} = 12$ V; average current $1 \times 0.208 = 0.208$ A (peak 1.10 A).

### Worked example: buck converter, 24 V, D = 0.65

*$V_{dc} = 24$ V, $D = 0.65$, $L = 25\ \mu$H, $C = 15\ \mu$F, $R_L = 10\ \Omega$, $f = 100$ kHz. Find $V_o$ and the minimum and maximum inductor current.*

- $V_o = DV_s = 0.65 \times 24 = 15.6$ V, so $I_o = 15.6/10 = 1.56$ A.
- $\Delta I_L = \dfrac{D(1 - D)V_s}{fL} = \dfrac{0.65 \times 0.35 \times 24}{100\,000 \times 25\ \mu\text{H}} = 2.184$ A, so $\Delta I_L/2 = 1.092$ A.
- $I_{L,min} = 1.56 - 1.092 = 0.468$ A; $I_{L,max} = 1.56 + 1.092 = 2.652$ A.
- $I_{L,min} > 0$, so the converter is in **CCM**.
- *(Added)* Output ripple: $\dfrac{\Delta V_o}{V_o} = \dfrac{1 - D}{8LCf^2} = \dfrac{0.35}{8 \times 25\ \mu\text{H} \times 15\ \mu\text{F} \times (100\,000)^2} = 1.17\%$, about 0.18 V.

> **Correction to the Lecture 7 slide.** The slide prints $V_o = 15.5$ V, but $0.65 \times 24 = 15.6$ V. The slide's own next line uses 15.6 V, so its current results are right. The slide also writes $\mu$H and $\mu$F as "H" and "F" in places: $L$ is 25 µH and $C$ is 15 µF.

### Assignment 1 (Lecture 7): 60 V to 12 V, 50 W, efficiency above 90%

*Design a buck converter with $V_{in} = 60$ V, $V_o = 12$ V, $P_{out} = 50$ W and efficiency above 90%, then simulate it in PSpice. (In the slides this is an individual, hand-written assignment.)* Here is a starting design using the table, with these assumed choices: $f = 100$ kHz, CCM down to 10% load, and 1% output ripple.

- $D = 12/60 = 0.2$; $I_{o,max} = 50/12 = 4.17$ A; $R = 12/4.17 = 2.88\ \Omega$.
- 10% load: $I_{o,min} = 0.417$ A, $R_{max} = 28.8\ \Omega$; $L_c = \dfrac{0.8 \times 28.8}{2 \times 100\,000} = 115\ \mu$H. **Choose 120 µH.**
- $\Delta I_L = \dfrac{12 \times 0.8}{120\ \mu\text{H} \times 100\,000} = 0.8$ A; full-load peak $4.17 + 0.4 = 4.57$ A.
- $C = \dfrac{0.8}{8 \times 120\ \mu\text{H} \times (100\,000)^2 \times 0.01} = 8.3\ \mu$F. **Choose 10 µF.**
- MOSFET: 60 V (pick at least a 100 V part), average current $4.17 \times 0.2 = 0.83$ A, peak 4.57 A. Diode: 60 V, average current $4.17 \times 0.8 = 3.33$ A; a Schottky diode keeps the conduction loss low.
- **Efficiency budget:** $P_{in} \le 50/0.9 = 55.6$ W, so all the losses together (switch, diode, inductor, capacitor) must stay **below 5.6 W**. The diode is the largest: at $V_F \approx 0.5$ V it loses about $0.5 \times 3.33 \approx 1.7$ W. In practice the duty cycle rises slightly above 0.2 to make up for the losses.

More examples, including the textbook design problems, are in the tutorial *DC–DC converter examples*.

> **Corrections to the lecture slides and class notes.** In the 10 kHz example the bracket is printed "$20 - 12(0.6)(0.0001)$"; it should be $(20 - 12)(0.6)(0.0001)$. In the class notes' DCM result for $I_{max}$, the root is written $\sqrt{1 - 2/K}$; it is $\sqrt{1 + 2/K}$, the same root as in the other two results.
