> Describe the structure and function of the muscle spindle and the Golgi tendon organ, and explain the spinal reflexes they mediate.

**Muscle spindles** and **Golgi tendon organs** (GTOs) are sensory receptors that report muscle length and tendon tension to spinal cord circuits. This answer covers their structure, gamma coactivation, the stretch reflex and the Golgi tendon reflex.

## A. Muscle spindle: structure and afferents

The **muscle spindle apparatus** is a length receptor that lies among the force-producing **extrafusal fibres**. A connective tissue capsule encloses thin, specialised muscle cells called **intrafusal fibres**. There are two types. The **nuclear bag fibre** has its nuclei clustered centrally, and **nuclear chain fibres** have their nuclei in a row. Two sensory (afferent) neurons coil around them: **primary (type Ia)** endings on the bag fibre and **secondary (type II)** endings on the chain fibres. Spindles lie parallel to extrafusal fibres, so stretching the muscle stretches them and raises afferent firing. Ia endings mainly signal the speed of stretch, and type II endings signal sustained length [not in slides]. Muscles that need fine control, such as the extraocular and hand muscles, have more spindles.

- Length receptor among **extrafusal** fibres; a capsule encloses the **intrafusal** fibres
- Two intrafusal types: nuclear bag, nuclear chain
- Primary (type Ia) afferent on the nuclear bag fibre
- Secondary (type II) afferent on the nuclear chain fibres
- Parallel arrangement: muscle stretch → spindle stretch → more afferent firing
- Ia: speed of stretch; II: sustained length [not in slides]
- More spindles where fine control is needed: extraocular and hand muscles

## B. Gamma motor neurons and coactivation

Two kinds of lower motor neuron leave the spinal cord. **Alpha-motor neurons** innervate extrafusal fibres and produce force. **Gamma-motor neurons** innervate intrafusal fibres. Their contraction adds little force but increases spindle sensitivity to stretch. They contract the spindle's ends, which pulls its sensory centre taut [not in slides]. Both fire together, which is called **alpha–gamma coactivation**. Recordings of Ia firing show why it is needed. Passive stretch raises Ia firing. Stimulating alpha alone shortens the muscle, the spindle slackens and Ia firing ceases. Stimulating alpha and gamma together maintains Ia responsiveness. An angler reels in slack line to keep feeling bites; in the same way, gamma activity keeps the spindle taut as the muscle shortens.

- **Alpha**-motor neurons → extrafusal fibres: force
- **Gamma**-motor neurons → intrafusal fibres: little force, more stretch sensitivity
- Gamma contracts spindle ends, keeps the sensory centre taut [not in slides]
- Alpha and gamma fire together: **coactivation**
- Evidence from Ia recordings:
    - Passive stretch: Ia firing rises
    - Alpha alone: spindle slackens, Ia firing ceases
    - Alpha + gamma: Ia responsiveness maintained

![[T2-06_slide11_alpha_gamma_coactivation.png]]

## C. The stretch reflex and reciprocal inhibition

The **monosynaptic stretch reflex** is the simplest reflex: one sensory neuron synapses directly on a motor neuron in the spinal cord. In the **knee-jerk reflex**, tapping the patellar ligament stretches the knee extensor and its spindles. Ia afferents excite the alpha-motor neurons of that extensor and of other extensors. The muscle contracts, spindle stretch falls and firing slows, which is negative feedback. An afferent branch also excites an **inhibitory interneuron**, a two-synapse path. This interneuron silences the motor neurons of the antagonist (opposing) flexor. This **reciprocal inhibition** lets the flexor relax instead of resisting. The reflex maintains muscle tone and optimal resting length, and protects against injury from overstretching.

1. Tap on the patellar ligament stretches the extensor and its spindles
2. Type Ia afferent fires into the spinal cord
3. One synapse onto extensor alpha-motor neurons (the stretched extensor and other extensors)
4. Extensor contracts; spindle stretch and firing fall: negative feedback
5. Branch → inhibitory interneuron → flexor motor neurons silenced: **reciprocal inhibition**
6. Roles: muscle tone, optimal resting length, protection from overstretching

