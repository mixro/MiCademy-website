# Introduction to power electronics

*Lecture 1 (2025/26 and 2026/27 slides) · EEU 08104 Power Electronics Design*

## What power electronics is

The objective of power electronics is **to control the transfer of electrical power from a source to a load**.

- **Definition:** power electronics is the application of **solid-state electronics** to the control and conversion of electric power.
- Put another way, it is the art of converting electrical energy from one form to another in an **efficient, clean, compact and robust** way, to meet the needs of the load.

The control takes different forms:

- Often the **nature** of the power must change between source and load. *Example:* changing the frequency of an AC source to the frequency a motor needs.
- Sometimes only the **amount** of power delivered must change, without changing its form.

## The power electronic system

<figure class="fig"><svg viewBox="0 0 600 250" role="img" aria-label="Power electronic system: power processor between source and load, driven by a controller."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><rect x="20" y="50" width="120" height="56" rx="10" class="d-box"/><text x="80.0" y="83.0" text-anchor="middle" class="d-t b">Power input</text><rect x="220" y="50" width="150" height="56" rx="10" class="d-box a"/><text x="295.0" y="83.0" text-anchor="middle" class="d-t b">Power processor</text><rect x="460" y="50" width="110" height="56" rx="10" class="d-box b"/><text x="515.0" y="83.0" text-anchor="middle" class="d-t b">Load</text><line x1="140" y1="78" x2="218" y2="78" class="d-ax"  marker-end="url(#ah)"/><line x1="370" y1="78" x2="458" y2="78" class="d-ax"  marker-end="url(#ah)"/><text x="179" y="70" text-anchor="middle" class="d-t s">v<tspan dy="4" font-size="10">i</tspan><tspan dy="-4">, i</tspan><tspan dy="4" font-size="10">i</tspan></text><text x="414" y="70" text-anchor="middle" class="d-t s">v<tspan dy="4" font-size="10">o</tspan><tspan dy="-4">, i</tspan><tspan dy="4" font-size="10">o</tspan></text><rect x="220" y="180" width="150" height="52" rx="10" class="d-box c"/><text x="295.0" y="211.0" text-anchor="middle" class="d-t b">Controller</text><line x1="295" y1="180" x2="295" y2="108" class="d-ax"  marker-end="url(#ah)"/><text x="303" y="150" text-anchor="start" class="d-t s m">control signal</text><line x1="515" y1="106" x2="515" y2="206" class="d-ax" /><line x1="515" y1="206" x2="372" y2="206" class="d-ax"  marker-end="url(#ah)"/><text x="522" y="160" text-anchor="start" class="d-t s m">measurement</text><line x1="100" y1="206" x2="218" y2="206" class="d-ax"  marker-end="url(#ah)"/><text x="100" y="196" text-anchor="start" class="d-t s m">reference</text></svg><figcaption>A power electronic system. The controller compares the measured output with the reference and switches the devices in the power processor.</figcaption></figure>

- The **power processor** sits between the input and the load. Its semiconductor devices work as **switches**, either fully on or fully off.
- The **controller** compares the measured output with the reference and decides when each switch turns on and off. This is done with various **switching techniques**, in open or closed loop.
- Because the switches are either on (almost no voltage) or off (almost no current), very little power is lost in them. This is why converters can be highly efficient.

### The four building blocks

| Block | What it is | Examples |
|---|---|---|
| **Power source** | Where the energy comes from | Grid, solar PV array, battery, generator |
| **Power converter** | Semiconductor switches that change the voltage or current form | Rectifier, chopper, inverter |
| **Control circuit** | Sensors measure voltage and current; a controller produces the switching pulses, often **PWM** | Microcontroller, DSP, PWM IC |
| **Load** | What uses the converted power | Motor, battery, appliance |

The aim is to supply the load with energy **in the form it needs** (voltage, current, frequency) **and at the level it needs**. Typical uses are renewable energy systems, electric vehicles, industrial motor drives, battery chargers and power supplies.

