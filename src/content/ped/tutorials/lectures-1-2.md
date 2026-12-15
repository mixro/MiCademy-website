**Tutorial questions from the 2026/27 Lecture 1 and Lecture 2 slides**, with answers. Lecture 1 is about power electronic systems and converter topologies; Lecture 2 about diode and controlled single-phase rectifiers. Q1 to Q15 come from Lecture 1 and Q16 to Q23 from Lecture 2. Try each question before opening its answer.

## Q1 What is a power electronic system?
::: answer
An electrical system that uses **semiconductor switching devices** to convert and control electrical power from a source to a load, so that the load gets the voltage, current, frequency and power level it needs. It has four parts: a power source, a power converter, a control circuit and the load.
:::

## Q2 Explain five functions of power electronic systems
::: answer
1. **Rectification:** AC to DC (battery chargers, DC drives, HVDC).
2. **DC–DC conversion:** raising or lowering a DC voltage (power supplies, PV maximum power point tracking).
3. **Inversion:** DC to AC (solar inverters, UPS, AC drives).
4. **AC–AC conversion:** changing the rms voltage or the frequency (dimmers, soft starters, cycloconverters).
5. **Control and regulation:** holding the output at a set value despite changes in supply or load, controlling motor speed and torque, and limiting current for protection.

Other accepted answers: power-factor correction, battery charge management, isolation through a high-frequency transformer.
:::

## Q3 Identify five semiconductor switching devices used in power electronics
::: answer
Power diode, SCR (thyristor), TRIAC, GTO, power BJT, power MOSFET and IGBT. See the device table in chapter 1.
:::

## Q4 Define power electronics topology
::: answer
The electrical arrangement and interconnection of the switches, energy-storage parts (inductors and capacitors), transformers and filters that determines how a converter transfers and processes power. It sets the voltage and current capability, direction of power flow, isolation, efficiency, ripple, harmonics, cost and reliability.
:::

## Q5 Identify and explain the four fundamental converter topologies
::: answer
- **AC–DC (rectifier):** converts AC to DC; uncontrolled with diodes or controlled with SCRs.
- **DC–DC (chopper):** converts a fixed DC voltage to a variable one by high-frequency switching; buck, boost, buck-boost.
- **DC–AC (inverter):** converts DC to AC; half bridge, full bridge, three-phase.
- **AC–AC converter:** changes the AC voltage, the frequency, or both; AC voltage controller, cycloconverter, matrix converter.
:::

## Q6 Differentiate between a rectifier and an inverter
::: answer
| | Rectifier | Inverter |
|---|---|---|
| Conversion | AC to DC | DC to AC |
| Power flow | AC source to DC load | DC source to AC load |
| Typical switches | Diodes or SCRs (naturally commutated by the AC supply) | MOSFETs or IGBTs (turned off by the gate) |
| Examples | Battery charger, DC motor drive | Solar inverter, UPS, AC motor drive |

A fully controlled bridge with $\alpha > 90°$ and a DC source in the load works as a line-commutated inverter.
:::

## Q7 Explain the operation of a buck converter
::: answer
A switch, a diode, an inductor and a capacitor. When the switch is **on** (time $DT$) the input drives current through the inductor to the load and the inductor stores energy. When it is **off**, the inductor keeps the current flowing through the diode, releasing its energy to the load. The capacitor smooths the output. The output is the average of the chopped input: $V_o = DV_{in}$, always below $V_{in}$. See chapter 6.
:::

## Q8 What is the main function of a boost converter?
::: answer
To **step up** a DC voltage: $V_o = V_{in}/(1 - D)$ in continuous conduction. While the switch is on the inductor charges from the input; when it turns off, the inductor voltage adds to the input and pushes current through the diode to the output. Used for PV, battery-powered equipment and power-factor correction. See chapter 7.
:::

## Q9 Differentiate between isolated and non-isolated converters
::: answer
- **Non-isolated** (buck, boost, buck-boost, Ćuk): input and output share a direct electrical path. Simple, small, cheap and efficient, but no safety isolation and limited conversion ratio.
- **Isolated** (flyback, forward, push-pull, full-bridge): power passes through a **high-frequency transformer**. This gives galvanic isolation for safety and noise, allows large step-up or step-down through the turns ratio and several outputs, at the cost of more parts and losses.
:::

## Q10 Explain the importance of power electronics in renewable energy systems
::: answer
PV panels and batteries produce DC at a voltage that varies with sun, temperature and state of charge, and wind generators produce variable-frequency AC. Power electronics:
- tracks the **maximum power point** of PV panels (DC–DC converter with MPPT),
- charges and discharges batteries safely,
- converts DC to grid-quality 50 Hz AC (inverter) and synchronises with the grid,
- controls power flow and improves power quality (harmonics, power factor).

Without it renewable sources could not feed normal AC loads or the grid efficiently.
:::

