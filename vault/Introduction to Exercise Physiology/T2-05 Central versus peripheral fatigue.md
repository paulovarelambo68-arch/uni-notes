> Compare central and peripheral mechanisms of muscle fatigue, with reference to motor unit recruitment and the size principle, and explain how fatigue can be detected using electromyography (EMG).

**Fatigue** is the inability to maintain power output or force during repeated muscle contractions. This answer compares its central and peripheral mechanisms, relates them to motor unit recruitment and the size principle, and explains detection by electromyography (EMG).

## A. Central fatigue

**Central fatigue** arises within the central nervous system (CNS), upstream of the muscle. Less descending drive means fewer **motor units** (MUs) are activated, and each fires at a lower frequency. A motor unit is one motor neuron plus all the muscle fibres it supplies. CNS arousal can alter this state by facilitating recruitment, through increased motivation or a physical or mental diversion. A crowd's roar at the finish works this way. Excessive endurance training (**overtraining**) causes reduced performance and prolonged fatigue, related to brain **serotonin** activity. The **Central Governor** model places the limit in the conscious and subconscious brain, not the spinal cord or motor unit.

- Origin: CNS, upstream of the muscle
- Fewer MUs recruited; lower MU firing frequency
- Arousal facilitates recruitment
  - Motivation; physical or mental diversion
- Overtraining: reduced performance, prolonged fatigue
  - Related to brain serotonin activity
- Central Governor: conscious and subconscious brain, not spinal cord or MU

## B. Peripheral fatigue

**Peripheral fatigue** arises at or beyond the neuromuscular junction, the nerve-fibre synapse. Neural factors involve the sarcolemma (fibre membrane) and transverse tubules (T-tubules), which carry the action potential (AP) inward. If the Na+/K+ pump cannot keep up, AP amplitude and frequency fall; training improves this. A T-tubule AP block reduces Ca2+ release from the sarcoplasmic reticulum (SR), the fibre's Ca2+ store. Mechanically, high H+ concentration impairs cross-bridge cycling, and a longer relaxation time signals fatigue. Energetically, adenosine triphosphate (ATP) demand outstrips supply; muscle glycogen falls from about 160 to 20 mmol/kg over 3 hours. Yet ATP use slows faster than ATP generation, so the cell never runs out, like a driver easing off before the tank empties.

- Origin: at or beyond the neuromuscular junction
- Neural: sarcolemma and T-tubules
  - Na+/K+ pump fails to maintain AP amplitude and frequency; trainable
  - T-tubule AP block: less Ca2+ released from SR
- Mechanical: high H+ impairs cross-bridges; longer relaxation time
- Energetic: imbalance between ATP demand and supply
  - Inhibits maximal force, cross-bridge binding to actin, SR Ca2+ release
  - Glycogen ~160 to ~20 mmol/kg over 3 h
- ATP use slows before ATP runs out

```mermaid
flowchart TD
  B["Brain: motivation (central)"] --> S["Spinal cord: reflex drive (central)"]
  S --> N["Peripheral nerve: neuromuscular transmission"]
  N --> M["Sarcolemma: muscle AP"]
  M --> T["T-tubules: Na+, K+"]
  T --> C["SR Ca2+ release"]
  C --> X["Actin-myosin: energy supply, H+"]
  X --> F["Force or power output"]
```

## C. Motor unit recruitment and the size principle

A **motor pool** is all the alpha-motor neurons supplying one muscle; a muscle has 10-1000 MUs. The **size principle** states that motor neurons are recruited in ascending size, smallest first, regardless of effort type. Small slow (S) units are fatigue resistant; fast fatigue-resistant (FR) and fast fatigable (FF) units follow. Type I fibres cover exercise up to 40% of maximal oxygen uptake (VO2max), Type IIa 40-75%, and Type IIx above 75%. Recruiting IIx fibres raises lactate and H+, linking recruitment to peripheral fatigue. In the medial gastrocnemius, running needs about 25% of maximal force but recruits about 60% of MUs. As active units fatigue, more and larger units are recruited to hold force, like calling in reserves.

- Motor pool: all alpha-motor neurons of one muscle; 10-1000 MUs
- Size principle: smallest first, largest last, regardless of effort
- Recruitment by intensity: I up to 40%, IIa 40-75%, IIx above 75% VO2max
  - IIx recruitment: more lactate and H+
