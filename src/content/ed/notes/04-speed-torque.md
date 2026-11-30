# Speed–torque characteristics and four-quadrant operation

*Lecture 3 · EEU 08102 Electric Drives*

## Speed–torque characteristics of electric motors

<figure class="fig"><svg viewBox="0 0 600 330" role="img" aria-label="Speed–torque characteristics of electric motors: I synchronous, II DC shunt or separately excited, III DC series, IV induction."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="60" y1="300" x2="560" y2="300" class="d-ax" marker-end="url(#ah)"/><line x1="60" y1="300" x2="60" y2="30" class="d-ax" marker-end="url(#ah)"/><text x="560" y="322" text-anchor="end" class="d-t">Torque T</text><text x="68" y="34" class="d-t">Speed n</text><polyline class="d-a" points="60.0,80.0 470.0,80.0"/><text x="476" y="84" text-anchor="start" class="d-t s a">I  Synchronous</text><polyline class="d-c" points="60.0,110.0 470.0,140.0"/><text x="476" y="144" text-anchor="start" class="d-t s c">II  DC shunt</text><polyline class="d-r" points="78.0,77.8 82.0,100.6 86.0,120.0 90.0,136.7 94.0,151.2 98.0,163.9 102.0,175.0 106.0,184.8 110.0,193.5 114.0,201.2 118.0,208.2 122.0,214.4 126.0,220.0 130.0,225.1 134.0,229.7 138.0,233.9 142.0,237.7 146.0,241.2 150.0,244.4 154.0,247.4 158.0,250.1 162.0,252.7 166.0,255.0 170.0,257.2 174.0,259.2 178.0,261.1 182.0,262.8 186.0,264.4 190.0,266.0 194.0,267.4 198.0,268.8 202.0,270.0 206.0,271.2 210.0,272.3 214.0,273.4 218.0,274.4 222.0,275.3 226.0,276.2 230.0,277.0 234.0,277.8 238.0,278.6 242.0,279.3 246.0,280.0 250.0,280.7 254.0,281.3 258.0,281.9 262.0,282.4 266.0,283.0 270.0,283.5 274.0,284.0 278.0,284.4 282.0,284.9 286.0,285.3 290.0,285.7 294.0,286.1 298.0,286.5 302.0,286.9 306.0,287.2 310.0,287.5 314.0,287.9 318.0,288.2 322.0,288.5 326.0,288.8 330.0,289.0 334.0,289.3 338.0,289.5 342.0,289.8 346.0,290.0 350.0,290.3 354.0,290.5 358.0,290.7 362.0,290.9 366.0,291.1 370.0,291.3 374.0,291.5 378.0,291.7 382.0,291.9 386.0,292.0 390.0,292.2 394.0,292.3 398.0,292.5 402.0,292.7 406.0,292.8 410.0,292.9 414.0,293.1 418.0,293.2 422.0,293.3 426.0,293.5 430.0,293.6 434.0,293.7 438.0,293.8 442.0,293.9 446.0,294.0 450.0,294.2 454.0,294.3 458.0,294.4 462.0,294.5 466.0,294.6 470.0,294.6 474.0,294.7 478.0,294.8"/><text x="470" y="262" text-anchor="start" class="d-t s r">III  DC series</text><polyline class="d-b" points="60.0,50.0 80.8,52.5 101.3,55.0 121.5,57.5 141.1,60.0 160.0,62.5 178.0,65.0 195.0,67.5 210.9,70.0 225.7,72.5 239.3,75.0 251.7,77.5 262.9,80.0 272.8,82.5 281.7,85.0 289.4,87.5 296.1,90.0 301.8,92.5 306.6,95.0 310.5,97.5 313.7,100.0 316.1,102.5 317.9,105.0 319.1,107.5 319.8,110.0 320.0,112.5 319.8,115.0 319.2,117.5 318.3,120.0 317.2,122.5 315.7,125.0 314.1,127.5 312.3,130.0 310.3,132.5 308.2,135.0 305.9,137.5 303.6,140.0 301.2,142.5 298.8,145.0 296.3,147.5 293.7,150.0 291.1,152.5 288.5,155.0 285.9,157.5 283.4,160.0 280.8,162.5 278.2,165.0 275.6,167.5 273.0,170.0 270.5,172.5 268.0,175.0 265.5,177.5 263.1,180.0 260.6,182.5 258.2,185.0 255.9,187.5 253.6,190.0 251.3,192.5 249.0,195.0 246.8,197.5 244.6,200.0 242.5,202.5 240.4,205.0 238.3,207.5 236.2,210.0 234.2,212.5 232.3,215.0 230.3,217.5 228.4,220.0 226.5,222.5 224.7,225.0 222.9,227.5 221.1,230.0 219.4,232.5 217.7,235.0 216.0,237.5 214.4,240.0 212.7,242.5 211.1,245.0 209.6,247.5 208.0,250.0 206.5,252.5 205.1,255.0 203.6,257.5 202.2,260.0 200.8,262.5 199.4,265.0 198.0,267.5 196.7,270.0 195.4,272.5 194.1,275.0 192.8,277.5 191.6,280.0 190.4,282.5 189.2,285.0 188.0,287.5 186.8,290.0 185.7,292.5 184.5,295.0 183.4,297.5 182.4,300.0"/><text x="330" y="190" text-anchor="start" class="d-t s b">IV  Induction</text><line x1="320" y1="300" x2="320" y2="112" class="d-mut"/><text x="320" y="320" text-anchor="middle" class="d-t s">Tmax</text></svg><figcaption>Speed–torque characteristics of electric motors: I synchronous, II DC shunt or separately excited, III DC series, IV induction.</figcaption></figure>

