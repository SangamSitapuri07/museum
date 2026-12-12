# 3D model assets

This project keeps 23 bundled GLB files under `public/models/drive/` for the interactive **3D model archive**. Two Drive duplicate pairs are retained with their original filenames. The `mother-goddess-figurine-harappan-civilization` Drive folder contains a 58.4 MB GLB, byte-identical to the model in the 83.8 MB (about 80 MiB) ZIP. That AI-generated reconstruction was optimized to a 5.04 MB GLB and is now used in the female-figurine exhibit. The separate 110,253,448-byte standalone Drive copy remains listed as pending because it exceeds the connector's 100 MiB limit.

The walk-through now uses the supplied `galleries.glb` floor and wall components as its reusable interior architecture, plus selected roof, dome and portico components from `museum-grand-hall.glb` as the atrium canopy. Rapier collision planes follow the same doorway layout so the expanded architecture retains the existing routes. Mapped artifact GLBs are streamed for the visitor's current gallery and nearby pedestals; other pedestals keep their lightweight procedural fallbacks. Opening an object's detail panel also loads its mapped source model.

## Rights and attribution

An asset being present in Drive does not itself grant permission to redistribute it. The project owner confirms that `galleries.glb` and `museum-grand-hall.glb` are licensed for use in this project; their creator and exact license terms are not embedded in the files, so no specific Creative Commons license is claimed here. Other source records and license metadata available in each GLB are summarized here and in the archive. Before using files with no stated license in another public project, check who made them and obtain permission. The bronze-age pot GLB embeds Sketchfab Standard metadata rather than a Creative Commons license; check the model's terms before redistributing the standalone file. CC BY assets require attribution, a source link, and a license link; any changes must be indicated.