## Q11 Discuss the advantages and disadvantages of power electronic systems
::: answer
**Advantages:** high efficiency (switches are fully on or off), small size and weight, fast and precise control, no moving parts so high reliability and little maintenance, flexible conversion between any forms of power.

**Disadvantages:** harmonics in the supply and load, electromagnetic interference, poor input power factor for phase-controlled converters, devices have limited overload capacity, need for cooling and protection, more complex control.
:::

## Q12 Describe the operation of a single-phase full-wave bridge rectifier
::: answer
Four diodes in a bridge. In the **positive** half cycle D1 and D2 conduct and current flows through the load in one direction; in the **negative** half cycle D3 and D4 conduct and the current through the load is in the **same** direction. The output is a full-wave rectified sine: $V_{dc} = 2V_m/\pi$, $V_{rms} = V_m/\sqrt2$, PIV $= V_m$. See chapter 2.
:::

## Q13 Explain the operation of a single-phase full-bridge inverter
::: answer
Four switches S1 to S4 in an H-bridge across the DC source. Turning on **S1 and S2** (diagonal pair) puts $+V_{dc}$ across the load; turning on **S3 and S4** puts $-V_{dc}$. Alternating the pairs at the wanted frequency gives a square-wave AC output; PWM switching shapes it closer to a sine. Switches in the same leg are never on together, which would short the source. Feedback diodes carry inductive load current. See chapter 9.
:::

## Q14 Discuss the applications of AC–DC, DC–DC, DC–AC and AC–AC converters
::: answer
- **AC–DC:** battery chargers, DC motor drives, electroplating, HVDC, front end of power supplies.
- **DC–DC:** switched-mode power supplies, PV MPPT, EV DC links, LED drivers.
- **DC–AC:** solar and battery inverters, UPS, induction-motor drives, induction heating.
- **AC–AC:** light dimmers, heater and fan control, soft starters, large low-speed drives (cycloconverters).
:::

## Q15 Explain the importance of bidirectional converters in electric vehicles
::: answer
A bidirectional converter passes power **both ways**. In an EV:
- the DC–DC converter between the battery and the DC link steps up the battery voltage for the motor and steps it down to recharge the battery;
- the traction inverter drives the motor, and during **regenerative braking** the motor acts as a generator and the same converter returns energy to the battery, extending range and reducing brake wear;
- bidirectional on-board chargers allow **vehicle-to-grid** and vehicle-to-home supply.
:::

## Q16 Half-wave rectifier with diode resistance
A diode whose internal resistance is 20 Ω supplies a 1000 Ω load from a 110 V supply. Calculate the peak load current, DC load current, AC load current and DC diode voltage.

::: answer
Taking 110 V as rms: $V_m = 155.6$ V and the total resistance is 1020 Ω.

- Peak load current $I_m = 155.6/1020 = 152.5$ mA.
- DC load current $I_{dc} = I_m/\pi = 48.5$ mA.
- AC (rms) load current $I_{rms} = I_m/2 = 76.3$ mA.
- DC diode voltage $= -I_{dc}R_L = -48.5$ V (the average of $v_D$ is minus the average load voltage, because the supply averages to zero).
:::

## Q17 Half-wave rectifier, 400 V peak
A half-wave rectifier has a forward resistance of 500 Ω. If the secondary voltage is 400 V maximum, calculate the peak load current, AC load current, DC load current, DC output voltage and rectifier efficiency.

::: answer
**The question gives no load resistance**, so it cannot be solved as printed. Read with an ideal diode and a **500 Ω load** (the most likely intent):

- $I_m = 400/500 = 0.8$ A
- $I_{rms} = I_m/2 = 0.4$ A
- $I_{dc} = I_m/\pi = 0.255$ A
- $V_{dc} = I_{dc}R = 127.3$ V
- $\eta = 4/\pi^2 = 40.5\%$

If 500 Ω is the diode resistance $r_f$ and the load is $R_L$, then $I_m = 400/(500 + R_L)$, $I_{dc} = I_m/\pi$, $I_{rms} = I_m/2$, $V_{dc} = I_{dc}R_L$ and $\eta = \dfrac{0.405}{1 + r_f/R_L}$.
:::

## Q18 Bridge rectifier with a highly inductive load
A single-phase full-bridge diode rectifier is supplied from 230 V, 50 Hz. The load is R = 10 Ω with a large inductance that keeps the load current constant. Determine the average output voltage and current, the average and rms diode current, and the rms output and input current.

::: answer
$V_m = \sqrt2 \times 230 = 325.3$ V.

- $V_{dc} = 2V_m/\pi = 207.1$ V; $I_{dc} = 207.1/10 = 20.7$ A.
- Each diode conducts half the time: average diode current $I_{dc}/2 = 10.35$ A; rms diode current $I_{dc}/\sqrt2 = 14.6$ A.
- Output current is constant: rms output current $= 20.7$ A.
- Input current is a $\pm 20.7$ A square wave: rms input current $= 20.7$ A.
:::

