# Atlas vasculaire et fonctionnel / Vascular and functional brain atlas

**FR.** Atlas 3D interactif pour l'enseignement de la neuroanatomie et de la neuro-imagerie de l'AVC : IRM T1 et diffusion, artères, territoires artériels, régions fonctionnelles, faisceaux, réseaux fonctionnels de repos, neurotransmetteurs (densité des récepteurs, voies), 100 exemples de lésions et 35 scénarios cliniques. Interface en français et en anglais.

**EN.** Interactive 3D atlas for teaching stroke neuroanatomy and neuroimaging: T1 and diffusion MRI, arteries, arterial territories, functional regions, white matter tracts, resting-state networks, neurotransmitters (receptor density, pathways), 100 example lesions and 35 clinical scenarios. French and English interface.

**App : https://nicoborderies.github.io/atlas-avc-3d/**

Dernière mise à jour / Last update: 2026-12-30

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
| reseaux.json | Parcellisation / parcellation : Schaefer 2018 (doi:10.1093/cercor/bhx179), réseaux / networks : Yeo 2011 (doi:10.1152/jn.00338.2011). Copyright (c) 2016 Computational Brain Imaging Group (CBIG) | MIT |
| idem, connectivité / connectivity | ENIGMA Toolbox (Larivière 2021, doi:10.1038/s41592-021-01186-4). Copyright (c) 2020, saratheriver. Dérivé de / derived from Human Connectome Project : "Data were provided [in part] by the Human Connectome Project, WU-Minn Consortium." | BSD 3-Clause ; WU-Minn HCP Open Access Data Use Terms |
| idem, nœuds sous-corticaux / subcortical nodes | HCPex v1.1 (Huang 2022, ci-dessus / above) | GPL-3.0 |
| reseaux.json, lesions.json : cervelet / cerebellum | Buckner 2011 (doi:10.1152/jn.00339.2011), collection DiedrichsenLab/cerebellar_atlases, modifié / modified | CC BY |
| nt_*.png, neurotransmetteurs.json (cartes / maps) | TEP / PET : Hansen 2022 (doi:10.1038/s41593-022-01186-3), github.com/netneurolab/hansen_receptors, une étude par traceur citée dans l'app / one study per tracer cited in the app. Modifié / modified : MNI 2009c, 2 mm, 8 bits | CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| idem, noyaux d'origine / nuclei of origin | Centres publiés par / centres published by Hansen 2024 (doi:10.1038/s41593-024-01787-0 ; Brainstem Navigator) ; HCPex | citation des sources / cite the sources |
| voies_3d.json | Sélection de fibres issue des tractographies du BCBToolkit / fibre selection from the BCBToolkit tractographies (Foulon 2018, doi:10.1093/gigascience/giy004), 35 sujets / subjects. Méthode adaptée d'Alves 2025 / method adapted from Alves 2025 (doi:10.1038/s41467-025-57680-2) ; ses cartes ont servi au tri et ne sont pas redistribuées / its maps were used for selection and are not redistributed | Aucune licence de réutilisation associée ; utilisées avec l'accord des auteurs, à contacter pour toute réutilisation / no reuse licence attached; used with the authors' agreement, contact them for any reuse |
| lesions.json, lesions/ | SOOP (Absher 2024, doi:10.1038/s41597-024-03667-5), doi:10.18112/openneuro.ds004889.v1.1.2, recalé / registered | CC0 |
| three.min.js | three.js r160 | MIT (LICENSE-three.txt) |

Les références des fiches et des scénarios sont dans regions.json, faisceaux.json, reseaux.json, neurotransmetteurs.json et scenarios.json (PMID ou DOI). / References for the cards and scenarios are in regions.json, faisceaux.json, reseaux.json, neurotransmetteurs.json and scenarios.json (PMID or DOI).
