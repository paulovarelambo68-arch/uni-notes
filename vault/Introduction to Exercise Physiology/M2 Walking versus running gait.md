
> Discuss the biomechanical differences between walking and running gait cycles. Include in your answer differences in the phases of the gait cycle, the role of ground reaction forces and mechanical energy exchange.

A **gait cycle** runs from initial contact of one foot to the next initial contact of the same foot. Walking and running differ in phase timing, ground reaction forces (GRF) and mechanical energy exchange.

## Phases of the gait cycle

Both gaits alternate a **stance phase** and a **swing phase**, each divided into sub-phases. Walking stance runs from **initial contact (IC)** to toe off, 0–60% of the cycle. It has four sub-phases: **loading response** (0–10%), **mid-stance** (10–30%), **terminal stance** (30–50%) and **pre-swing** (50–60%). Swing (60–100%) has three: **initial swing** (60–73%), **mid-swing** (73–87%) and **terminal swing** (87–100%). Loading response and pre-swing are the two **double support** periods. Running stance is shorter (0–40%), split into **absorption** (IC to midstance) and **propulsion** (midstance to toe off). The remaining 60% has no support: **float** (40–55%), swing (55–80%), then float again (80–100%).

![[slide04_typical_gait_cycle.png]]
![[slide17_running_gait_cycle_fig8-5.png|700]]

## Ground reaction forces

