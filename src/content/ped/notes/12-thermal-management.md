# Thermal management of power devices

*Lecture 7 · Power electronics devices*

Every power device loses some energy as heat: conduction losses while it is on, and switching losses each time it turns on or off. That heat must flow out of the silicon **junction**, through the device **case**, usually into a **heat sink**, and finally into the surrounding air. If it cannot get out fast enough, the junction temperature rises past its limit (typically **150–175 °C** for silicon MOSFETs and IGBTs; check the datasheet), and the device fails.

## How heat leaves the device

- **Conduction:** through solids, from the junction to the case, and through the thermal pad or paste into the heat sink.
- **Convection:** from the heat sink fins into the moving air. A **fan** greatly increases this.
- **Radiation:** from the hot surfaces, which helps most with large, dark heat sinks.

A typical mounting is a MOSFET with a metal case, then a thin **thermal conductor** (pad or paste), then a finned **heat sink**.

## The thermal equivalent circuit

Heat flow behaves like current in a resistor network. Each layer has a **thermal resistance** in °C/W: the temperature rise across it per watt of heat passing through.

<figure class="fig"><svg viewBox="0 0 600 360" role="img" aria-label="Thermal equivalent circuit: the power loss P flows like a current from the junction through the thermal resistances junction-to-case, case-to-heat-sink and heat-sink-to-ambient, to the ambient temperature."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><circle cx="200" cy="40" r="16" class="d-box"/><line x1="200" y1="50" x2="200" y2="30" class="d-ax" marker-end="url(#ah)"/><text x="174" y="45" text-anchor="end" class="d-t s">Power loss P (W)</text><line x1="200" y1="56" x2="200" y2="70" class="d-ax"/><circle cx="200" cy="70" r="4" class="d-dot"/><line x1="210" y1="70" x2="260" y2="70" class="d-mut"/><text x="266" y="75" class="d-t s">T<tspan dy="4" font-size="10">j</tspan> junction</text><polyline class="d-r" points="200,70 200,80.5 209,84.6 191,92.8 209,100.9 191,109.1 209,117.2 191,125.4 200,129.5 200,140"/><text x="182" y="110.0" text-anchor="end" class="d-t s">R<tspan dy="4" font-size="10">j-c</tspan></text><circle cx="200" cy="140" r="4" class="d-dot"/><line x1="210" y1="140" x2="260" y2="140" class="d-mut"/><text x="266" y="145" class="d-t s">T<tspan dy="4" font-size="10">c</tspan> case</text><polyline class="d-a" points="200,140 200,150.5 209,154.6 191,162.8 209,170.9 191,179.1 209,187.2 191,195.4 200,199.5 200,210"/><text x="182" y="180.0" text-anchor="end" class="d-t s">R<tspan dy="4" font-size="10">c-hs</tspan></text><circle cx="200" cy="210" r="4" class="d-dot"/><line x1="210" y1="210" x2="260" y2="210" class="d-mut"/><text x="266" y="215" class="d-t s">T<tspan dy="4" font-size="10">hs</tspan> heat sink</text><polyline class="d-c" points="200,210 200,220.5 209,224.6 191,232.8 209,240.9 191,249.1 209,257.2 191,265.4 200,269.5 200,280"/><text x="182" y="250.0" text-anchor="end" class="d-t s">R<tspan dy="4" font-size="10">hs-amb</tspan></text><circle cx="200" cy="280" r="4" class="d-dot"/><line x1="210" y1="280" x2="260" y2="280" class="d-mut"/><text x="266" y="285" class="d-t s">T<tspan dy="4" font-size="10">a</tspan> ambient</text><line x1="200" y1="280" x2="200" y2="296" class="d-ax"/><circle cx="200" cy="312" r="16" class="d-box"/><text x="200" y="308" text-anchor="middle" class="d-t s">+</text><text x="200" y="324" text-anchor="middle" class="d-t s">−</text><line x1="200" y1="328" x2="200" y2="342" class="d-ax"/><line x1="186" y1="342" x2="214" y2="342" class="d-ax"/><line x1="192" y1="348" x2="208" y2="348" class="d-ax"/><text x="174" y="317" text-anchor="end" class="d-t s">Ambient temperature</text><text x="430" y="110" class="d-t s m">Heat flow ↔ current</text><text x="430" y="134" class="d-t s m">Temperature ↔ voltage</text><text x="430" y="158" class="d-t s m">°C/W ↔ ohms</text></svg><figcaption>Thermal equivalent circuit. The power loss flows like a current through the thermal resistances in series. Each node temperature is the one below it plus P × R.</figcaption></figure>

$$\boxed{T_j = T_a + P_{loss}\left(R_{j\text{-}c} + R_{c\text{-}hs} + R_{hs\text{-}amb}\right)}$$

With no heat sink, a single datasheet value $R_{j\text{-}amb}$ replaces the chain: $T_j = T_a + P_{loss}R_{j\text{-}amb}$.

**Sizing a heat sink.** Rearranging gives the **largest** heat-sink resistance that keeps the junction at or below a target $T_{j,max}$:

$$R_{hs\text{-}amb} \le \frac{T_{j,max} - T_a}{P_{loss}} - R_{j\text{-}c} - R_{c\text{-}hs}$$

## Worked examples: a MOSFET losing 6 W at 25 °C ambient

### Case 1: no heat sink

$R_{j\text{-}amb} = 62.5$ °C/W.

$$T_j = 25 + 62.5 \times 6 = 400\ °\text{C}$$

This is far above any silicon limit, so the device would be destroyed. **A 6 W loss needs a heat sink.**

### Case 2: heat sink, natural cooling

$R_{j\text{-}c} = 0.83$, $R_{c\text{-}hs} = 1.1$, $R_{hs\text{-}amb} = 10.62$ °C/W (total 12.55 °C/W). Working up from the ambient:

- heat sink: $T_{hs} = 25 + 10.62 \times 6 = 88.72$ °C
- case: $T_c = 88.72 + 1.1 \times 6 = 95.32$ °C
- junction: $T_j = 95.32 + 0.83 \times 6 = 100.3$ °C

### Case 3: heat sink with a fan

The fan lowers $R_{hs\text{-}amb}$ to 5.85 °C/W (total 7.78 °C/W):

- heat sink: $T_{hs} = 25 + 5.85 \times 6 = 60.1$ °C
- case: $T_c = 60.1 + 1.1 \times 6 = 66.7$ °C
- junction: $T_j = 66.7 + 0.83 \times 6 = 71.68$ °C

| Case | Total R (°C/W) | $T_j$ (°C) |
|---|---|---|
| No heat sink | 62.5 | 400 |
| Heat sink, natural cooling | 12.55 | 100.3 |
| Heat sink with fan | 7.78 | 71.7 |

**Takeaways:**

- The heat sink does almost all the work: it takes the total resistance from 62.5 to 12.55 °C/W.
- The fan then only reduces $R_{hs\text{-}amb}$, but that is the largest term, so $T_j$ drops another 29 °C.
- $R_{j\text{-}c}$ and $R_{c\text{-}hs}$ cannot be improved by a better heat sink. $R_{c\text{-}hs}$ depends on mounting, so a good thermal pad and screw torque matter.

**(Added) What heat sink is enough?** For $T_{j,max} = 150$ °C: $R_{hs\text{-}amb} \le \dfrac{150 - 25}{6} - 0.83 - 1.1 = 18.9$ °C/W. To keep a safer margin at $T_j = 100$ °C: $R_{hs\text{-}amb} \le 12.5 - 1.93 = 10.6$ °C/W. That is about the natural-cooling sink in Case 2.