| Curve | Motor | Behaviour |
|---|---|---|
| I | Synchronous or reluctance | **Constant speed** at steady state, whatever the load torque |
| II | DC shunt or separately excited | Speed **falls slightly** as load torque rises |
| III | DC series | Speed falls steeply with torque: $n \propto \dfrac{1}{\sqrt{T}}$ (from $T \propto I^2$ and $n \propto 1/I$) |
| IV | Induction | As speed falls from synchronous, torque **rises almost linearly** up to $T_{max}$, then speed **collapses** |

> In electric drive applications, the motor must be chosen so its characteristic **matches the load**.

## Joint characteristics of motor and load

When a motor drives a mechanical load, the system settles where the **motor curve meets the load curve**.

<figure class="fig"><svg viewBox="0 0 600 340" role="img" aria-label="Speed–torque characteristics of a motor and two mechanical loads. Three motor characteristics CC1, CC2 and CC3 fall with torque. A fan load curve rises with speed and crosses them at F1, F2 and F3. A hoist load is a vertical line at constant torque and crosses them at H1, H2 and H3."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="60" y1="300" x2="575" y2="300" class="d-ax" marker-end="url(#ah)"/><line x1="60" y1="300" x2="60" y2="22" class="d-ax" marker-end="url(#ah)"/><text x="572" y="322" text-anchor="end" class="d-t">Torque</text><text x="68" y="28" class="d-t">Speed</text><line x1="335.0" y1="69.0" x2="335.0" y2="318" class="d-b"/><text x="343.0" y="75.0" class="d-t s b">Hoist load</text><polyline class="d-a" points="75.0,41.5 82.5,50.0 90.0,57.2 97.5,63.5 105.0,69.0 112.5,73.9 120.0,78.2 127.5,82.0 135.0,85.5 142.5,88.6 150.0,91.5 157.5,94.1 165.0,96.5 172.5,98.7 180.0,100.7 187.5,102.6 195.0,104.4 202.5,106.0 210.0,107.5 217.5,108.9 225.0,110.3 232.5,111.5 240.0,112.7 247.5,113.8 255.0,114.8 262.5,115.8 270.0,116.8 277.5,117.7 285.0,118.5 292.5,119.3 300.0,120.1 307.5,120.8 315.0,121.5 322.5,122.2 330.0,122.8 337.5,123.4 345.0,124.0 352.5,124.6 360.0,125.1 367.5,125.6 375.0,126.1 382.5,126.6 390.0,127.1 397.5,127.5 405.0,127.9 412.5,128.3 420.0,128.7 427.5,129.1 435.0,129.5 442.5,129.9 450.0,130.2 457.5,130.5 465.0,130.9 472.5,131.2 480.0,131.5 487.5,131.8 495.0,132.1 502.5,132.4 510.0,132.6 517.5,132.9 525.0,133.2"/><text x="531.0" y="138.2" class="d-t s a">CC₁</text><polyline class="d-a" points="75.0,81.1 82.5,89.6 90.0,96.8 97.5,103.1 105.0,108.6 112.5,113.5 120.0,117.8 127.5,121.6 135.0,125.1 142.5,128.2 150.0,131.1 157.5,133.7 165.0,136.1 172.5,138.3 180.0,140.3 187.5,142.2 195.0,144.0 202.5,145.6 210.0,147.1 217.5,148.5 225.0,149.8 232.5,151.1 240.0,152.3 247.5,153.4 255.0,154.4 262.5,155.4 270.0,156.4 277.5,157.3 285.0,158.1 292.5,158.9 300.0,159.7 307.5,160.4 315.0,161.1 322.5,161.8 330.0,162.4 337.5,163.0 345.0,163.6 352.5,164.2 360.0,164.7 367.5,165.2 375.0,165.7 382.5,166.2 390.0,166.7 397.5,167.1 405.0,167.5 412.5,167.9 420.0,168.3 427.5,168.7 435.0,169.1 442.5,169.5 450.0,169.8 457.5,170.1 465.0,170.5 472.5,170.8 480.0,171.1 487.5,171.4 495.0,171.7 502.5,172.0 510.0,172.2 517.5,172.5 525.0,172.8"/><text x="531.0" y="177.8" class="d-t s a">CC₂</text><polyline class="d-a" points="75.0,120.7 82.5,129.2 90.0,136.4 97.5,142.7 105.0,148.2 112.5,153.1 120.0,157.4 127.5,161.2 135.0,164.7 142.5,167.8 150.0,170.7 157.5,173.3 165.0,175.7 172.5,177.9 180.0,179.9 187.5,181.8 195.0,183.6 202.5,185.2 210.0,186.7 217.5,188.1 225.0,189.5 232.5,190.7 240.0,191.9 247.5,193.0 255.0,194.0 262.5,195.0 270.0,196.0 277.5,196.9 285.0,197.7 292.5,198.5 300.0,199.3 307.5,200.0 315.0,200.7 322.5,201.4 330.0,202.0 337.5,202.6 345.0,203.2 352.5,203.8 360.0,204.3 367.5,204.8 375.0,205.3 382.5,205.8 390.0,206.3 397.5,206.7 405.0,207.1 412.5,207.5 420.0,207.9 427.5,208.3 435.0,208.7 442.5,209.1 450.0,209.4 457.5,209.7 465.0,210.1 472.5,210.4 480.0,210.7 487.5,211.0 495.0,211.3 502.5,211.6 510.0,211.8 517.5,212.1 525.0,212.4"/><text x="531.0" y="217.4" class="d-t s a">CC₃</text><text x="527.0" y="246.4" text-anchor="middle" class="d-t s a">Motor characteristics</text><polyline class="d-c" points="62.0,276.0 65.3,260.9 68.6,250.2 71.9,241.5 75.2,233.8 78.5,227.0 81.8,220.8 85.1,215.0 88.4,209.6 91.7,204.4 95.0,199.6 98.3,195.0 101.6,190.5 104.9,186.3 108.2,182.2 111.5,178.2 114.8,174.4 118.1,170.6 121.4,167.0 124.7,163.5 128.0,160.0 131.3,156.7 134.6,153.4 137.9,150.2 141.2,147.1 144.5,144.0 147.8,141.0 151.1,138.0 154.4,135.1 157.7,132.2 161.0,129.4 164.3,126.7 167.6,124.0 170.9,121.3 174.2,118.6 177.5,116.0 180.8,113.5 184.1,110.9 187.4,108.4 190.7,106.0 194.0,103.5 197.3,101.1 200.6,98.8 203.9,96.4 207.2,94.1 210.5,91.8 213.8,89.5 217.1,87.3 220.4,85.1 223.7,82.9 227.0,80.7 230.3,78.5 233.6,76.4 236.9,74.3 240.2,72.2 243.5,70.1 246.8,68.0 250.1,66.0 253.4,64.0 256.7,62.0 260.0,60.0"/><text x="256.0" y="50.0" text-anchor="end" class="d-t s c">Fan load (T ∝ n²)</text><circle cx="193.4" cy="104.0" r="5" class="d-dot"/><text x="184.4" y="96.0" text-anchor="end" class="d-t s">F₁</text><circle cx="335.0" cy="123.2" r="5" class="d-dot"/><text x="344.0" y="115.2" class="d-t s">H₁</text><circle cx="156.4" cy="133.3" r="5" class="d-dot"/><text x="147.4" y="125.3" text-anchor="end" class="d-t s">F₂</text><circle cx="335.0" cy="162.8" r="5" class="d-dot"/><text x="344.0" y="154.8" class="d-t s">H₂</text><circle cx="127.1" cy="161.0" r="5" class="d-dot"/><text x="118.1" y="153.0" text-anchor="end" class="d-t s">F₃</text><circle cx="335.0" cy="202.4" r="5" class="d-dot"/><text x="344.0" y="194.4" class="d-t s">H₃</text></svg><figcaption>Speed–torque characteristics of a motor and mechanical loads. CC₁ to CC₃ are the same motor at decreasing voltage. The hoist load (constant torque) settles at H₁, H₂, H₃: only the speed changes. The fan load settles at F₁, F₂, F₃: speed and torque both change.</figcaption></figure>

