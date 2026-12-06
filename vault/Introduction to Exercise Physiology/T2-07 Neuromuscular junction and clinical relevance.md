> Explain how the neuromuscular junction transmits a signal from a motor neuron to a skeletal muscle fibre, and discuss its clinical relevance with reference to botulinum toxin, curare and myasthenia gravis.

The **neuromuscular junction** (NMJ) is the synapse where a motor neuron stimulates a skeletal muscle fibre. This answer covers its structure, transmission and three clinical examples.

## A. Structure of the NMJ

A motor neuron's axon divides into **axon collaterals** (branches), each ending on one muscle fibre. Each finishes in **synaptic end bulbs**, swellings packed with **synaptic vesicles**: small sacs storing **acetylcholine** (ACh), the chemical messenger. A narrow gap, the **synaptic cleft**, separates nerve from muscle. Opposite lies the **motor end plate**, the area of sarcolemma (muscle cell membrane) where the neuron stimulates the fibre. Its deep **junctional folds**, like pleats, fit more **nicotinic acetylcholine receptors** (AChR) into a small patch. **Acetylcholinesterase** (AChE), an enzyme in the cleft, waits to destroy ACh. A **Schwann cell** caps the terminal.

- Axon collaterals: one branch per muscle fibre
- Synaptic end bulb: vesicles storing ACh
- Synaptic cleft: gap between nerve and muscle
- Motor end plate: receiving sarcolemma
    - Junctional folds pack in more AChR
- AChE in the cleft destroys ACh
- Schwann cell caps the terminal

## B. Transmission step by step

When a motor neuron **action potential** (AP) reaches the end bulb, **voltage-gated Ca2+ channels** open and Ca2+ flows in. Ca2+ makes vesicles fuse with the membrane and release ACh. ACh diffuses across the cleft and binds AChR, which are **ligand-gated** channels, opened by a chemical. Na+ enters, depolarising the end plate: the **end plate potential** (EPP). Local current spreads to neighbouring **voltage-gated Na+ channels**. If the EPP reaches threshold, a propagated muscle AP follows; below threshold, none forms. Healthy NMJs normally exceed threshold comfortably [not in slides]. Finally AChE splits ACh, ending the signal.

1. Nerve AP reaches the end bulb
2. Voltage-gated Ca2+ channels open; Ca2+ enters
3. Vesicles fuse and release ACh into the cleft
4. ACh binds AChR (ligand-gated ion channels)
5. Na+ influx depolarises the end plate: EPP
6. Local current reaches voltage-gated Na+ channels
7. EPP at threshold: propagated muscle AP; below threshold: no AP
8. AChE degrades ACh, ending the signal

```mermaid
flowchart TD
  A["Nerve AP opens Ca2+ channels"] --> B["ACh released into cleft"]
  B --> C["ACh binds AChR"]
  C --> D["Na+ entry: EPP, then muscle AP"]
  B --> E["AChE degrades ACh"]
  F["Botulinum toxin"] -.-x B
  G["Curare; MG loss of AChR"] -.-x C
  H["Neostigmine"] -.-x E
```

## C. Botulinum toxin

**Botulinum toxin**, from the bacterium *Clostridium botulinum* [not in slides], inhibits ACh release from the nerve terminal. It destroys the docking proteins that let vesicles fuse [not in slides]. With no ACh in the cleft, no EPP forms and the fibre cannot contract. Injected locally as **BOTOX**, it weakens only overactive muscle. Uses include **focal dystonias** (involuntary sustained contractions in one region), **spasticity in cerebral palsy** and **cosmetic surgery**. Effects fade over about three months [not in slides]. BOTOX is manufactured in **Westport, Co. Mayo**, the "Botox capital of the world"; TIME listed it for 793 other problems.

- Bacterial toxin; blocks ACh release from the nerve terminal
    - Docking proteins destroyed; vesicles cannot fuse
    - No EPP, no contraction