In walking, vertical GRF forms an **M-shaped curve** with two peaks near 1.1 times body weight (BW). The first peak reflects loading, a midstance trough dips below BW, and the second peak reflects push-off. Horizontal GRF brakes the body at IC and propels it forward late in single stance. Running replaces the M with a single, larger midstance peak of about 2–3 BW [not in slides]. Heel strikers add a sharp **impact peak** with a high loading rate, absent in forefoot strikers at 3.5 m/s. GRF peaks rise with running speed from 2.7 to 3.7 m/s.

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#1f4e9c, #7fb3ff, #c0392b, #f39c12"}}}}%%
xychart-beta
    title "GRF under one foot: walking vs running"
    x-axis "% of gait cycle" 0 --> 100
    y-axis "GRF (x body weight)" -0.5 --> 3
    line "Walking vertical" [0, 0.7, 1.1, 1.05, 0.9, 0.78, 0.75, 0.78, 0.9, 1.05, 1.1, 0.6, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    line "Walking horizontal" [0, -0.15, -0.2, -0.18, -0.12, -0.05, 0, 0.05, 0.1, 0.15, 0.2, 0.12, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    line "Running vertical" [0, 1.5, 1.4, 2.0, 2.5, 2.4, 1.8, 0.9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    line "Running horizontal" [0, -0.3, -0.4, -0.25, 0, 0.2, 0.3, 0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

## Mechanical energy exchange

**Kinetic energy (KE)** is the energy of movement (KE = ½mv²): the faster the centre of mass (CoM) moves, the more KE it has. **Potential energy (PE)** is energy stored by height against gravity (PE = mgh): the higher the CoM is raised, the more PE it stores, ready to be released as it falls.f

Walking works like an **inverted pendulum**, with the CoM vaulting over a stiff stance leg. As the CoM rises to its highest point at midstance, it slows down. KE is converted into PE, so PE is at its maximum and KE at its minimum. The body then falls forward and down into double support, where the CoM is lowest. PE is converted back into KE, so the body speeds up again. KE and PE are therefore **out of phase**: when one peaks, the other is at its lowest. Like a cyclist gaining speed downhill and losing it uphill, the body trades height for speed and back each step. This makes walking very efficient.

Running works like a **spring-mass model**, with the leg acting as a spring. After landing, the CoM drops and slows at the same time, so PE and KE fall together. The leg-spring compresses from initial length (L0) to minimal length (Lmin) at midstance, where the CoM is lowest and GRF peaks. At push-off the spring recoils, and the CoM rises and speeds up, so PE and KE rise together. The CoM reaches its highest point in the aerial phase. KE and PE are therefore **in phase**, so they cannot trade with each other. Instead, the energy lost during braking is stored as **elastic energy** in muscles and tendons and returned at push-off. Running is not inefficient; it simply uses a different mechanism.

```mermaid
flowchart LR
  subgraph P["Walking: inverted pendulum"]
    P1["CoM vaults over stiff leg"] --> P2["Midstance: PE max, KE min"] --> P3["Out of phase: PE and KE exchange"]
  end
  subgraph S["Running: spring-mass"]
    S1["Leg spring compresses L0 to Lmin"] --> S2["Midstance: PE and KE both min"] --> S3["In phase: tendons store and return energy"]
  end
```

## Elastic energy, speed and control

Running is not inefficient; it simply uses a different energy-saving mechanism. During stance, muscles and tendons stretch, store **elastic energy** and return it at push-off, much like a compressed spring. Carbon-plate racing shoes add midsole energy return, saving about 4% of the metabolic energy cost of running. Speed equals stride length times stride frequency. As walking speed rises, stance and double support progressively shrink until gait switches to running near 2 m/s [not in slides]. Spinal **central pattern generators (CPGs)** produce the basic stepping rhythm for both gaits, adjusted by descending commands and sensory feedback.

## Conclusion

Walking is a pendular gait with double support and an M-shaped GRF. Running is a bouncing, spring-like gait with float phases, one larger GRF peak and elastic recoil.

> [!info] Connections
> - **Muscles in gait**: walking starts as a gait command in the central nervous system. It passes to the peripheral nerves, motor neurons and muscle fibres. Muscles contract and generate forces across joints, skeletal segments regulate those forces and moments, and the result is GRF.
>   - Gluteus maximus and hamstrings act as hip extensors at initial contact, preventing hyperextension of the knees.
>   - Quadriceps act as knee extensors, controlling knee flexion.
>   - Triceps surae is active in late midstance to control dorsiflexion.
>   - Tibialis anterior is active in swing and loading response to control ankle plantarflexion.
>   - Iliopsoas acts as a hip flexor in initial and mid-swing.
>   - Muscle force cannot be estimated directly from the intensity of the EMG signal.
> - **Pathological gait**: gait alters with deformity, injury, weakness, disease or pain. Loss of dorsiflexion could suggest L5 nerve root compression, peroneal nerve compression, stroke or multiple sclerosis. Normal step width is 8–10 cm and normal foot angle (toe-out) is 5–7°. Comparing right and left step lengths tests symmetry.
>   - **Antalgic**: painful gait after lower-limb injury. Stance is shorter on the injured limb and swing shorter on the uninjured limb. Velocity and cadence fall ("limping").
>   - **Arthrogenic**: abnormal joint motion, for example knee stiffness, so the knee cannot flex enough for the toes to clear the ground.
>   - **Ataxic**: cerebellar dysfunction. Step width is wide and movements are jerky, irregular and uncoordinated, with lurching or staggering.
>   - **Hemiplegic**: one-sided weakness in flexion and dorsiflexion, so the affected leg swings outwards in a circle.
>   - **Parkinsonian**: basal ganglia disorder with flexion rigidity of hips, shoulders and knees and bradykinesia (short rapid steps). Step length shortens on both sides symmetrically.
>   - **Foot drop (steppage)**: weak or paralysed dorsiflexors in early swing, so the toes point down or may not clear the ground. Causes include ALS, lower motor neuron lesions, cauda equina, L5 compression and peripheral neuropathy.
>   - **Short leg**: unequal leg length shifts the body towards the short side, with pelvic tilt and limping. People compensate by toe walking, foot supination or exaggerated hip flexion on the unaffected side.
> - **Development and ageing**: a young child needs 11–15 months to learn to stand and walk. Gait depends on age, height, weight, sex, walking speed, strength, flexibility and aerobic conditioning. It alters with decreased strength, decreased balance or disease, and older adults may need a cane or walker. Running needs greater balance, muscle strength and joint range of movement, so being able to walk does not mean being able to run (links to M4).