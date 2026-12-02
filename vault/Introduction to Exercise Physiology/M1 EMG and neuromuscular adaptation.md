
> Evaluate the role of electromyography (EMG) in understanding neuromuscular adaptations to resistance training. In your answer, discuss the physiological basis of EMG signals, methodological considerations in EMG data collection and interpretation, and how EMG findings contribute to our understanding of motor unit recruitment, fatigue, and training specificity.

> [!tip] Plan
> Signal · Placement · Processing · Recruitment · Fatigue · Synchronisation · Specificity · Limits

**Electromyography (EMG)** is the detection, analysis and use of the electrical signal emanating from contracting muscles. This answer evaluates its physiological basis, methodology, and what it reveals about recruitment, fatigue and training specificity.

## Physiological basis of the signal

When α-motor neurons fire, the fibres of each motor unit generate action potentials along the sarcolemma. **Surface EMG (sEMG)** detects this excitation under the electrode as a voltage in microvolts (μV). The signal is the sum of many **motor unit action potentials** [not in slides]. Before amplification, amplitude ranges 0–10 mV. Frequency spans 10–500 Hz, with dominant energy at 50–150 Hz and a peak near 80–100 Hz. Rising amplitude probably reflects combined **recruitment** of more motor units and higher **firing rate**. EMG records electrical activity, not force; it shows how the central nervous system chooses to use a muscle.

## Collection and interpretation

sEMG is quick, comfortable and needs no medical supervision. However, it suits only superficial muscles and suffers **cross-talk** from neighbouring muscles. There is no standard electrode placement, and the equipment may alter movement patterns. Electrodes should sit away from the tendon and the muscle edge, parallel to the fibres for accurate conduction velocity. Standard processing runs raw signal, then **rectification**, then **smoothing**. Raw data give on/off timing, rectified data give amplitude, and smoothed data show trend, onset and rate of activation. Amplitude is normalised to a maximal voluntary contraction before comparing sessions or people [not in slides].

```mermaid
flowchart LR
  A[Motor neuron drive] --> B[Fibre action potentials]
  B --> C[Surface electrode, μV]
  C --> D[Raw: on/off timing]
  D --> E[Rectified: amplitude]
  E --> F[Smoothed: trend, onset]
  B -.-> G[Force: NOT measured]
```

Redraw: six boxes left to right joined by arrows, plus a dashed arrow from "Fibre action potentials" down to a "Force: NOT measured" box.

## Motor unit recruitment

A **motor unit** is a motor neuron and all the fibres it innervates; all α-motor neurons supplying one muscle form its **motor pool**. The **size principle** states that motor neurons are recruited smallest first and largest last, regardless of effort type. Recruitment therefore progresses Type I → IIa → IIx. Type I fibres suffice up to 40% of maximal oxygen uptake (VO2max), IIa join at 40–75%, and IIx above 75%. In medial gastrocnemius, running needs ~25% of maximal force but recruits ~60% of motor units. The EMG–force relationship is therefore not always linear, so amplitude cannot be read as force.

## Fatigue

**Fatigue** is the inability to maintain power or force during repeated contractions. As motor units fatigue, EMG frequency content shifts toward lower frequencies while amplitude increases. Proposed causes are extra recruitment, an initially higher firing rate, **synchronisation** and central drive compensation. Slower conduction velocity, partly from H+ accumulation, also lowers frequency [not in slides]. **Central fatigue** reduces the number and firing frequency of active motor units, and is linked to brain serotonin and the "Central Governor" model. **Peripheral fatigue** includes Na+/K+ pump failure, T-tubule action potential block, reduced Ca2+ release and high H+.

## Neural adaptations and training specificity

Early strength gains are mainly neural: learning, coordination and better recruitment of prime movers. Strength can rise without hypertrophy, because it is a property of the motor system. Resistance training shifts motor units from **asynchronous** to **synchronous** recruitment, improving rate of force development. It also raises recruitment, neural drive and **rate coding**, and reduces inhibitory impulses. Increased EMG amplitude with little change in muscle size is the classic evidence [not in slides]. Adaptations are specific: 2–10 repetition maximum (RM) loads build strength, while 20+ RM builds endurance. However, sEMG cannot separate synchronisation, recruitment and rate coding.

EMG is a valuable, non-invasive window on neural drive, recruitment and fatigue. Its value depends on careful placement, processing and normalisation, and its findings must be paired with force measurement.

> [!question] Variants
> 1. "Describe how EMG is recorded and processed, and explain what it reveals about muscle fatigue." Keep Physiological basis, Collection and interpretation, and Fatigue (expand central versus peripheral). Shrink Motor unit recruitment to the size principle. Drop Neural adaptations.
> 2. "Discuss the neural mechanisms behind early strength gains with resistance training." Keep Neural adaptations and Motor unit recruitment. Merge Physiological basis and Collection into one short "EMG as evidence" block. Add the neural-then-hypertrophy timeline (Powers Fig 13.16) and the mTOR and satellite cell contrast.