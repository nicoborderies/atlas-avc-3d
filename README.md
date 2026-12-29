# Atlas vasculaire et fonctionnel / Vascular and functional brain atlas

**FR.** Atlas 3D interactif pour l'enseignement de la neuroanatomie et de la neuro-imagerie de l'AVC : IRM T1 et diffusion, artères, territoires artériels, régions fonctionnelles, faisceaux, 100 exemples de lésions et 35 scénarios cliniques. Interface en français et en anglais.

**EN.** Interactive 3D atlas for teaching stroke neuroanatomy and neuroimaging: T1 and diffusion MRI, arteries, arterial territories, functional regions, white matter tracts, 100 example lesions and 35 clinical scenarios. French and English interface.

**App : https://nicoborderies.github.io/atlas-avc-3d/**

## Usage / Use

**FR.** Réservé à un usage académique et non commercial (enseignement, formation, recherche). Ce n'est pas un dispositif médical : ne pas l'utiliser pour diagnostiquer ou traiter un patient. Fourni sans garantie. Chaque composant garde sa propre licence ; cet avis n'ajoute aucune restriction aux composants dont la licence est plus permissive, s'ils sont réutilisés séparément.

**EN.** For academic, non-commercial use only (teaching, training, research). Not a medical device: do not use it to diagnose or treat a patient. Provided without warranty. Each component keeps its own licence; this notice adds no restriction to components with a more permissive licence when they are reused separately.

## Lancer / Run

Site statique, sans compilation / Static site, no build step: `python3 -m http.server`, puis / then http://localhost:8000. WebGL 2 requis / required.

## Sources et licences / Sources and licences

| Fichiers / Files | Source | Licence |
|---|---|---|
| t1.png, t1hd.png | ICBM 152 2009b. Copyright (C) 1993-2004 Louis Collins, McConnell Brain Imaging Centre, Montreal Neurological Institute, McGill University. Permission to use, copy, modify, and distribute for any purpose and without fee, provided that this copyright notice appears in all copies. Provided as is, without warranty. | texte ci-contre / text on the left |
| dwi.png | EDDEN, OpenNeuro ds004666, doi:10.18112/openneuro.ds004666.v1.0.8 | CC0 |
| territoires.png, surfaces_territoires.json | Atlas Johns Hopkins (Liu 2023, doi:10.1038/s41597-022-01923-0), modifié / modified ; PICA : Hartkamp 2013 (doi:10.1016/j.neuroimage.2013.06.070), De Cocker 2016 fig. 2 (doi:10.5334/jbr-btr.1230, CC BY 4.0) ; choroïdienne antérieure / anterior choroidal : Antoniello 2023 (doi:10.1161/STROKEAHA.122.042011) | CC BY-SA 4.0, sauf / except Antoniello 2023 : utilisée avec l'accord des auteurs, à contacter pour toute réutilisation / used with the authors' agreement, contact them for any reuse |
| arteres.png, surfaces_arteres.json | TopBrain Challenge Data Release, sujet / subject 027, University Hospital Zurich, doi:10.5281/zenodo.25041249, recalé et lissé / registered and smoothed | Non commercial, citation de la source / non-commercial, cite the source |
| regions.png, surfaces_regions.json, regions.json | HCPex v1.1 (Huang 2022, doi:10.1007/s00429-021-02421-6 ; Glasser 2016, doi:10.1038/nature18933), 426 aires regroupées en 58 / 426 areas grouped into 58 | GPL-3.0 (LICENSE_HCPex_GPL3.txt) |
| idem, cervelet / cerebellum | Diedrichsen 2009 (doi:10.1016/j.neuroimage.2009.01.045), Diedrichsen 2011 (doi:10.1016/j.neuroimage.2010.10.035), modifié / modified | CC BY |
| idem, noyaux des nerfs crâniens / cranial nerve nuclei | NextBrain (Casamitjana 2025, doi:10.1038/s41586-025-09708-2), doi:10.18112/openneuro.ds007677.v1.0.0, dérivé / derived | CC0 |
| faisceaux_3d.json | HCP1065 (Yeh 2022, doi:10.1038/s41467-022-32595-4), Human Connectome Project (WU-Minn), modifié / modified | CC BY-SA 4.0 |
| lesions.json, lesions/ | SOOP (Absher 2024, doi:10.1038/s41597-024-03667-5), doi:10.18112/openneuro.ds004889.v1.1.2, recalé / registered | CC0 |
| three.min.js | three.js r160 | MIT (LICENSE-three.txt) |

Les références des fiches et des scénarios sont dans regions.json, faisceaux.json et scenarios.json (PMID ou DOI). / References for the cards and scenarios are in regions.json, faisceaux.json and scenarios.json (PMID or DOI).