```mermaid
flowchart TD
  A["Patellar tap stretches extensor spindles"] --> B["Type Ia afferent fires"]
  B -->|"1 synapse"| C["Extensor alpha-motor neuron: extensor contracts"]
  B --> D["Inhibitory interneuron"]
  D -->|"inhibits"| E["Flexor alpha-motor neuron: flexor relaxes"]
  C -.->|"negative feedback"| B
```

## D. Golgi tendon organ and its reflex

Each **GTO** lies in the tendon, close to its junction with the muscle. Its sensory endings branch between collagen strands, so muscle pull tightens the strands and squeezes the endings [not in slides]. GTOs therefore constantly monitor tension rather than length. Their afferent (type Ib [not in slides]) excites an inhibitory interneuron in the spinal cord. This interneuron inhibits the alpha-motor neurons of the same muscle. A second, excitatory interneuron activates the antagonist flexor. With two synapses in series, this is a **disynaptic reflex**, and tendon tension falls. A circuit breaker trips before wires overheat; in the same way, GTOs protect muscle and connective tissue from sudden, unaccustomed movements or excessive loads.

- GTO sits in the tendon, near the muscle–tendon junction
- Endings lie between collagen strands and are squeezed under tension [not in slides]
- Monitors tension, not length
- Ib afferent [not in slides] → inhibitory interneuron → same muscle's alpha-motor neurons inhibited
- Excitatory interneuron → antagonist flexor activated
- Two synapses: **disynaptic** reflex; tendon tension falls
- Protects against sudden, unaccustomed movement or excessive load

|                  | Stretch reflex                               | Reciprocal inhibition            | Golgi tendon reflex                     |
| ---------------- | -------------------------------------------- | -------------------------------- | --------------------------------------- |
| Receptor         | Muscle spindle                               | Muscle spindle                   | GTO                                     |
| Stimulus         | Muscle stretch                               | Same muscle stretch              | Tendon tension                          |
| Afferent         | Type Ia                                      | Type Ia                          | Type Ib [not in slides]                 |
| Synapses         | 1 (monosynaptic)                             | 2, via inhibitory interneuron    | 2 (disynaptic)                          |
| Motor neurons    | Extensor, excited                            | Flexor, inhibited                | Extensor inhibited, flexor excited      |
| Result           | Stretched muscle contracts                   | Antagonist relaxes               | Loaded muscle relaxes, tension falls    |
| Role             | Tone, resting length, prevents overstretch   | Movement proceeds unopposed      | Protects against excessive load         |

## Conclusion

Spindles sense length and, through one excitatory synapse, contract the stretched muscle. GTOs sense tension and, through an inhibitory interneuron, relax it. Together they protect muscle and maintain tone.

> [!info] Connections
> - **Motor control hierarchy**: the cerebral cortex, basal ganglia, thalamus, cerebellum and brainstem all converge on the spinal cord. The alpha-motor neuron is the "final common path". Local circuits adjust higher commands using feedback from muscles, tendons and joints.
> - **Voluntary versus reflex**: skeletal muscle is called voluntary, yet spindle and GTO reflexes make it contract unconsciously. Cardiac and smooth (visceral) muscle are entirely involuntary.
> - **Load compensation**: adding a load to the hand stretches the elbow flexor and its spindles, and afferents fire faster. The reflex contraction restores arm position. The neuron that contracts the extrafusal fibres is the alpha-motor neuron, not the gamma or the sensory neuron.
> - **Disinhibition and plyometrics**: minimising the influence of the GTOs is called disinhibition. Athletes practise it, for example in plyometric training, to push performance towards the limits of tissue capacity. The cost is a risk of ruptured muscles or tendons and broken bones (links to M1).
> - **Exercise-associated muscle cramps**: spasmodic, involuntary contractions, often after prolonged, high-intensity exercise (links to T2-05).
>     - Most cramps do not appear to be caused by electrolyte imbalance or dehydration.
>     - The likely cause is excessive spinal motor neuron firing, with increased spindle excitation and reduced GTO inhibition.
>     - Passive stretching often relieves them, probably by raising GTO tension [not in slides].
>     - Activating transient receptor potential (TRP) channels in the mouth and throat may send inhibitory signals to the spinal cord. Studies are testing whether natural spices taken orally can prevent cramps.
> - **Neuromuscular junction**: every reflex ends with the alpha-motor neuron exciting extrafusal fibres at their motor end plates, at the neuromuscular junction (NMJ) (links to T2-07 and K1).