- Curves $CC_1$, $CC_2$, $CC_3$ are the same motor at **decreasing voltage** ($CC_1$ needs the highest voltage).
- A **hoist** (lift) has a load torque **independent of speed**. With $CC_1$ the operating point is $H_1$. Reducing the voltage moves it to $H_2$, then $H_3$. The **torque stays the same**; only the speed changes.
- The same motor driving a **fan** runs at $F_1$, $F_2$ or $F_3$ depending on the voltage. Here both speed and torque change.

> The speed of a drive is **not set by the motor alone**. It depends just as much on the **load characteristic**.

## Four-quadrant operation

<figure class="fig"><svg viewBox="0 0 600 330" role="img" aria-label="The four quadrants of the speed–torque plane. In I and III the machine motors; in II and IV it brakes as a generator."><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="d-fill"/></marker></defs><line x1="40" y1="170" x2="560" y2="170" class="d-ax" marker-end="url(#ah)"/><line x1="300" y1="310" x2="300" y2="20" class="d-ax" marker-end="url(#ah)"/><text x="556" y="192" text-anchor="end" class="d-t">Torque T</text><text x="308" y="30" text-anchor="start" class="d-t">Speed ω</text><text x="430" y="81" text-anchor="middle" class="d-t b a">I · Forward motoring</text><text x="430" y="103" text-anchor="middle" class="d-t s">T > 0, ω > 0</text><text x="430" y="123" text-anchor="middle" class="d-t s m">Power: machine → load</text><text x="170" y="81" text-anchor="middle" class="d-t b r">II · Forward braking</text><text x="170" y="103" text-anchor="middle" class="d-t s">T < 0, ω > 0</text><text x="170" y="123" text-anchor="middle" class="d-t s m">Power: load → machine</text><text x="170" y="231" text-anchor="middle" class="d-t b a">III · Reverse motoring</text><text x="170" y="253" text-anchor="middle" class="d-t s">T < 0, ω < 0</text><text x="170" y="273" text-anchor="middle" class="d-t s m">Power: machine → load</text><text x="430" y="231" text-anchor="middle" class="d-t b r">IV · Reverse braking</text><text x="430" y="253" text-anchor="middle" class="d-t s">T > 0, ω < 0</text><text x="430" y="273" text-anchor="middle" class="d-t s m">Power: load → machine</text></svg><figcaption>The four quadrants of the speed–torque plane. In I and III the machine motors; in II and IV it brakes as a generator.</figcaption></figure>