<figure class="fig"><svg viewBox="0 0 600 300" role="img" aria-label="Solar PV and grid sources feeding a common DC bus with battery storage; an inverter supplies the AC loads."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><rect x="10" y="40" width="90" height="50" rx="10" class="d-box "/><text x="55.0" y="62.0" text-anchor="middle" class="d-t b">Solar PV</text><text x="55.0" y="78.0" text-anchor="middle" class="d-t s m">DC source</text><rect x="125" y="40" width="100" height="50" rx="10" class="d-box c"/><text x="175.0" y="62.0" text-anchor="middle" class="d-t b">Charge</text><text x="175.0" y="78.0" text-anchor="middle" class="d-t s">controller (MPPT)</text><rect x="250" y="40" width="90" height="50" rx="10" class="d-box a"/><text x="295.0" y="62.0" text-anchor="middle" class="d-t b">DC–DC</text><text x="295.0" y="78.0" text-anchor="middle" class="d-t s">converter</text><rect x="10" y="150" width="90" height="50" rx="10" class="d-box "/><text x="55.0" y="172.0" text-anchor="middle" class="d-t b">Grid</text><text x="55.0" y="188.0" text-anchor="middle" class="d-t s m">AC source</text><rect x="125" y="150" width="215" height="50" rx="10" class="d-box a"/><text x="232.5" y="172.0" text-anchor="middle" class="d-t b">AC–DC converter</text><text x="232.5" y="188.0" text-anchor="middle" class="d-t s">(rectifier or inverter)</text><line x1="380" y1="25" x2="380" y2="215" class="d-ax"/><text x="380" y="18" text-anchor="middle" class="d-t s b">DC bus</text><rect x="410" y="95" width="90" height="50" rx="10" class="d-box a"/><text x="455.0" y="117.0" text-anchor="middle" class="d-t b">DC–AC</text><text x="455.0" y="133.0" text-anchor="middle" class="d-t s">inverter</text><rect x="525" y="85" width="65" height="70" rx="10" class="d-box b"/><text x="557.5" y="109.0" text-anchor="middle" class="d-t b">Loads</text><text x="557.5" y="125.0" text-anchor="middle" class="d-t s m">home</text><text x="557.5" y="141.0" text-anchor="middle" class="d-t s m">industry</text><rect x="330" y="240" width="100" height="48" rx="10" class="d-box "/><text x="380.0" y="261.0" text-anchor="middle" class="d-t b">Battery</text><text x="380.0" y="277.0" text-anchor="middle" class="d-t s m">storage</text><line x1="100" y1="65" x2="123" y2="65" class="d-ax" marker-end="url(#ah)"/><line x1="225" y1="65" x2="248" y2="65" class="d-ax" marker-end="url(#ah)"/><line x1="340" y1="65" x2="378" y2="65" class="d-ax" marker-end="url(#ah)"/><line x1="100" y1="175" x2="123" y2="175" class="d-ax" marker-end="url(#ah)"/><line x1="340" y1="175" x2="378" y2="175" class="d-ax" marker-start="url(#ah)" marker-end="url(#ah)"/><line x1="380" y1="120" x2="408" y2="120" class="d-ax" marker-end="url(#ah)"/><line x1="500" y1="120" x2="523" y2="120" class="d-ax" marker-end="url(#ah)"/><line x1="380" y1="217" x2="380" y2="238" class="d-ax" marker-start="url(#ah)" marker-end="url(#ah)"/></svg><figcaption>A typical renewable-energy system built around a DC bus. The double arrows mark the links that carry power both ways.</figcaption></figure>

- Solar PV and the grid are the energy sources; the charge controller tracks the PV maximum power point and manages charging.
- The battery stores surplus energy; the inverter turns the DC bus into AC for household, commercial and industrial loads.
- The grid converter is a rectifier when it charges the bus and an inverter when the bus feeds power back. Converters that pass power **both ways** are called **bidirectional**.

## Power semiconductor devices

The switches in the power processor are power semiconductor devices.

| Device | Full name | Main function |
|---|---|---|
| **Diode** | Power (semiconductor) diode | Lets current flow mainly in one direction; not controllable |
| **SCR** | Silicon controlled rectifier (thyristor) | Turned **on** by a gate pulse, turns off when its current falls to zero |
| **TRIAC** | Triode for alternating current | A bidirectional thyristor; controls AC power in both directions |
| **GTO** | Gate turn-off thyristor | Turned both **on and off** by gate signals |
| **Power BJT** | Bipolar junction transistor | Current-controlled switch, now largely replaced by MOSFETs and IGBTs |
| **Power MOSFET** | Metal oxide semiconductor field effect transistor | Very fast switching at low to medium power |
| **IGBT** | Insulated gate bipolar transistor | Fast switching at high power (drives, inverters, EVs) |

## Converter topologies

A **topology** is the electrical arrangement and interconnection of the switches, energy-storage parts (inductors, capacitors), transformers and filters that determines how a converter transfers and processes power.

The topology decides the voltage and current capability, the direction of power flow, whether there is **isolation**, the efficiency, ripple and harmonics, and the complexity, cost and reliability.