## Q19 Half-wave RL with known extinction angle
A single-phase half-wave uncontrolled rectifier supplies an R–L load from $v_s = 100\sin 314t$; the extinction angle is 210° and R = 20 Ω. Find the peak input voltage, the average output voltage and the average output current.

::: answer
- $V_m = 100$ V.
- $V_{dc} = \dfrac{V_m}{2\pi}(1 - \cos\beta) = \dfrac{100}{2\pi}(1 + 0.866) = 29.7$ V.
- $I_{dc} = 29.7/20 = 1.49$ A.
:::

## Q20 Half-wave RL load parameters
A half-wave rectifier supplies an R–L load with R = 10 Ω, L = 0.05 H, 50 Hz and a peak input of 200 V. Determine the angular frequency, inductive reactance, load impedance, phase angle and time constant.

::: answer
- $\omega = 2\pi \times 50 = 314.16$ rad/s
- $X_L = \omega L = 15.71\ \Omega$
- $Z = \sqrt{10^2 + 15.71^2} = 18.62\ \Omega$
- $\phi = \tan^{-1}(15.71/10) = 57.52°$
- $\tau = L/R = 5$ ms

(Same $\omega L/R$ as Q21, so the same angle and time constant.)
:::

## Q21 Controlled half-wave, RL load
A single-phase controlled half-wave rectifier supplies a series RL load: 100 V rms, 50 Hz, R = 20 Ω, L = 0.1 H, α = 45°. Calculate the peak input voltage, load impedance, power-factor angle and time constant.

::: answer
- $V_m = \sqrt2 \times 100 = 141.4$ V
- $\omega = 314.16$ rad/s, $\omega L = 31.42\ \Omega$
- $Z = \sqrt{20^2 + 31.42^2} = 37.24\ \Omega$
- $\phi = \tan^{-1}(31.42/20) = 57.52°$
- $\tau = 0.1/20 = 5$ ms

All match the slides. Going further: the extinction angle is $\beta \approx 239°$, giving $V_{dc} = \frac{141.4}{2\pi}(\cos45° - \cos239°) = 27.5$ V and $I_{dc} = 1.38$ A.
:::

## Q22 Controlled half-wave, resistive load
A half-wave phase-controlled rectifier with a 20 Ω resistive load has a 240 V rms, 50 Hz source. Find the peak load voltage, peak load current, average load voltage, average load current, rms load current and power to the load.

::: answer
**The firing angle is missing on the slide.** With α = 40°, as in the same example in the 2025/26 slides:

- $V_m = 339.4$ V; $I_m = 16.97$ A
- $V_{dc} = \frac{339.4}{2\pi}(1 + \cos40°) = 95.4$ V; $I_{dc} = 4.77$ A
- $I_{rms} = \frac{16.97}{2}\left(1 - \frac{40}{180} + \frac{\sin80°}{2\pi}\right)^{1/2} = 8.20$ A
- $P = 8.20^2 \times 20 = 1345$ W

For another α use $V_{dc} = \frac{V_m}{2\pi}(1 + \cos\alpha)$ and $P = \frac{V_m^2}{4\pi R}\left[(\pi - \alpha) + \frac{\sin2\alpha}{2}\right]$.
:::

## Q23 Fully controlled bridge, inductive load
A full-wave phase-controlled rectifier with an inductive load has R = 20 Ω and a 240 V rms, 50 Hz source; α = 40° and the load current is continuous. Find the peak load voltage, average load voltage and current, peak and rms load current, power to the load and average current in each SCR.

::: answer
- Peak load voltage $V_m = 339.4$ V
- $V_{dc} = \frac{2V_m}{\pi}\cos40° = 165.5$ V; $I_{dc} = 8.28$ A
- With a large inductance the current is practically constant: peak and rms load current $\approx 8.28$ A
- $P = I_{rms}^2R = 1370$ W
- Average SCR current $= I_{dc}/2 = 4.14$ A (rms $5.85$ A)

The inductance is not given, so the peak current can only be taken as the average. With a finite L the current would ripple about 8.28 A.
:::

## Assignment 1: three-phase rectifiers
*Discuss the operating principles, circuit configurations, mathematical analysis, performance and applications of three-phase controlled and uncontrolled rectifiers with R and R–L loads, and compare them (output voltage, efficiency, ripple frequency, controllability, advantages, limitations, applications).*

::: answer
This is a written assignment. The material to build it from is in chapter 2 (three-phase diode bridge: $V_{dc} = 3\sqrt3V_m/\pi = 1.654V_m$, each diode conducts 120°, PIV $\sqrt3V_m$, six-pulse ripple at $6f$) and chapter 5 (three-phase fully controlled bridge: $V_{dc} = \frac{3\sqrt3V_m}{\pi}\cos\alpha$ for continuous current, $1 + \cos(\alpha + \pi/3)$ form for a resistive load with $\alpha > 60°$, line currents and power factor). Worked examples are in the rectifier tutorial and the Test 1 papers.
:::