| Quadrant | Speed | Torque | Machine acts as | Power flow |
|---|---|---|---|---|
| I | + | + | Motor (forward motoring) | Source → machine → load |
| II | + | − | Generator (forward braking) | Load → machine |
| III | − | − | Motor (reverse motoring) | Source → machine → load |
| IV | − | + | Generator (reverse braking) | Load → machine |

1. **Quadrant I:** machine torque is in the same direction as speed; load torque opposes it. The machine takes electrical power and delivers mechanical power.
2. **Quadrant II:** speed is unchanged but torques reverse. The load torque now acts **with** the speed, so the load drives the machine, which works as a **generator**.
3. **Quadrant III:** speed and torque are both reversed relative to quadrant I, so the machine **motors in reverse**. *Example:* a bi-directional grinder works in quadrants I and III.
4. **Quadrant IV:** torque is as in quadrant I but speed reverses. Power flows from the load to the machine, which works as a **generator**. *Example:* a lift going **down**: speed reverses, torque direction does not.

<figure class="fig img"><img src="images/ed/four-quadrant-power-flow.png" width="960" height="585" loading="lazy" alt="Motor M coupled to a load in each of the four quadrants, showing the directions of speed ω, motor torque Tm, load torque Tl and power flow."><figcaption>Power flow in the four quadrants. In I and III the motor torque Tm acts with the speed ω, so power flows from the motor to the load (motoring). In II and IV Tm opposes ω, so power flows from the load back to the motor (braking).</figcaption></figure>