- **Non-isolated** converters (buck, boost, buck-boost) have a direct electrical path from input to output.
- **Isolated** converters (flyback, forward, full-bridge) pass the power through a **high-frequency transformer**, giving galvanic isolation for safety and allowing large step-up or step-down ratios.

## Types of conversion

| Conversion | Topology | Examples | Applications |
|---|---|---|---|
| **AC–DC** | Rectifiers | Diode bridge, phase-controlled bridge, PWM rectifier | Battery chargers, DC motor drives, HVDC transmission |
| **DC–AC** | Inverters | Voltage-source and current-source inverters, multilevel inverters | Solar power systems, UPS, EV and AC motor drives |
| **DC–DC** | Choppers | Buck, boost, buck-boost, Ćuk | Switched-mode power supplies, EVs, solar MPPT |
| **AC–AC** | AC voltage controllers, cycloconverters | Phase-controlled AC switches | Light dimmers, heater and fan control |

- **AC–DC:** the AC line voltage is rectified to a unidirectional source, for example for variable-speed DC motor drives.
- **DC–DC:** a DC source of one magnitude is converted to another, larger or smaller, for example a battery feeding telecommunications equipment.
- **DC–AC:** a DC source is switched to produce an alternating voltage, for example for variable-speed AC drives.
- **AC–AC:** the input is switched on and off once in each half cycle to give a phase-controlled output of the same fundamental frequency but lower voltage.

### The main types in each family

**AC–DC (rectifiers)**
- **Uncontrolled** (diodes, fixed output): single-phase half-wave, single-phase full-wave (centre-tapped or bridge), three-phase bridge. An ideal single-phase bridge with a resistive load gives $V_{dc} = 2V_m/\pi$.
- **Controlled** (SCRs, output set by the firing angle $\alpha$): single-phase half-controlled, single-phase fully controlled, three-phase controlled bridge.

**DC–DC (choppers)** use high-frequency switching to turn a fixed DC input into a variable DC output. Ideal values in continuous conduction, with duty cycle $D$:

| Converter | Action | Output |
|---|---|---|
| **Buck** | Steps down | $V_o = DV_{in}$ |
| **Boost** | Steps up | $V_o = \dfrac{V_{in}}{1 - D}$ |
| **Buck-boost** (inverting) | Steps up or down, reverses polarity | $V_o = -\dfrac{D}{1 - D}V_{in}$ |

**DC–AC (inverters)** are essential for PV and batteries, which supply DC, while most appliances need AC.
- **Single-phase half bridge:** two switches; the output swings between a positive and a negative level.
- **Single-phase full bridge (H-bridge):** four switches.
- **Three-phase:** six switches in three legs, for three-phase loads such as motors.

**AC–AC** converters change the voltage, the frequency, or both.
- **AC voltage controller:** changes the rms output voltage at the **same** frequency (dimmers, heater and fan control).
- **Cycloconverter:** changes AC at one frequency directly to AC at another, **without an intermediate DC link**.
- **Matrix converter:** AC to AC directly through an array of controlled **bidirectional** switches.

## Course outline

1. **Rectifiers:** single-phase and three-phase diode rectifiers, then controlled (thyristor) rectifiers.
2. **DC–DC converters:** buck, boost, buck-boost, Ćuk and the full-bridge converter.
3. **Inverters:** single-phase and three-phase, and PWM voltage control.

**Assessment:** coursework 40%, final exam 60%. The module has 9 credits: 2 hours of lectures, 1 hour of tutorial and 1 hour of lab per week (45 hours).

**Textbooks:** M. H. Rashid, *Power Electronics: Circuits, Devices and Applications*; Mohan, Undeland and Robbins, *Power Electronics: Converters, Applications and Design*; M. J. Fisher, *Power Electronics*. **References:** C. W. Lander, *Power Electronics*. The class notes also take several worked examples from *Power Electronics: Circuit Analysis and Design*.

## Rectifiers in one paragraph

A **rectifier** converts an AC signal into a **unidirectional** signal using semiconductor devices.

- **Diode rectifiers** give a **fixed** output voltage.
- To get a **controlled** output voltage, **thyristors** (or transistors) replace the diodes. The output voltage is varied by changing the **delay (firing) angle** $\alpha$ of the devices. These are **phase-controlled rectifiers**, also called AC–DC converters.
- Both kinds come as **single-phase** and **three-phase** converters.

The 2026/27 Lecture 1 tutorial questions are answered in the tutorial *Lectures 1 and 2 tutorial questions*.
