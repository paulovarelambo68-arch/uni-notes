> Discuss the role of the bone cells in bone remodelling, including an explanation of the signalling pathways.

**Bone remodelling** is the lifelong replacement of old bone tissue with new, protecting structural integrity and mineral homeostasis. This answer covers osteoclasts, osteoblasts and osteocytes, then the two signalling pathways that coordinate them.

## A. Osteoclasts: bone resorption

Remodelling begins when up to 50 monocyte precursors fuse into one multinucleated **osteoclast**. Osteoclasts concentrate in the endosteum, the membrane lining the medullary cavity. The cell attaches to the bone surface, where its membrane folds into a **ruffled border**. Through this border it releases hydrogen ions (H+) and lysosomal enzymes. These remove minerals and collagen fibres and destroy the extracellular matrix (ECM). Each attack leaves a pit called a **Howship lacuna**. Mononuclear-macrophage lineage cells keep degrading matrix and release growth factors that start deposition. Osteoclasts also help regulate blood Ca2+ and are the target cells of osteoporosis therapy.

- Up to 50 monocyte precursors fuse into a multinucleated osteoclast
- Concentrated in the endosteum (lines the medullary cavity)
- Ruffled border faces the bone surface
- Releases H+ and lysosomal enzymes
  - Removes minerals and collagen, destroying the ECM
- Leaves Howship lacunae
- Mononuclear-macrophage cells continue degrading matrix
  - Their growth factors start the deposition phase
- Help regulate blood Ca2+; target cells of osteoporosis therapy

## B. Osteoblasts and bone-lining cells: bone deposition

Bone-forming cells arise from **osteogenic cells**. These are progenitors derived from mesenchymal stem cells and found in the periosteum (the outer bone membrane) and endosteum. They are the only bone cells that divide. They differentiate into **osteoblasts**, which fill the Howship lacunae with new bone. Osteoblasts secrete type I collagen fibres, forming osteoid, the unmineralised matrix. They then initiate calcification, the deposition of hydroxyapatite crystals into the collagen framework. When deposition ends, each osteoblast takes one of three paths. It may flatten into a **bone-lining cell** covering the surface, or become an **osteocyte** once trapped in its own matrix. Otherwise it dies by apoptosis, programmed cell death.

- Osteogenic cells derive from mesenchymal stem cells; found in periosteum and endosteum
  - Only bone cells that divide
- Differentiate into osteoblasts, which fill Howship lacunae
- Secrete type I collagen, forming osteoid (unmineralised matrix)
- Initiate calcification: hydroxyapatite deposited on collagen
- Three fates after deposition:
  - Flatten into a bone-lining cell
  - Become trapped in matrix as an osteocyte
  - Die by apoptosis

## C. Osteocytes: mechanosensors and coordinators

**Osteocytes** are mature bone cells, making up 90–95% of all bone cells. Each sits in a lacuna, a small cavity in the matrix. From there it extends dendritic processes through canaliculi, tiny channels linking neighbouring cells. Loading deforms bone, pushing interstitial fluid past these processes. The resulting shear stress is detected by **mechanosensors**: integrins, ion channels, the primary cilium and connexin-based gap junctions. Like a site foreman, the osteocyte then releases signalling molecules that activate or inhibit osteoblasts and osteoclasts. Old, damaged or poorly loaded bone is thus replaced by mechanically competent bone. Strain also triggers **osteocytic osteolysis**. Here the osteocyte uses acids and proteolytic enzymes to release Ca2+ and phosphate reversibly from the surrounding matrix.

- Mature bone cells: 90–95% of all bone cells
- Sit in lacunae; dendritic processes run through canaliculi
- Load deforms bone, so interstitial fluid flows past the processes
  - Fluid flow creates shear stress on the membrane
- Mechanosensors: integrins, ion channels, primary cilium, connexin gap junctions
- Release signals that activate or inhibit osteoblasts and osteoclasts
  - Damaged or poorly loaded bone replaced by competent bone
- Osteocytic osteolysis: acids and proteolytic enzymes release Ca2+ and phosphate
  - Reversible, unlike osteoclast resorption

```mermaid
flowchart TD
  L["Load: fluid shear stress"] --> O["Osteocyte"]
  O --> R["RANKL"]
  O --> P["OPG"]
  O --> S["Sclerostin"]
  O --> W["Wnt"]
  P --x R
  R --> C["Osteoclast: resorption"]
  S --x W
  W --> B["Osteoblast: formation"]
```

## D. The RANKL/RANK/OPG pathway