### Practical example: the hoist (lift)

- A rope wound on a drum on the motor shaft carries the **cage** at one end and a **counterweight** at the other.
- The counterweight is **heavier than the empty cage** but **lighter than the fully loaded cage**, so the motor load is shared in both directions.

| Cage | Direction | Quadrant |
|---|---|---|
| Loaded | Up | I · forward motoring |
| Loaded | Down | IV · reverse braking (the load drives the motor) |
| Empty | Up | II · forward braking (the counterweight drives the motor) |
| Empty | Down | III · reverse motoring |

<figure class="fig img narrow"><img src="images/ed/four-quadrant-hoist.png" width="420" height="381" loading="lazy" alt="A hoist in four quadrants: loaded cage going up (I), empty cage going up (II), empty cage going down (III) and loaded cage going down (IV), with the counterweight, speed ωm, motor torque T and load torque Tl."><figcaption>Four-quadrant operation of a motor driving a hoist. The load torque line Tl1 is for a loaded cage (quadrants I and IV) and Tl2 for an empty cage (quadrants II and III).</figcaption></figure>

## Starting electric motors

The key processes in a controlled drive are **starting, speed control, braking and reversing**.

A motor started at full voltage draws a large **starting current**. The resulting **voltage dip** can disturb other equipment on the same supply, and the extra current **heats the motor**. How much depends on:

- the rms value of the starting current
- how often the motor is started
- the equipment connected
- the type of acceleration cycle and the maximum permitted acceleration

### Methods of starting

1. **Full-voltage (direct-on-line) starting:** full line voltage is applied at once. Used for DC motors up to about **2 kW**, and squirrel-cage induction and synchronous motors up to about **4 to 5 kW**.
2. **Reduced-voltage starting:** a lower voltage limits the starting current and supply dip, then rises to normal. For induction motors:
   - stator resistance starting
   - **star–delta** starting
   - **auto-transformer** starting
   - rotor resistance starting

   Starting torque is reduced.
3. **Increased-torque starting:** in a **wound-rotor** induction motor, extra **rotor resistance** reduces the current while **raising starting torque**, even up to the motor's maximum torque.
4. **Smooth variation of voltage or frequency:** a DC motor can be started by raising its voltage smoothly (for example from an AC motor–DC generator set). Induction and synchronous motors can be started from a variable-frequency source, raising frequency and voltage **in proportion**.

Starters for induction motors (DOL, star–delta, auto-transformer and rotor resistance), with sizing examples, are covered in the chapter **Starting induction motors**.