- Local injection weakens only overactive muscle
- Uses: focal dystonias, cerebral palsy spasticity, cosmetic surgery
- Effect fades over about 3 months
- Made in Westport, Co. Mayo; TIME: "793 other problems"

## D. Curare

**Curare** was used on poison arrows in South America. It blocks AChR on the motor end plate, binding without opening them: a **competitive antagonist** [not in slides]. Picture a wrong key jammed in a lock, so the right key cannot turn. Unlike botulinum toxin, it leaves ACh release intact, but Na+ cannot enter. EPPs stay below threshold, so no muscle AP forms. The result is **flaccid paralysis**; death follows when breathing muscles stop [not in slides]. Curare-like drugs relax muscles during surgery, and AChE inhibitors such as neostigmine reverse them by raising cleft ACh [not in slides].

- South American poison arrows
- Blocks AChR: competitive antagonist (wrong key in the lock)
    - ACh release intact, but Na+ cannot enter
    - EPP subthreshold, no muscle AP
- Flaccid paralysis; death when breathing muscles stop
- Curare-like drugs used in surgery, reversed by neostigmine

## E. Myasthenia gravis and AChE inhibitors

**Myasthenia gravis** (MG), "grave muscle weakness", affects about 1 in 5000 people. In this **autoimmune disease**, the immune system fails to recognise AChR as self, attacks them and lowers their density at the NMJ. With fewer receptors, EPPs shrink and may miss threshold, so some fibres fail to contract. Drooping eyelids (**ptosis**) are a classic sign. Weakness worsens with use [not in slides], so progressive exercise can worsen symptoms, a key note for therapists. Treatment uses **AChE inhibitors** such as **neostigmine**: less ACh is degraded, so more stays in the cleft and compensates for scarce receptors.

- Autoimmune; about 1 in 5000
- AChR not recognised as self and attacked; density falls
    - Smaller EPPs miss threshold; fibres fail to contract
- Sign: drooping eyelids (ptosis)
- Progressive exercise can worsen symptoms
- AChE inhibitors, e.g. neostigmine
    - Less ACh degraded, more ACh in the cleft
    - Compensates for scarce AChR

## Conclusion

The NMJ converts a nerve AP into a muscle AP through ACh. Blocking release (botulinum), receptors (curare) or receptor numbers (MG) weakens muscle; AChE inhibitors restore transmission.

> [!info] Connections
> - **Beyond the end plate (E-C coupling)**: the muscle AP runs down the transverse tubules, where the dihydropyridine receptor (DHPR) changes shape and opens ryanodine receptors in the sarcoplasmic reticulum (SR) (links to K1).
>     - Ca2+ rises from below 0.1 µM to above 10 µM, over 100-fold.
>     - Ca2+ binds troponin C, moving tropomyosin off actin's myosin-binding sites.
> - **Summation of EPPs**: in the slide figures, a single nerve AP gives a subthreshold EPP, while a burst of APs releases more ACh and the summed EPPs reach threshold. This links to rate coding (links to K2, M1).
> - **Timing**: the muscle AP precedes the rise in intracellular Ca2+, which precedes tension, so force lags excitation.
> - **Energy cost**: about 70% of contraction ATP drives cross-bridge cycling and 30% the SR Ca2+-ATPase pump that ends contraction (links to K2).
> - **Electrical stimulation**: electrodes can activate muscle directly, overriding the natural nerve impulse and the NMJ. The lecture asks which therapies use this and how successful they are, e.g. neuromuscular electrical stimulation after injury or stroke [not in slides] (links to M4).
> - **Exercise prescription in MG**: progressive exercise can worsen symptoms, so training must be adapted rather than simply progressed (links to M4).
> - **NMJ and fatigue**: transmission failure at the NMJ is one possible site of peripheral fatigue [not in slides] (links to T2-05).
> - **EMG**: surface electromyography records the summed muscle APs that the NMJ triggers [not in slides] (links to M1, B3).
