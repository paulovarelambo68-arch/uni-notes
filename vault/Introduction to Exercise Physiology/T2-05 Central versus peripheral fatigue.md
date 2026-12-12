> Compare central and peripheral mechanisms of muscle fatigue, with reference to motor unit recruitment and the size principle, and explain how fatigue can be detected using electromyography (EMG).

**Fatigue** is the inability to maintain force or power during repeated contractions. This answer compares central and peripheral causes, links them to recruitment and the size principle, and explains EMG detection.

## A. Central fatigue

Central fatigue arises in the central nervous system (CNS). Fewer **motor units** (MUs: one motor neuron plus all its fibres) are activated, and they fire less often.

- Fewer MUs activated; lower MU firing frequency
- CNS arousal can ease fatigue by helping MU recruitment
  - Increased motivation; physical or mental diversion
- Overtraining: reduced performance and prolonged fatigue, linked to brain serotonin
- **Central Governor** model: the brain sets the limit, not spinal cord or MU

## B. Peripheral fatigue

Peripheral fatigue arises in the nerve and muscle, with neural, mechanical and energetic causes. ATP (the cell's energy molecule) use slows faster than ATP generation, so the cell never runs out.

- Neural: Na+/K+ pump cannot maintain action potential (AP) size and frequency; trainable
- Neural: AP block in T-tubules reduces Ca2+ release from sarcoplasmic reticulum (SR)
- Mechanical: high H+ impairs cross-bridge cycling; longer relaxation time signals fatigue
- Energetic: ATP supply lags demand, reducing force, actin binding and SR Ca2+ release
- Muscle glycogen falls from ~160 to ~20 mmol/kg over 3 h

```mermaid
flowchart TD
  A["Brain and spinal cord (central)"] --> B["Peripheral nerve"]
  B --> C["Sarcolemma and T-tubules"]
  C --> D["SR Ca2+ release"]
  D --> E["Actin-myosin"]
  E --> F["Force output"]
```

## C. Motor unit recruitment and the size principle

A **motor pool** is all the alpha-motor neurons supplying one muscle (10-1000 MUs). The **size principle** says neurons are recruited smallest first, largest last, regardless of effort type.

| MU type | Fibre | Fatigue | Recruited at |
| --- | --- | --- | --- |
| Slow (S) | Type I | Resistant | Up to 40% VO2max |
| Fast fatigue-resistant (FR) | Type IIa | Intermediate | 40-75% VO2max |
| Fast fatigable (FF) | Type IIx | Easily fatigable | Above 75% VO2max |

- VO2max: maximal oxygen uptake
- Recruiting IIx fibres raises lactate and H+, feeding peripheral fatigue
- Gastrocnemius running: ~25% of max force, but ~60% of MUs recruited

## D. Detecting fatigue with EMG

**Surface EMG** records the electrical activity of muscle under the electrodes, in microvolts (uV); it does not measure force. In fatigue, with moment held steady, amplitude rises and frequencies shift lower.

- Two electrodes 1-2 cm apart, aligned with the fibres
- **Differential amplifier**: subtracts the two inputs, cancelling shared noise, amplifies the difference
- Normal signal: 10-500 Hz, dominant energy 50-150 Hz
- Amplitude rises: more MUs, initially higher firing rate, MU synchronisation, central drive
- Spectrum shifts lower: peak moves from ~100 Hz towards ~60 Hz

![[T2-05_slide11_emg_fatigue_spectrum_shift.png|524]]

## Conclusion

Central fatigue cuts neural drive; peripheral fatigue impairs excitation, Ca2+ release and energetics; recruitment follows size; EMG shows rising amplitude and lower frequencies.