This pathway controls **osteoclastogenesis**, the formation and activation of osteoclasts. **RANKL** (receptor activator of nuclear factor kappa-B ligand) is a signal that binds **RANK**, its receptor on osteoclast precursors. This binding promotes their maturation and activation. **OPG** (osteoprotegerin) is a decoy receptor. It binds RANKL before RANKL reaches RANK, like a false lock trapping a key. Osteoblasts were traditionally considered the main RANKL source, but osteocytes now appear to be the major source in adult bone. Osteocytes also produce OPG, at lower levels than osteoblasts, fine-tuning osteoclast activity. The **RANKL/OPG ratio**, rather than either molecule alone, therefore determines how much resorption occurs.

- Controls osteoclastogenesis
- RANKL binds RANK on osteoclast precursors, driving maturation and activation
- OPG is a decoy receptor that binds RANKL and blocks RANK binding
- Osteocytes: major RANKL source in adult bone (formerly thought to be osteoblasts)
- Osteocytes also make OPG, less than osteoblasts, which fine-tunes osteoclast activity
- RANKL/OPG ratio decides how much resorption occurs

## E. The Wnt/β-catenin pathway and sclerostin

This pathway controls osteoblast differentiation and activity. Without Wnt, a **destruction complex** of four proteins (GSK3, AXIN1, CK1α and APC) phosphorylates **β-catenin**. The phosphate tags β-catenin for proteasomal degradation, like a shredder destroying a message, so target genes stay off. When **Wnt** proteins bind their receptor Frizzled and co-receptor **LRP5/6**, the cytoplasmic protein Dishevelled recruits the complex to the membrane. β-catenin then accumulates and enters the nucleus. There, with TCF/LEF transcription factors, it switches Wnt target genes on. Osteocytes brake this pathway with **sclerostin**, which binds LRP5/6 and blocks Wnt signalling. This reduces osteoblast differentiation and function. Osteocytes also release prostaglandin E2 and nitric oxide (NO), which promote osteoblast survival.

- Controls osteoblast differentiation and activity
- No Wnt: destruction complex (GSK3, AXIN1, CK1α, APC) phosphorylates β-catenin
  - β-catenin is degraded by the proteasome; target genes stay off
- Wnt binds Frizzled and LRP5/6; Dishevelled recruits the complex to the membrane
  - β-catenin accumulates and enters the nucleus
  - With TCF/LEF it switches target genes on
- Sclerostin (from osteocytes) binds LRP5/6 and blocks the pathway
  - Fewer, less active osteoblasts
- Prostaglandin E2 and NO promote osteoblast survival and function

![[S3_slide08_wnt_beta_catenin_pathway.png]]

## Conclusion

Osteoclasts resorb, osteoblasts deposit and osteocytes, sensing strain, orchestrate both. RANKL/OPG sets resorption and Wnt/sclerostin sets formation, so their balance determines whether bone is gained or lost.

> [!info] Connections
> - **Parathyroid hormone (PTH)** (links to S3): PTH acts on the same pathways by binding receptors on osteoblasts and osteocytes.
>     - It raises RANKL and lowers OPG, transiently increasing osteoclast activity.
>     - It also lowers sclerostin and reduces osteoblast apoptosis, supporting bone formation.
>     - Sustained hyperparathyroidism lets RANKL dominate, causing osteoporosis. Causes include vitamin D deficiency, chronic kidney disease and parathyroid tumour.
> - **Oestrogen and menopause** (links to S3): oestrogen raises OPG and lowers RANKL and sclerostin. It also reduces osteoblast and osteocyte apoptosis.
>     - After menopause, RANKL rises and resorption accelerates.
>     - Both cortical and trabecular bone thin, which increases fracture risk.
> - **Calcitonin**: secreted by the parafollicular cells of the thyroid when blood Ca2+ is high. It inhibits osteoclasts but plays a minor role compared with PTH.
> - **Mechanostat** (links to S2): osteocytes act as sensor and control centre, while osteoblasts and osteoclasts are the effectors.
>     - Below about 400 microstrain (µε), disuse causes net resorption.
>     - Strain above about 1500 µε (perhaps as low as 1000) triggers new bone modelling.
>     - Microdamage accumulates above 3000 µε, and bone fractures at about 25,000 µε.
> - **Growth and ossification**: the same cell pair shapes the growing skeleton, as described in Skeletal System II.
>     - In appositional growth, periosteal osteoblasts add bone outside while endosteal osteoclasts enlarge the medullary cavity.
>     - Osteoblasts become osteocytes during intramembranous ossification.
> - **Trabecular bone in osteoporosis**: trabecular (spongy) bone is metabolically very active and shows resorption areas and microcracks before becoming osteoporotic. Increased loading strengthens trabecular bone first, then cortical bone (Wolff's law).
> - **Drugs targeting the pathways** [not in slides]: denosumab, an antibody against RANKL, mimics OPG to block resorption. Romosozumab, an antibody against sclerostin, releases the brake on Wnt signalling.
