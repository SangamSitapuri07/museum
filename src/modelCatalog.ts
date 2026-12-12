export interface DriveModelAsset {
  id: string;
  file: string;
  title: string;
  category: string;
  sizeBytes: number;
  included: boolean;
  creator: string;
  license: string;
  licenseUrl?: string;
  sourceUrl?: string;
  note: string;
  duplicateOf?: string;
}

const ccBy = "https://creativecommons.org/licenses/by/4.0/";

/**
 * Drive files are kept under public/models/drive using their original names.
 * Entries with included=false are present in Drive but could not be transferred
 * into this repository due to the 100 MiB connector/GitHub per-file limit.
 */
export const DRIVE_MODEL_ASSETS: DriveModelAsset[] = [
  {
    id: "bronze-age-pot",
    file: "bronze_age_pot_nmk1b6s3.glb",
    title: "Bronze Age pot NMK1B6S3",
    category: "Objects",
    sizeBytes: 22_950_256,
    included: true,
    creator: "Igor Denisov (Digor)",
    license: "Sketchfab Standard",
    licenseUrl: "https://sketchfab.com/licenses",
    sourceUrl:
      "https://sketchfab.com/3d-models/bronze-age-pot-nmk1b6s3-28ed39cdb95d462ea7e1b02c1fd719a7",
    note:
      "A Bronze Age vessel model. Its embedded license is Sketchfab Standard, not a Creative Commons license; confirm redistribution rights before reusing it outside this project.",
  },
  {
    id: "galleries",
    file: "galleries.glb",
    title: "Galleries scene export",
    category: "Architecture",
    sizeBytes: 193_744,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Owner-confirmed project use; exact terms not embedded",
    note:
      "Drive-supplied architecture export; the project owner confirms licensed use for this museum. Creator and exact license terms are not embedded. Its floor and wall pieces are used in the walk-through. Exact duplicate of model (1).glb; kept as a separate Drive file.",
    duplicateOf: "model (1).glb",
  },
  {
    id: "cozy-knight",
    file: "grab3d-cozy-knight.glb",
    title: "Cozy knight character",
    category: "Character asset",
    sizeBytes: 947_948,
    included: true,
    creator: "Grab3D",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://grab3d.com/tools/character-mixer/",
    note:
      "Active stylized visitor avatar in the 3D walk-through. It is a fantasy knight, not a historical Harappan person or artifact. The embedded metadata declares CC0 1.0 and provides five clips: idle, walk, run, wave and jump.",
  },
  {
    id: "toy-cart",
    file: "indus_valley_toy_cart.glb",
    title: "Indus Valley toy cart",
    category: "Objects",
    sizeBytes: 3_895_376,
    included: true,
    creator: "Mily (MilySonaManohar)",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/indus-valley-toy-cart-379543b6b73444808f3768c16deddce0",
    note:
      "Mapped to the terracotta cart exhibit. Credit the creator and link this source and license when reusing the model.",
  },
  {
    id: "mohenjo-figurine-candidate",
    file: "indus_valley_civilization_sculpture_mohenjodaro.glb",
    title: "Mohenjo-Daro figurine candidate",
    category: "Objects",
    sizeBytes: 2_481_112,
    included: true,
    creator: "Atheisthr4",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/indus-valley-civilization-sculpture-mohenjodaro-8ecb3c4f72274cb7b7c96b2b2fb88001",
    note:
      "Archive-only candidate; not mapped to an exhibit because its exact identity is not verified. The source describes a figurine from Mohenjo-Daro but does not identify it as the famous Dancing Girl or establish it as a scan of that object. Geometry is Draco-compressed for web delivery; source metadata is preserved.",
  },
  {
    id: "animal-figurine",
    file: "terracotta_animal_figurine.glb",
    title: "Terracotta animal figurine (comparative)",
    category: "Comparative reference",
    sizeBytes: 2_703_404,
    included: true,
    creator: "Global Digital Heritage and GDH-Afrika",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/terracotta-animal-figurine-159fdf30baff4d9e97c21dbcee2ec74e",
    note:
      "The creator describes a handmade terracotta quadruped with unknown provenience and a possible ancient Mediterranean context. It is not an Indus artifact, so it remains in the archive as a comparative reference, not a Harappan exhibit model. Geometry is Draco-compressed for web delivery; source metadata is preserved.",
  },
  {
    id: "model-one",
    file: "model (1).glb",
    title: "Galleries scene export (duplicate)",
    category: "Architecture",
    sizeBytes: 193_744,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Not stated",
    note:
      "Exact byte-level duplicate of galleries.glb. Kept with its original Drive filename so the full inventory is preserved.",
    duplicateOf: "galleries.glb",
  },
  {
    id: "vault-door-export",
    file: "model.glb",
    title: "Animated vault-door scene export",
    category: "Architecture",
    sizeBytes: 227_208,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Not stated",
    note:
      "Three.js GLTFExporter output with a node named vaultDoor and one animation. The source description and license were not embedded.",
  },
  {
    id: "mohenjo-city-copy",
    file: "mohenjo-daro_indus_valley_civilization (1).glb",
    title: "Mohenjo-Daro city model (copy)",
    category: "Architecture",
    sizeBytes: 5_073_756,
    included: true,
    creator: "Chenzoss",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/mohenjo-daro-indus-valley-civilization-bec66dfa9b8b4dae9a9d7f3e56e2f6bc",
    note:
      "Interpretive city model, not a measured site survey. Exact duplicate of the other Mohenjo-Daro GLB; both Drive copies are preserved.",
    duplicateOf: "mohenjo-daro_indus_valley_civilization.glb",
  },
  {
    id: "mohenjo-city",
    file: "mohenjo-daro_indus_valley_civilization.glb",
    title: "Mohenjo-Daro city model",
    category: "Architecture",
    sizeBytes: 5_073_756,
    included: true,
    creator: "Chenzoss",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/mohenjo-daro-indus-valley-civilization-bec66dfa9b8b4dae9a9d7f3e56e2f6bc",
    note:
      "Interpretive city model, not a measured site survey. Credit Chenzoss and link the source and license when reusing it.",
  },
  {
    id: "dancing-girl-ai-reconstruction",
    file: "dancing_girl_mohenjo_daro_ai_reconstruction.glb",
    title: "Dancing Girl (AI-generated reconstruction)",
    category: "Objects",
    sizeBytes: 1_383_064,
    included: true,
    creator: "naeemahmedrasheed",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/dancing-girl-of-mohenjo-daro-reborn-in-3d-c680561ce1fb4556a30b5459fff22518",
    note:
      "The creator labels this AI-generated reconstruction as the Dancing Girl of Mohenjo-daro; it is not a verified scan of the National Museum object. The 62.7 MB source was simplified to about 388,000 triangles, Draco-compressed and resized to a 1024px WebP texture (about 1.38 MB). Attribution and source metadata are preserved.",
  },
  {
    id: "generated-brick",
    file: "museum-generated-brick.glb",
    title: "Museum-generated brick",
    category: "Objects",
    sizeBytes: 5_716,
    included: true,
    creator: "Museum project (procedural reconstruction)",
    license: "Not stated",
    note:
      "Drive description identifies this as a procedural illustrative reconstruction, not a historical scan.",
  },
  {
    id: "generated-figurine",
    file: "museum-generated-figurine.glb",
    title: "Museum-generated figurine",
    category: "Objects",
    sizeBytes: 57_436,
    included: true,
    creator: "Museum project (procedural reconstruction)",
    license: "Not stated",
    note:
      "Drive description identifies this as a procedural illustrative reconstruction, not a historical scan.",
  },
  {
    id: "generated-pashupati",
    file: "museum-generated-pashupati.glb",
    title: "Museum-generated Pashupati placeholder",
    category: "Objects",
    sizeBytes: 18_664,
    included: true,
    creator: "Museum project (procedural placeholder)",
    license: "Not stated",
    note:
      "Drive description identifies this as a simplified procedural symbolic placeholder, not a historical scan. The name Pashupati is a modern interpretation, not a translated Harappan title.",
  },
  {
    id: "grand-hall",
    file: "museum-grand-hall.glb",
    title: "Museum grand hall",
    category: "Architecture",
    sizeBytes: 240_800,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Owner-confirmed project use; exact terms not embedded",
    note:
      "Drive-supplied hall export (about 22.5 × 10.4 × 30.5 source units); the project owner confirms licensed use for this museum. Creator and exact license terms are not embedded. Selected dome, roof and colonnade pieces form the atrium canopy; the solid facade is omitted so the walk-through remains open.",

  },
  {
    id: "natural-history-museum",
    file: "natural-history-museum.glb",
    title: "Natural history museum scene",
    category: "Architecture",
    sizeBytes: 2_942_660,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Not stated",
    note:
      "A separate natural-history museum asset, not an Indus-period artifact. No author or license is embedded in the GLB.",
  },
  {
    id: "priest-king",
    file: "priest_king_from_indus_valley_civilization.glb",
    title: "Priest-King bust model",
    category: "Objects",
    sizeBytes: 3_060_608,
    included: true,
    creator: "parakrampandey04",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/priest-king-from-indus-valley-civilization-7cc066bb3662415584b7b146bc4056af",
    note:
      "The creator describes this as an STL model of the bust, not a scan. ‘Priest-King’ is a modern label; the figure's role is unknown.",
  },
  {
    id: "red-jasper-torso",
    file: "red_jasper_male_torso__harappa___-_3d_model.glb",
    title: "Red jasper male torso",
    category: "Objects",
    sizeBytes: 1_362_540,
    included: true,
    creator: "naeemahmedrasheed",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/red-jasper-male-torso-harappa-3d-model-1bd44a715f6e41dd92f43ab80bbfc714",
    note:
      "The original source is about 1.9 million triangles and carries photogrammetry/scan tags; inspect the creator's record for object-specific provenance. The bundled derivative was simplified to about 380,000 triangles, Draco-compressed and resized to a 1024px WebP texture (61.7 MB → 1.36 MB). Attribution metadata is preserved.",
  },
  {
    id: "seal",
    file: "seal_from_the_indus_valley_civilization.glb",
    title: "Seal from the Indus Valley Civilization",
    category: "Objects",
    sizeBytes: 2_511_256,
    included: true,
    creator: "Lomri",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/seal-from-the-indus-valley-civilization-4529c276b52a4b73902dff0bc1ef132f",
    note:
      "The Sketchfab record calls this an Indus Valley seal but does not identify its motif. It is used as a generic seal model; do not treat it as a verified unicorn-seal scan.",
  },
  {
    id: "staircase",
    file: "staircase.glb",
    title: "Staircase scene export",
    category: "Architecture",
    sizeBytes: 310_844,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Not stated",
    note:
      "Three.js GLTFExporter output. No author or license is embedded.",
  },
  {
    id: "great-bath",
    file: "the_great_bath.glb",
    title: "The Great Bath",
    category: "Architecture",
    sizeBytes: 1_861_636,
    included: true,
    creator: "Aplis",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/the-great-bath-4796499b48e44d82b7286376c1d597cd",
    note:
      "Mapped to the Great Bath exhibit. The digital model is not a measured archaeological survey. The bundled derivative is Draco-compressed with 1024px WebP textures (9.79 MB → 1.86 MB); credit Aplis and link the source and license when reusing it.",
  },
  {
    id: "vault",
    file: "vault.glb",
    title: "Vault scene export",
    category: "Architecture",
    sizeBytes: 156_268,
    included: true,
    creator: "Not embedded in the GLB",
    license: "Not stated",
    note:
      "Three.js GLTFExporter output. No author or license is embedded.",
  },
  {
    id: "mother-goddess-reconstruction",
    file: "mother_goddess_figurine_harappan_civilization_optimized.glb",
    title: "Mother Goddess figurine reconstruction (optimized)",
    category: "Objects",
    sizeBytes: 5_043_052,
    included: true,
    creator: "naeemahmedrasheed",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/mother-goddess-figurine-harappan-civilization-4e5bf5fbeb7b4904b351d7c92bc521eb",
    note:
      "AI-generated reconstruction based on Harappan female figurine examples, not a scan of an individual object. The traditional “Mother Goddess” identification is debated. Downloaded from `mother-goddess-figurine-harappan-civilization/source`; SHA-256 verified byte-identical to the same GLB in the ZIP. Geometry Draco-compressed and 4096px textures resized to 2048px WebP for web delivery. Attribution and modification notes are embedded.",
  },
  {
    id: "mother-goddess-original-large",
    file: "mother_goddess_figurine_harappan_civilization.glb",
    title: "Mother Goddess figurine reconstruction (original large Drive file)",
    category: "Objects",
    sizeBytes: 110_253_448,
    included: false,
    creator: "naeemahmedrasheed",
    license: "CC BY 4.0",
    licenseUrl: ccBy,
    sourceUrl:
      "https://sketchfab.com/3d-models/mother-goddess-figurine-harappan-civilization-4e5bf5fbeb7b4904b351d7c92bc521eb",
    note:
      "The original standalone Drive copy exceeds the connector's 100 MiB download cap and GitHub's 100 MB ordinary file limit. A separate ZIP-provided version of this reconstruction has been extracted, optimized, and bundled under mother_goddess_figurine_harappan_civilization_optimized.glb.",
  },
];

export function formatModelSize(bytes: number) {
  if (bytes < 1_000_000) return `${(bytes / 1_000).toFixed(1)} KB`;
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