| File | Source / attribution | License recorded | Notes |
| --- | --- | --- | --- |
| `bronze_age_pot_nmk1b6s3.glb` | [Igor Denisov (Digor), Bronze Age pot NMK1B6S3](https://sketchfab.com/3d-models/bronze-age-pot-nmk1b6s3-28ed39cdb95d462ea7e1b02c1fd719a7) | Sketchfab Standard | Not a documented scan of the exhibit vessel; confirm standalone redistribution rights. |
| `galleries.glb` | User-provided Drive export; creator/source not embedded | Owner-confirmed for this project; exact terms not embedded | Floor and wall components are instanced as the walk-through's reusable gallery architecture. Exact duplicate of `model (1).glb`; original Drive filename retained. |
| `grab3d-cozy-knight.glb` | [Grab3D Character Mixer](https://grab3d.com/tools/character-mixer/) | CC0 1.0 | Active stylized visitor avatar; a fantasy knight, not a historical Harappan person or artifact. The GLB includes idle, walk, run, wave and jump clips. |
| `indus_valley_toy_cart.glb` | [Mily, Indus Valley Toy Cart](https://sketchfab.com/3d-models/indus-valley-toy-cart-379543b6b73444808f3768c16deddce0) | CC BY 4.0 | The word “toy” is an interpretation; see the exhibit's uncertainty note. |
| `dancing_girl_mohenjo_daro_ai_reconstruction.glb` | [naeemahmedrasheed, Dancing Girl of Mohenjo-daro Reborn in 3D](https://sketchfab.com/3d-models/dancing-girl-of-mohenjo-daro-reborn-in-3d-c680561ce1fb4556a30b5459fff22518) | CC BY 4.0 | Creator-labeled AI reconstruction, not a verified scan or museum-endorsed model. Optimized from 62.7 MB to 1.38 MB (about 388,000 triangles, Draco, 1024px WebP); source attribution is retained. |
| `indus_valley_civilization_sculpture_mohenjodaro.glb` | [Atheisthr4, Indus Valley Civilization Sculpture Mohenjodaro](https://sketchfab.com/3d-models/indus-valley-civilization-sculpture-mohenjodaro-8ecb3c4f72274cb7b7c96b2b2fb88001) | CC BY 4.0 | Archive-only candidate; source describes a Mohenjo-Daro figurine but does not establish its exact identity or identify it as the famous bronze. Geometry Draco-compressed for web delivery; source metadata retained. |
| `terracotta_animal_figurine.glb` | [Global Digital Heritage and GDH-Afrika, Terracotta animal figurine](https://sketchfab.com/3d-models/terracotta-animal-figurine-159fdf30baff4d9e97c21dbcee2ec74e) | CC BY 4.0 | Unknown provenience; creator suggests an ancient Mediterranean context. Comparative archive item only, not an Indus object. Geometry Draco-compressed for web delivery; source metadata retained. |
| `model (1).glb` | No author/source embedded | Not stated | Exact duplicate of `galleries.glb`; original Drive filename retained. |
| `model.glb` | No author/source embedded | Not stated | Three.js scene export with an animated `vaultDoor` node. |
| `mohenjo-daro_indus_valley_civilization (1).glb` | [Chenzoss, Mohenjo-Daro Indus Valley Civilization](https://sketchfab.com/3d-models/mohenjo-daro-indus-valley-civilization-bec66dfa9b8b4dae9a9d7f3e56e2f6bc) | CC BY 4.0 | Exact duplicate of the next file; interpretive city model, not a measured site survey. |
| `mohenjo-daro_indus_valley_civilization.glb` | [Chenzoss, Mohenjo-Daro Indus Valley Civilization](https://sketchfab.com/3d-models/mohenjo-daro-indus-valley-civilization-bec66dfa9b8b4dae9a9d7f3e56e2f6bc) | CC BY 4.0 | Interpretive city model, not a measured site survey. |
| `museum-generated-brick.glb` | Museum project; procedural reconstruction (per Drive description) | Not stated | Illustration, not a historical scan. |
| `museum-generated-figurine.glb` | Museum project; procedural reconstruction (per Drive description) | Not stated | Illustration, not a historical scan. |
| `museum-generated-pashupati.glb` | Museum project; procedural symbolic placeholder (per Drive description) | Not stated | Not a historical scan; “Pashupati” is a modern interpretation. |
| `mother_goddess_figurine_harappan_civilization_optimized.glb` | [naeemahmedrasheed, Mother Goddess Figurine, Harappan Civilization](https://sketchfab.com/3d-models/mother-goddess-figurine-harappan-civilization-4e5bf5fbeb7b4904b351d7c92bc521eb) | CC BY 4.0 | AI-generated reconstruction, not a scan of a particular object. Geometry Draco-compressed; textures resized from 4096px to 2048px and converted to WebP. |
| `museum-grand-hall.glb` | User-provided Drive export; creator/source not embedded | Owner-confirmed for this project; exact terms not embedded | Selected roof, dome and outer colonnade pieces form the walk-through's atrium canopy. The solid facade is omitted to keep the existing routes open. |
| `natural-history-museum.glb` | No author/source embedded | Not stated | Separate natural-history scene, not an Indus-period artifact. |
| `priest_king_from_indus_valley_civilization.glb` | [parakrampandey04, Priest King from Indus Valley Civilization](https://sketchfab.com/3d-models/priest-king-from-indus-valley-civilization-7cc066bb3662415584b7b146bc4056af) | CC BY 4.0 | Creator describes an STL-derived model; “Priest-King” is a modern label and the figure's role is unknown. |
| `red_jasper_male_torso__harappa___-_3d_model.glb` | [naeemahmedrasheed, Red Jasper Male Torso / Harappa](https://sketchfab.com/3d-models/red-jasper-male-torso-harappa-3d-model-1bd44a715f6e41dd92f43ab80bbfc714) | CC BY 4.0 | The source has photogrammetry/scan tags; verify object-specific provenance on the creator's record. Optimized from 61.7 MB to 1.36 MB (about 385,000 triangles, Draco, 1024px WebP). |
| `seal_from_the_indus_valley_civilization.glb` | [Lomri, Seal from the Indus Valley Civilization](https://sketchfab.com/3d-models/seal-from-the-indus-valley-civilization-4529c276b52a4b73902dff0bc1ef132f) | CC BY 4.0 | Generic seal; the motif is not verified as the unicorn shown in the exhibit. |
| `staircase.glb` | No author/source embedded | Not stated | Three.js scene export. |
| `the_great_bath.glb` | [Aplis, The Great Bath](https://sketchfab.com/3d-models/the-great-bath-4796499b48e44d82b7286376c1d597cd) | CC BY 4.0 | Interpretive digital model, not a measured archaeological survey. Optimized from 9.79 MB to 1.86 MB with Draco and 1024px WebP textures. |
| `vault.glb` | No author/source embedded | Not stated | Three.js scene export. |

CC BY 4.0: [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The public repository includes Drive files at the project owner's request, but no license is inferred for assets without embedded terms. Do not reuse or redistribute those files unless their rights are confirmed with the creator or rights holder.

## Exhibit model matching

Drive files used as object-panel sources:

- Toy cart → `indus_valley_toy_cart.glb`
- Female figurine → `mother_goddess_figurine_harappan_civilization_optimized.glb` (AI-generated reconstruction, not a scan of an individual object)
- Great Bath → `the_great_bath.glb`
- Standardized brick → `museum-generated-brick.glb` (placeholder illustration)
- Red jasper torso → `red_jasper_male_torso__harappa___-_3d_model.glb`
- Painted-pottery display → `bronze_age_pot_nmk1b6s3.glb` (the source model is not verified as this specific vessel)
- Bearded-man bust → `priest_king_from_indus_valley_civilization.glb`
- Mohenjo-daro city → `mohenjo-daro_indus_valley_civilization.glb`
- Generic seal → `seal_from_the_indus_valley_civilization.glb`
- Dancing Girl → `dancing_girl_mohenjo_daro_ai_reconstruction.glb` (AI-generated interpretation, not a verified scan)
- Seated-figure placeholder → `museum-generated-pashupati.glb`

The Dancing Girl exhibit now uses the attributed AI-generated reconstruction listed above; the creator labels it as the famous bronze, but the model is not a photogrammetric scan or a museum-verified replica. The Atheisthr4 model remains a separate archive-only Mohenjo-Daro figurine candidate; its source does not identify the famous bronze. Cubical weights remain a procedural illustration because no matching downloadable 3D model was verified. The seated-figure/Pashupati exhibit still uses a simplified symbolic placeholder: the generic CGTrader Mohenjo-daro seal listing does not identify its model as the specific “Pashupati”/Seal 420 object, and its product files have not been bundled or mapped. The Museums of India object record is [nat_del-DK-5175-143-4814](https://museumsofindia.gov.in/repository/record/nat_del-DK-5175-143-4814); a record is not a model download.

- An alternate downloadable page titled “Dancing Girl” is also not verified as the Harappan artifact: [Planetrey, Dancing Girl](https://sketchfab.com/3d-models/dancing-girl-735d6e8ce4944aa89a394d749d5ab6dd) (CC BY 4.0 per the source page).
- The CGTrader [Mohenjo-daro seal model](https://www.cgtrader.com/free-3d-models/architectural/decoration/mohenjo-daro-seal-in-3d-model) is not identified as Seal 420/Pashupati by its listing. Its Royalty Free license terms restrict redistributing raw product files; it is not used in the app. The official [National Museum collections page](https://www.nationalmuseum.gov.in/en/collections/index/6) and [Museums of India record](https://museumsofindia.gov.in/repository/record/nat_del-DK-5175-143-4814) identify the object but do not provide a downloadable model.
- No verified downloadable cubical-weights GLB was found. The [Harappa weights reference](https://www.harappa.com/slide/weights-harappa) is an archaeological photo/reference page, not a 3D download. [Sketchfab's Harappa-tagged models](https://sketchfab.com/tags/harappa) are a broad search page only; no weight-specific download was verified.
- The separate 110,253,448-byte standalone Mother Goddess GLB remains in Drive and is too large to bundle. The smaller GLB from the `mother-goddess-figurine-harappan-civilization` folder is included and mapped above; its bytes match the ZIP copy exactly. See the [Sketchfab source page](https://sketchfab.com/3d-models/mother-goddess-figurine-harappan-civilization-4e5bf5fbeb7b4904b351d7c92bc521eb) for attribution and CC BY 4.0 terms.

The new terracotta animal figurine is a comparative archive item only: its creator describes an unknown-provenience object with a possible ancient Mediterranean context, so it is not mapped to a Harappan exhibit.

## Updating the inventory

When additional Drive files arrive, copy them to `public/models/drive/`, update `src/modelCatalog.ts` (file name, byte size, attribution and license), and map suitable models in `src/data.ts`. Keep the size and rights notes accurate, validate the GLB header, then run `npm run build` and `git diff --check`.