- Gastrocnemius running: ~25% of max force, ~60% of MUs
- During fatigue: extra, larger units recruited to hold force

|                   | Slow (S)               | Fast fatigue-resistant (FR)         | Fast fatigable (FF)       |
| ----------------- | ---------------------- | ----------------------------------- | ------------------------- |
| Fibre profile     | Slow oxidative, Type I | Fast oxidative glycolytic, Type IIa | Fast glycolytic, Type IIx |
| Motor neuron size | Small                  | Medium                              | Large                     |
| Innervation ratio | Low                    | Medium                              | High                      |
| Twitch            | Slow, low force        | Fast, moderate force                | Fast, high force          |
| Fatigability      | Resistant over 60 min  | Declines gradually                  | Easily fatigable          |
| Recruited at      | Up to 40% VO2max       | 40-75% VO2max                       | Above 75% VO2max          |

## D. Detecting fatigue with EMG

**Surface EMG** records the electrical activity of fibres beneath the electrodes, in microvolts (uV); it does not measure force. Two electrodes 1-2 cm apart, aligned with the fibres, feed a **differential amplifier**. This subtracts the two inputs, cancelling shared noise, and amplifies the difference. A normal signal spans 10-500 Hz, with dominant energy at 50-150 Hz. At constant moment, sustained contractions show two fatigue changes. Amplitude rises, through extra MU recruitment, an initial rise in firing rate, MU synchronisation and central drive compensation. The spectrum shifts to lower frequencies, its peak moving from about 100 Hz towards 60 Hz. Slower muscle AP conduction, as H+ and K+ accumulate, probably causes this [not in slides].

- Records muscle excitation in microvolts, not force
- Electrodes 1-2 cm apart, parallel to the fibres
- Differential amplifier: subtracts inputs, amplifies the difference
- Normal signal: 10-500 Hz, dominant 50-150 Hz
- Fatigue at constant moment:
  - Amplitude increases: recruitment, firing rate, synchronisation, central drive
  - Spectrum shifts lower: peak ~100 Hz towards ~60 Hz
- Likely cause: slower muscle AP conduction [not in slides]

![[T2-05_slide11_emg_fatigue_spectrum_shift.png]]

## Conclusion

Central fatigue reduces neural drive; peripheral fatigue impairs excitation, Ca2+ release and cross-bridge energetics. The size principle shapes which units fatigue; EMG shows fatigue as rising amplitude and lower frequencies.

> [!info] Connections
> - **Nutrition against fatigue factors**: a review of gold-medal performance matches each fatigue factor to a strategy (links to T2-09).
>   - Muscle acidosis: acute bicarbonate loading, chronic beta-alanine.
>   - Phosphocreatine (PCr) depletion: creatine supplementation.
>   - Carbohydrate (CHO) depletion: 30-60 g/h, or 60-90 g/h in long events.
>   - Suboptimal CNS activity: caffeine, CHO mouth sensing to lower perceived exertion.
> - **Fuel by duration**: at 65% VO2max, muscle glycogen's share of energy falls to near zero by 4 h, replaced by blood glucose and plasma free fatty acids. Perceived exertion climbs from moderate to exhaustive as glycogen falls (links to T2-09).
> - **ATP budget of contraction**: cross-bridge cycling uses 65-70% of ATP, Ca2+ pumps 20-30% and Na+/K+ pumps 5-10%. These are the same three peripheral fatigue sites (links to K2).
> - **Fibre type profiles**: world-class marathon runners are about 80% Type I and sprinters about 20% Type I, so fatigue resistance is partly set by fibre mix (links to K1).
> - **EMG processing and placement**: raw signal gives timing, rectification gives amplitude, smoothing gives trend and onset. Place electrodes on the belly midline, away from tendon and muscle edge, to limit cross-talk (links to M1, B3).
> - **EMG-force relationship**: EMG amplitude often rises linearly with force, but many exceptions are curvilinear. Amplitude reflects both recruitment and firing rate (links to M1).
> - **Clinical EMG**: needle EMG of denervated muscle shows giant units and a reduced interference pattern. Myopathy shows small polyphasic units with a full interference pattern; both show fibrillation at rest (links to T2-07).
> - **Central pattern generators (CPGs)**: spinal circuits produce rhythmic locomotor output without oscillatory input. Spinalised cats step with full weight-bearing if sensory feedback is preserved (links to M2).
