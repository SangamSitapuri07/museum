import { MUSEUM_IMAGES, getImageCredit, type GalleryImageCredit } from "./imageCredits";

export type GalleryId =
  | "seals"
  | "daily-life"
  | "city-plan"
  | "crafts"
  | "archaeology"
  | "art-architecture";
export type MeshType =
  | "seal"
  | "toy-cart"
  | "figurine"
  | "great-bath"
  | "brick-stack"
  | "torso"
  | "pottery"
  | "priest-king"
  | "city-model"
  | "dancing-girl"
  | "weights";

export interface ModelProvenance {
  creator: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  sourceTitle: string;
  notesUrl: string;
  note: string;
}

export interface ArtifactData {
  id: string;
  model: string;
  modelPath?: string;
  modelCaption?: string;
  modelNote?: string;
  modelProvenance?: ModelProvenance;
  position: [number, number, number];
  scale: number;
  /** Additional scale for normalized source GLBs; fallback meshes keep `scale`. */
  sourceModelScale?: number;
  color: string;
  meshType: MeshType;
  gallery: GalleryId;
  name: string;
  worldLabel: string;
  alternateName?: string;
  period: string;
  material: string;
  dimensions?: string;
  discoveryLocation: string;
  currentLocation: string;
  significance: string;
  uncertainties: string;
  archaeologicalRef: string;
  image?: string;
}

export const ARTIFACTS: ArtifactData[] = [
  {
    id: "pashupati-seal",
    worldLabel: "Seated Figure Seal",
    model: "seal.glb",
    modelPath: "drive/museum-generated-pashupati.glb",
    modelCaption: "PROCEDURAL SYMBOLIC PLACEHOLDER · NOT A HISTORICAL SCAN",
    modelNote:
      "The Drive description identifies this as a simplified procedural placeholder, not a historical scan. “Pashupati” is a modern interpretation, not a translated Harappan name.",
    position: [-10, 0.84, -40],
    scale: 0.8,
    color: "#9b7950",
    meshType: "seal",
    gallery: "seals",
    name: "Seated Figure Seal",
    alternateName: "Often called the “Pashupati” seal",
    period: "Mature Harappan, c. 2500–2400 BCE",
    material: "Fired steatite",
    dimensions: "About 3.6 cm square",
    discoveryLocation: "Mohenjo-daro, present-day Sindh, Pakistan",
    currentLocation: "National Museum, New Delhi",
    significance:
      "A small square seal shows a seated, horned human-like figure surrounded by animals. Its finely cut surface and short inscription offer a vivid example of Harappan craft and visual communication.",
    uncertainties:
      "“Pashupati” and “Proto-Shiva” are modern labels, not translated Harappan names. The figure’s identity, posture and religious meaning remain uncertain; the Indus signs have not been securely deciphered.",
    archaeologicalRef:
      "Marshall, J. (ed.), Mohenjo-daro and the Indus Civilization (1931); Kenoyer, J. M., Ancient Cities of the Indus Valley Civilization (1998).",
    image: MUSEUM_IMAGES.pashupatiSeal,
  },
  {
    id: "unicorn-seal",
    worldLabel: "Horned Animal Seal",
    model: "seal.glb",
    modelPath: "drive/seal_from_the_indus_valley_civilization.glb",
    modelCaption: "GENERIC INDUS SEAL MODEL · MOTIF NOT VERIFIED",
    modelNote:
      "The linked model is a generic Indus Valley seal; its motif is not verified as the single-horned animal shown in this object record.",
    modelProvenance: {
      creator: "Lomri",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/seal-from-the-indus-valley-civilization-4529c276b52a4b73902dff0bc1ef132f",
      sourceTitle: "Seal from the Indus Valley Civilization",
      notesUrl:
        "https://sketchfab.com/3d-models/seal-from-the-indus-valley-civilization-4529c276b52a4b73902dff0bc1ef132f",
      note:
        "Generic seal model; the source record does not identify its motif. It should not be presented as a verified scan of this specific unicorn seal.",
    },
    position: [-6, 0.84, -44],
    scale: 0.82,
    color: "#b19469",
    meshType: "seal",
    gallery: "seals",
    name: "Single-horned Animal Seal",
    alternateName: "Commonly called the unicorn seal",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Fired steatite",
    dimensions: "Usually about 2.5–3.5 cm square",
    discoveryLocation: "Many Indus cities, including Harappa and Mohenjo-daro",
    currentLocation: "Collections in Pakistan, India and elsewhere",
    significance:
      "A single-horned animal is among the most frequent motifs on Indus seals. Seals and clay sealings were part of systems of identification, administration and exchange, though their exact use varied.",
    uncertainties:
      "It is debated whether the animal is mythical or a bull shown in profile. The object placed before it is not conclusively identified, and no accepted reading of the accompanying signs exists.",
    archaeologicalRef:
      "Kenoyer, J. M., Ancient Cities of the Indus Valley Civilization (1998); Parpola, A., Deciphering the Indus Script (1994).",
    image: MUSEUM_IMAGES.unicornSeal,
  },
  {
    id: "toy-cart",
    worldLabel: "Terracotta Cart",
    model: "toy_cart.glb",
    modelPath: "drive/indus_valley_toy_cart.glb",
    modelCaption: "DIGITAL MODEL · CC BY 4.0",
    modelProvenance: {
      creator: "Mily (MilySonaManohar)",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/indus-valley-toy-cart-379543b6b73444808f3768c16deddce0",
      sourceTitle: "Indus Valley Toy Cart",
      notesUrl:
        "https://sketchfab.com/3d-models/indus-valley-toy-cart-379543b6b73444808f3768c16deddce0",
      note:
        "Drive model credited to Mily; the exhibit retains the archaeological uncertainties about the label “toy.”",
    },
    position: [6, 0.84, -40],
    scale: 0.9,
    color: "#b76445",
    meshType: "toy-cart",
    gallery: "daily-life",
    name: "Terracotta Toy Cart",
    alternateName: "Miniature wheeled cart",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Fired terracotta",
    dimensions: "Examples vary in size",
    discoveryLocation: "Harappa and other Indus settlements",
    currentLocation: "Archaeological and museum collections",
    significance:
      "Small clay carts and wheels are among the many objects that illuminate everyday life. They show familiarity with wheeled vehicles, which were used across the wider region.",
    uncertainties:
      "The label “toy” is convenient but not certain for every miniature object; some may have had ritual or symbolic uses. The precise form of full-size carts is reconstructed from several kinds of evidence.",
    archaeologicalRef:
      "Possehl, G. L., The Indus Civilization: A Contemporary Perspective (2002); Kenoyer (1998).",
    image: MUSEUM_IMAGES.toyCart,
  },
  {
    id: "female-figurine",
    worldLabel: "Female Figurine",
    model: "mother_goddess.glb",
    modelPath:
      "drive/mother_goddess_figurine_harappan_civilization_optimized.glb",
    modelCaption: "AI-GENERATED RECONSTRUCTION · NOT A SCAN · CC BY 4.0",
    modelNote:
      "Sketchfab model by naeemahmedrasheed. This AI-generated reconstruction is based on Harappan female figurine examples; it is not a scan of an individual object. Geometry was Draco-compressed and 4096px textures resized to 2048px WebP for web delivery. The “Mother Goddess” identification remains debated.",
    modelProvenance: {
      creator: "naeemahmedrasheed",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/mother-goddess-figurine-harappan-civilization-4e5bf5fbeb7b4904b351d7c92bc521eb",
      sourceTitle: "Mother Goddess Figurine, Harappan Civilization",
      notesUrl:
        "https://sketchfab.com/3d-models/mother-goddess-figurine-harappan-civilization-4e5bf5fbeb7b4904b351d7c92bc521eb",
      note:
        "AI-generated reconstruction by naeemahmedrasheed, based on Harappan female figurine examples; not a scan of an individual object. Geometry Draco-compressed and textures resized to 2048px WebP for web delivery.",
    },
    position: [10, 0.84, -44],
    scale: 0.9,
    color: "#c47b53",
    meshType: "figurine",
    gallery: "daily-life",
    name: "Female Terracotta Figurine",
    alternateName: "Sometimes called a “Mother Goddess”",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Hand-modelled terracotta",
    discoveryLocation:
      "Found at multiple settlements, including Harappa and Mohenjo-daro",
    currentLocation: "Multiple museum collections",
    significance:
      "Many hand-modelled female figurines feature elaborate headdresses and applied ornaments. Their variety reveals skilled modelling and recurring visual conventions across the region.",
    uncertainties:
      "“Mother Goddess” is an interpretive label, not an established identification. The figurines’ roles—domestic, votive, playful or ritual—cannot be settled from appearance alone.",
    archaeologicalRef:
      "Kenoyer, J. M., Ancient Cities of the Indus Valley Civilization (1998); Miller, H. M.-L., The Archaeology of South Asia (2013).",
    image: MUSEUM_IMAGES.femaleFigurine,
  },
  {
    id: "great-bath",
    worldLabel: "Great Bath",
    model: "great_bath.glb",
    modelPath: "drive/the_great_bath.glb",
    modelCaption: "DIGITAL RECONSTRUCTION · NOT A SITE SURVEY",
    modelProvenance: {
      creator: "Aplis",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/the-great-bath-4796499b48e44d82b7286376c1d597cd",
      sourceTitle: "The Great Bath",
      notesUrl:
        "https://sketchfab.com/3d-models/the-great-bath-4796499b48e44d82b7286376c1d597cd",
      note:
        "A downloadable digital model from Sketchfab. It is an interpretive model, not a measured archaeological site survey.",
    },
    position: [-10, 0.84, -60],
    scale: 0.84,
    sourceModelScale: 0.84,
    color: "#5e8d8d",
    meshType: "great-bath",
    gallery: "city-plan",
    name: "Great Bath of Mohenjo-daro",
    alternateName: "Digital scale interpretation",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Fired brick, gypsum mortar and bitumen",
    dimensions: "Pool about 12 × 7 m; about 2.4 m deep",
    discoveryLocation: "Citadel mound, Mohenjo-daro, Sindh, Pakistan",
    currentLocation: "Archaeological remains in situ",
    significance:
      "The carefully built brick tank has steps, a surrounding courtyard and a drainage arrangement. Bitumen was used to help make the pool watertight, demonstrating sophisticated construction knowledge.",
    uncertainties:
      "The building’s purpose is not identified by inscriptions. Ritual bathing is one hypothesis, but who used the structure and for what activities remain unknown.",
    archaeologicalRef:
      "Jansen, M., “Water Supply and Sewage Disposal at Mohenjo-Daro,” World Archaeology 21(2), 1989; UNESCO World Heritage Centre, Mohenjo-daro.",
    image: MUSEUM_IMAGES.greatBath,
  },
  {
    id: "harappan-brick",
    worldLabel: "Fired Brick",
    model: "pottery.glb",
    modelPath: "drive/museum-generated-brick.glb",
    modelCaption: "PROCEDURAL ILLUSTRATION · NOT A HISTORICAL SCAN",
    modelNote:
      "Drive metadata describes this brick as a procedural illustrative reconstruction, not a historical scan.",
    position: [-6, 0.84, -64],
    scale: 0.86,
    color: "#a9573a",
    meshType: "brick-stack",
    gallery: "city-plan",
    name: "Standardized Fired Brick",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Kiln-fired clay",
    dimensions: "Many bricks follow a 1:2:4 proportion",
    discoveryLocation: "Numerous settlements across the Indus region",
    currentLocation: "In situ at archaeological sites and in collections",
    significance:
      "Brick dimensions often follow a consistent proportional system at widely separated settlements. Fired brick was especially useful for structures exposed to water and for durable construction.",
    uncertainties:
      "The degree of standardization varies by site and period. Similar proportions do not by themselves tell us whether standards were imposed centrally or maintained by shared practice.",
    archaeologicalRef:
      "Jansen, M., Mohenjo-daro: City of the Indus Valley (1993); Kenoyer (1998).",
    image: MUSEUM_IMAGES.brickDiagram,
  },
  {
    id: "red-torso",
    worldLabel: "Jasper Torso",
    model: "red_torso.glb",
    modelPath: "drive/red_jasper_male_torso__harappa___-_3d_model.glb",
    modelCaption: "HIGH-DETAIL DIGITAL MODEL · SOURCE CREDIT BELOW",
    modelNote:
      "This source file is about 61.7 MB. The Sketchfab listing tags it as photogrammetry/scan, but the precise scan provenance should be checked on the creator's record.",
    modelProvenance: {
      creator: "naeemahmedrasheed",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/red-jasper-male-torso-harappa-3d-model-1bd44a715f6e41dd92f43ab80bbfc714",
      sourceTitle: "Red Jasper Male Torso / Harappa",
      notesUrl:
        "https://sketchfab.com/3d-models/red-jasper-male-torso-harappa-3d-model-1bd44a715f6e41dd92f43ab80bbfc714",
      note:
        "Creator's 3D model of the Harappa red jasper torso. Credit the creator and link the source and license when reusing it.",
    },
    position: [8, 0.84, -60],
    scale: 0.86,
    color: "#8d342f",
    meshType: "torso",
    gallery: "crafts",
    name: "Red Jasper Male Torso",
    period: "Mature Harappan, c. 2500–1900 BCE",
    material: "Polished red jasper",
    dimensions: "Fragment about 9 cm high",
    discoveryLocation: "Harappa, Punjab, Pakistan",
    currentLocation: "National Museum, New Delhi",
    significance:
      "This rare small sculpture is carefully polished and modelled. It is evidence that Harappan artisans worked in stone as well as clay, metal, shell and semi-precious materials.",
    uncertainties:
      "The head and limbs are missing, so the figure’s identity and original appearance are unknown. Comparisons with other ancient sculpture are useful but do not establish direct influence.",
    archaeologicalRef:
      "Kenoyer, J. M., Ancient Cities of the Indus Valley Civilization (1998).",
    image: MUSEUM_IMAGES.redJasperTorso,
  },
  {
    id: "painted-pottery",
    worldLabel: "Painted Vessel",
    model: "pottery.glb",
    modelPath: "drive/bronze_age_pot_nmk1b6s3.glb",
    modelCaption: "BRONZE AGE VESSEL MODEL · SKETCHFAB STANDARD",
    modelNote:
      "The included file is titled “Bronze Age pot,” not a documented scan of this specific Harappan vessel. Its embedded Sketchfab Standard license is not a Creative Commons license; confirm redistribution rights before external reuse.",
    modelProvenance: {
      creator: "Igor Denisov (Digor)",
      license: "Sketchfab Standard",
      licenseUrl: "https://sketchfab.com/licenses",
      sourceUrl:
        "https://sketchfab.com/3d-models/bronze-age-pot-nmk1b6s3-28ed39cdb95d462ea7e1b02c1fd719a7",
      sourceTitle: "Bronze Age pot NMK1B6S3",
      notesUrl:
        "https://sketchfab.com/3d-models/bronze-age-pot-nmk1b6s3-28ed39cdb95d462ea7e1b02c1fd719a7",
      note:
        "Sketchfab Standard license metadata is embedded in the GLB; this is not a Creative Commons grant. Check the creator's terms before redistributing or using it outside this project.",
    },
    position: [12, 0.84, -64],
    scale: 0.92,
    sourceModelScale: 0.4,
    color: "#b75636",
    meshType: "pottery",
    gallery: "crafts",
    name: "Painted Pottery Vessel",
    alternateName: "Black-on-red ware",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Wheel-made terracotta with painted decoration",
    discoveryLocation: "Harappa, Mohenjo-daro, Lothal and other settlements",
    currentLocation: "Archaeological and museum collections",
    significance:
      "Vessels combine practical forms with painted geometric and natural motifs. Shared techniques and styles are visible across many sites, alongside local variation.",
    uncertainties:
      "The meaning of individual motifs is not securely known. Similar styles may reflect shared traditions, exchange between workshops or other connections.",
    archaeologicalRef:
      "Shaffer, J. G., “The Indus Valley, Baluchistan and Helmand Traditions,” in Chronologies in Old World Archaeology (1992).",
    image: MUSEUM_IMAGES.potteryJar,
  },
  {
    id: "bearded-man",
    worldLabel: "Bearded Bust",
    model: "priest_king.glb",
    modelPath: "drive/priest_king_from_indus_valley_civilization.glb",
    modelCaption: "INTERPRETIVE MODEL · NOT A VERIFIED SCAN",
    modelNote:
      "The Sketchfab creator describes this as an STL model. “Priest-King” is a modern label; the figure's role is not established.",
    modelProvenance: {
      creator: "parakrampandey04",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/priest-king-from-indus-valley-civilization-7cc066bb3662415584b7b146bc4056af",
      sourceTitle: "Priest King from Indus Valley Civilization",
      notesUrl:
        "https://sketchfab.com/3d-models/priest-king-from-indus-valley-civilization-7cc066bb3662415584b7b146bc4056af",
      note:
        "Sketchfab model by parakrampandey04. Credit the creator and link the source and license when reusing the model.",
    },
    position: [-8, 0.84, -78],
    scale: 0.84,
    sourceModelScale: 0.5,
    color: "#80715d",
    meshType: "priest-king",
    gallery: "archaeology",
    name: "Bearded Man Bust",
    alternateName: "Traditionally called the “Priest-King”",
    period: "Mature Harappan, c. 2000–1900 BCE",
    material: "Steatite with traces of pigment",
    dimensions: "About 17.5 cm high",
    discoveryLocation: "Mohenjo-daro, excavated in the 1920s",
    currentLocation: "National Museum of Pakistan, Karachi",
    significance:
      "The bust is notable for its patterned robe, carefully carved beard and inlaid eyes. Its trefoil motif has parallels in the wider ancient Near East, although the nature of any connection is not certain.",
    uncertainties:
      "“Priest-King” is a modern name. There is no direct evidence that the figure was a priest or ruler, and the political institutions of Harappan cities remain incompletely understood.",
    archaeologicalRef:
      "Mackay, E. J. H., Further Excavations at Mohenjo-daro (1938); Kenoyer (1998).",
    image: MUSEUM_IMAGES.priestKing,
  },
  {
    id: "mohenjo-model",
    worldLabel: "City Model",
    model: "mohenjo_daro.glb",
    modelPath: "drive/mohenjo-daro_indus_valley_civilization.glb",
    modelCaption: "INTERPRETIVE CITY MODEL · NOT A SITE SURVEY",
    modelNote:
      "A simplified city model from Sketchfab; use it as an interpretation, not a measured reconstruction of the excavated site.",
    modelProvenance: {
      creator: "Chenzoss",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/mohenjo-daro-indus-valley-civilization-bec66dfa9b8b4dae9a9d7f3e56e2f6bc",
      sourceTitle: "Mohenjo-Daro Indus Valley Civilization",
      notesUrl:
        "https://sketchfab.com/3d-models/mohenjo-daro-indus-valley-civilization-bec66dfa9b8b4dae9a9d7f3e56e2f6bc",
      note:
        "Interpretive city model by Chenzoss; it is not a measured site survey.",
    },
    position: [8, 0.84, -78],
    scale: 0.62,
    color: "#70806b",
    meshType: "city-model",
    gallery: "archaeology",
    name: "Mohenjo-daro City Model",
    alternateName: "Interpretive reconstruction",
    period: "Mature Harappan, c. 2500–1900 BCE",
    material: "Digital reconstruction based on excavated remains",
    discoveryLocation: "Larkana District, Sindh, Pakistan",
    currentLocation: "Mohenjo-daro is a UNESCO World Heritage site",
    significance:
      "Excavated neighbourhoods reveal streets, wells, drains and buildings laid out with considerable planning. The city is among the best-known urban centres of the Indus civilization.",
    uncertainties:
      "A digital model simplifies a complex site and must not be mistaken for a complete reconstruction. Population estimates, the city’s political organization and the causes of urban change are debated.",
    archaeologicalRef:
      "UNESCO World Heritage Centre, Archaeological Ruins at Moenjodaro; Marshall (1931); Kenoyer (1998).",
    image: MUSEUM_IMAGES.cityPlan,
  },
  {
    id: "dancing-girl",
    worldLabel: "Bronze Figurine",
    model: "dancing_girl_mohenjo_daro_ai_reconstruction.glb",
    modelPath: "drive/dancing_girl_mohenjo_daro_ai_reconstruction.glb",
    modelCaption: "AI-GENERATED RECONSTRUCTION · NOT A SCAN · CC BY 4.0",
    modelNote:
      "The creator labels this reconstruction as the Dancing Girl; Sketchfab marks it as AI-generated. It is not a photogrammetric capture or museum-endorsed scan of the National Museum object, so treat its details as interpretation.",
    modelProvenance: {
      creator: "naeemahmedrasheed",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl:
        "https://sketchfab.com/3d-models/dancing-girl-of-mohenjo-daro-reborn-in-3d-c680561ce1fb4556a30b5459fff22518",
      sourceTitle: "Dancing Girl of Mohenjo-daro Reborn in 3D",
      notesUrl:
        "https://sketchfab.com/3d-models/dancing-girl-of-mohenjo-daro-reborn-in-3d-c680561ce1fb4556a30b5459fff22518",
      note:
        "AI-generated reconstruction by naeemahmedrasheed, labeled by its creator as the Dancing Girl of Mohenjo-daro; not a verified scan of the National Museum object. The 62.7 MB source was simplified from about 1.9 million to about 388,000 triangles, Draco-compressed, and resized to a 1024px WebP texture for web delivery. Attribution and source metadata are preserved.",
    },
    position: [4, 0.84, -94],
    scale: 0.94,
    sourceModelScale: 0.94,
    color: "#b1813f",
    meshType: "dancing-girl",
    gallery: "art-architecture",
    name: "Bronze Figurine from Mohenjo-daro",
    alternateName: "Commonly known as the “Dancing Girl”",
    period: "Mature Harappan, c. 2500–1900 BCE",
    material: "Bronze, probably cast by the lost-wax process",
    dimensions: "About 10.5 cm high",
    discoveryLocation: "Mohenjo-daro, excavated by Ernest Mackay",
    currentLocation: "National Museum, New Delhi",
    significance:
      "The small bronze figure demonstrates sophisticated metalworking. Its confident, informal pose and ornamented arm have made it one of the most widely recognized objects from the civilization.",
    uncertainties:
      "“Dancing Girl” is a modern title, not a proven description of her activity or status. The object’s original context and function do not establish whether it was a portrait, ritual figure or decorative object.",
    archaeologicalRef:
      "Mackay, E. J. H., Further Excavations at Mohenjo-daro (1938); Kenoyer (1998).",
    image: MUSEUM_IMAGES.dancingGirl,
  },
  {
    id: "weight-set",
    worldLabel: "Chert Weights",
    model: "pottery.glb",
    modelCaption: "PROCEDURAL CUBICAL DISPLAY SET · NOT A SCAN",
    modelNote:
      "No matching weights GLB was in Drive. These cubes are a small procedural illustration, not measured examples; the Harappa reference page linked in the model archive contains archaeological photographs.",
    position: [-4, 0.84, -94],
    scale: 0.92,
    color: "#77796f",
    meshType: "weights",
    gallery: "art-architecture",
    name: "Cubical Chert Weights",
    alternateName: "Standardized stone weights",
    period: "Mature Harappan, c. 2600–1900 BCE",
    material: "Chert and other stones",
    discoveryLocation: "Many settlements across the Indus region",
    currentLocation: "Archaeological and museum collections",
    significance:
      "Carefully shaped weights occur in recurring systems, including binary progressions. Their distribution is important evidence for shared measurement practices and organized exchange.",
    uncertainties:
      "The exact commodities weighed and the institutions that maintained measurement standards are unknown. Individual systems and values vary, and comparisons with other regions require caution.",
    archaeologicalRef:
      "Kenoyer (1998); Vidale, M., “Aspects of Harappan Urban Craft Production,” in Indus Ethnobiology (2010).",
    image: MUSEUM_IMAGES.weights,
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  image?: string;
  imageAlt?: string;
  imageNote?: string;
  imageCredit?: GalleryImageCredit;
  period?: string;
  material?: string;
  dimensions?: string;
  location?: string;
  currentLocation?: string;
  description: string;
  significance?: string;
  uncertainties?: string;
  tags: string[];
  source?: string;
  section: GalleryId;
  subSection?: string;
  artInfo?: Record<string, string>;
}

const item = (
  data: Omit<GalleryItem, "section">,
  section: GalleryId,
): GalleryItem => ({
  ...data,
  section,
  imageCredit: data.imageCredit ?? getImageCredit(data.image),
});

export const GALLERY_SECTIONS: {
  id: GalleryId;
  label: string;
  icon: string;
  kicker: string;
  intro: string;
}[] = [
  {
    id: "seals",
    label: "Seals & signs",
    icon: "◈",
    kicker: "Marks, motifs & meaning",
    intro:
      "Small objects with a large afterlife: seals, sealings and the still-undeciphered signs of the Indus script.",
  },
  {
    id: "daily-life",
    label: "Daily life",
    icon: "⌂",
    kicker: "People & everyday objects",
    intro:
      "Figurines, carts, ornaments and vessels offer glimpses of daily routines—though objects rarely tell a complete story on their own.",
  },
  {
    id: "city-plan",
    label: "Cities & water",
    icon: "▦",
    kicker: "Urban design & engineering",
    intro:
      "Explore streets, wells, drains and carefully built water structures across a network of ancient cities.",
  },
  {
    id: "crafts",
    label: "Craft & exchange",
    icon: "✳",
    kicker: "Materials, skill & movement",
    intro:
      "Harappan makers worked stone, shell, faience, metal and clay, connecting workshops with far-reaching exchange.",
  },
  {
    id: "archaeology",
    label: "Archaeology",
    icon: "⌕",
    kicker: "Sites & discovery",
    intro:
      "A century of excavation has transformed how the Indus world is understood—and continues to be revised by new research.",
  },
  {
    id: "art-architecture",
    label: "Art & architecture",
    icon: "▤",
    kicker: "Form, image & space",
    intro:
      "Look closely at visual expression and built environments, while separating what is observed from what is inferred.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  item(
    {
      id: "seal-pashupati",
      title: "Seated figure seal",
      image: ARTIFACTS[0].image!,
      period: "c. 2500–2400 BCE",
      material: "Steatite",
      dimensions: "About 3.6 cm square",
      location: "Mohenjo-daro",
      currentLocation: "National Museum, New Delhi",
      description:
        "A horned, seated figure appears among animals on this finely carved seal.",
      significance:
        "A celebrated object in discussions of Indus imagery and iconography.",
      uncertainties:
        "“Pashupati” is a modern label; the figure’s identity and meaning are unknown.",
      tags: ["seal", "figure", "script"],
      source: "National Museum, New Delhi",
      imageAlt: "Historical halftone reproduction of the seated Pashupati seal with animals and a short sign row.",
      imageNote: "Archival reproduction from E. J. H. Mackay’s 1935 publication, not a modern photograph of the museum object.",
    },
    "seals",
  ),
  item(
    {
      id: "seal-unicorn",
      title: "Single-horned animal seal",
      image: ARTIFACTS[1].image!,
      period: "c. 2600–1900 BCE",
      material: "Steatite",
      location: "Multiple Indus sites",
      description:
        "A frequent seal motif depicts a single-horned animal before a small stand-like object.",
      significance:
        "Seals and sealings are important evidence for marking and exchange practices.",
      uncertainties:
        "Both the animal and the object before it remain unidentified.",
      tags: ["seal", "animal", "trade"],
      source: "Wikimedia Commons",
      imageAlt: "Steatite seal with a single-horned animal and short Indus signs, photographed in a museum display.",
    },
    "seals",
  ),
  item(
    {
      id: "indus-script-tablet",
      title: "Seal faces and Indus signs",
      image: MUSEUM_IMAGES.harappanSeals,
      period: "c. 2600–1900 BCE",
      material: "Fired steatite seals",
      location: "Several settlements",
      description:
        "This photograph shows several carved seal faces; short sign sequences also appear on tablets, pottery and other objects.",
      significance:
        "The script is central to questions about administration, identity and communication.",
      uncertainties:
        "No generally accepted decipherment exists; the number and nature of signs are debated.",
      tags: ["script", "seal", "inscription"],
      source: "Wikimedia Commons",
      imageAlt: "Display of several carved Harappan seal faces with animal motifs and short sign sequences; no tablet is shown.",
    },
    "seals",
  ),
  item(
    {
      id: "elephant-seal",
      title: "Elephant seal",
      image: MUSEUM_IMAGES.elephantSeal,
      period: "Mature Harappan",
      material: "Steatite",
      location: "Harappa and other sites",
      description:
        "Animals including elephants, bulls, rhinoceroses and composite creatures appear on seals.",
      tags: ["seal", "elephant", "animal"],
      source: "Wikimedia Commons",
      imageAlt: "Two Harappan seal faces on display; the larger seal shows an elephant and Indus signs.",
    },
    "seals",
  ),
  item(
    {
      id: "script-signs",
      title: "Indus signs",
      image: undefined,
      period: "Mature Harappan",
      description: "A text record of the short sign sequences attested on seals and other objects.",
      imageNote: "No rights-cleared sign chart or close-up is included for this record.",
      significance:
        "The short inscriptions have resisted proposed readings for generations.",
      uncertainties:
        "Counts vary depending on how sign variants and damaged examples are classified.",
      tags: ["script", "signs", "writing"],
      source: "Wikimedia Commons",
    },
    "seals",
  ),
  item(
    {
      id: "bearded-man-photo",
      title: "Bearded man bust",
      image: ARTIFACTS[8].image!,
      period: "c. 2000–1900 BCE",
      material: "Steatite",
      dimensions: "About 17.5 cm high",
      location: "Mohenjo-daro",
      currentLocation: "National Museum of Pakistan",
      description:
        "A small bust with a patterned robe and carefully modelled beard.",
      significance:
        "Its modern nickname “Priest-King” is not an archaeological identification.",
      uncertainties: "The sitter’s status and role are unknown.",
      tags: ["sculpture", "bust", "steatite"],
      source: "Wikimedia Commons",
      imageAlt: "Steatite bust from Mohenjo-daro, photographed against a dark background.",
    },
    "daily-life",
  ),
  item(
    {
      id: "dancing-girl-photo",
      title: "Bronze figurine",
      image: ARTIFACTS[10].image!,
      period: "Mature Harappan",
      material: "Bronze",
      dimensions: "About 10.5 cm high",
      location: "Mohenjo-daro",
      currentLocation: "National Museum, New Delhi",
      description:
        "A bronze figure with one arm resting at the hip and rows of bangles.",
      significance:
        "The object demonstrates skilled metalworking and a distinctive naturalistic pose.",
      uncertainties:
        "“Dancing Girl” is a modern name; the activity represented is uncertain.",
      tags: ["bronze", "figurine", "lost-wax"],
      source: "Wikimedia Commons",
      imageAlt: "Bronze figure from Mohenjo-daro displayed standing on a museum pedestal.",
    },
    "daily-life",
  ),
  item(
    {
      id: "female-figurine-photo",
      title: "Female terracotta figurine",
      image: MUSEUM_IMAGES.femaleFigurine,
      period: "Mature Harappan",
      material: "Terracotta",
      location: "Harappa and other sites",
      description:
        "Hand-modelled figures vary in their headdresses, ornaments and proportions.",
      significance:
        "Figurines are among the most numerous classes of small finds.",
      uncertainties: "Their purpose cannot be inferred from form alone.",
      tags: ["terracotta", "figurine", "daily life"],
      source: "Wikimedia Commons",
      imageAlt: "Two hand-modelled terracotta figurines shown in a museum display.",
    },
    "daily-life",
  ),
  item(
    {
      id: "toy-cart-photo",
      title: "Terracotta toy cart",
      image: ARTIFACTS[2].image!,
      period: "Mature Harappan",
      material: "Terracotta",
      location: "Harappa and other sites",
      description:
        "Miniature carts and wheels are found at a number of Indus settlements.",
      significance:
        "They provide evidence for familiarity with wheeled transport.",
      uncertainties:
        "“Toy” is a conventional description; not every miniature object had the same use.",
      tags: ["toy", "cart", "terracotta"],
      source: "Wikimedia Commons",
      imageAlt: "A miniature wheeled cart from the National Museum, New Delhi.",
    },
    "daily-life",
  ),
  item(
    {
      id: "carnelian-beads",
      title: "Carnelian beads",
      image: MUSEUM_IMAGES.carnelianPlate,
      period: "Mature Harappan",
      material: "Carnelian and other materials",
      location: "Harappa and other sites",
      description:
        "Carnelian beads were shaped, drilled and sometimes heat-treated by skilled craftspeople.",
      significance:
        "Beads found beyond the Indus region attest to long-distance connections.",
      uncertainties: "The route and organization of exchange varied over time.",
      tags: ["beads", "jewellery", "trade"],
      source: "Wikimedia Commons",
      imageAlt: "A historical line illustration of decorated Harappan carnelian beads with a scale.",
    },
    "daily-life",
  ),
  item(
    {
      id: "painted-pottery-photo",
      title: "Painted pottery",
      image: ARTIFACTS[7].image!,
      period: "Mature Harappan",
      material: "Terracotta with painted slip",
      location: "Multiple sites",
      description:
        "Geometric and natural motifs decorate a range of wheel-made vessels.",
      significance:
        "Shared forms coexist with regional and chronological differences.",
      tags: ["pottery", "painted", "ceramic"],
      source: "Wikimedia Commons",
      imageAlt: "A painted Harappan pottery vessel in a museum collection.",
    },
    "daily-life",
  ),
  item(
    {
      id: "weights-photo",
      title: "Cubical weights",
      image: ARTIFACTS[11].image!,
      period: "Mature Harappan",
      material: "Chert and other stones",
      location: "Multiple sites",
      description:
        "Carefully shaped weights occur in related measurement systems.",
      significance:
        "They suggest widely shared conventions for weighing goods.",
      uncertainties:
        "The goods measured and the authorities behind these conventions are unknown.",
      tags: ["weights", "trade", "measurement"],
      source: "Wikimedia Commons",
      imageAlt: "A group of cubical Harappan weights in a museum display.",
    },
    "daily-life",
  ),
  item(
    {
      id: "city-aerial",
      title: "Mohenjo-daro: archaeological landscape",
      image: MUSEUM_IMAGES.hero,
      period: "Mature Harappan",
      location: "Sindh, Pakistan",
      description:
        "The excavated mound preserves portions of a once extensive urban settlement.",
      significance:
        "Mohenjo-daro is one of the major cities of the Indus civilization.",
      uncertainties:
        "Excavated areas represent only part of the original settlement and have undergone conservation changes.",
      tags: ["city", "mohenjo-daro", "site"],
      source: "Wikimedia Commons",
      imageAlt: "Panoramic view across excavated brick buildings at Mohenjo-daro.",
    },
    "city-plan",
  ),
  item(
    {
      id: "great-bath-photo",
      title: "The Great Bath",
      image: ARTIFACTS[4].image!,
      period: "Mature Harappan",
      material: "Fired brick and bitumen",
      dimensions: "About 12 × 7 m",
      location: "Mohenjo-daro",
      description:
        "A brick-lined pool is set within a complex of rooms and a courtyard.",
      significance:
        "Its watertight construction and drainage are notable engineering features.",
      uncertainties: "Its specific social or ceremonial purpose is unknown.",
      tags: ["bath", "water", "architecture"],
      source: "Wikimedia Commons",
      imageAlt: "Excavated brick pool and steps at Mohenjo-daro’s Great Bath.",
    },
    "city-plan",
  ),
  item(
    {
      id: "drainage",
      title: "Drainage channel at Lothal",
      image: MUSEUM_IMAGES.lothalDrainage,
      period: "Mature Harappan",
      material: "Brick",
      location: "Lothal, Gujarat, India",
      description:
        "A brick-lined channel is visible among the excavated remains at Lothal.",
      significance:
        "The channel is a visible example of brick-built water management at the site.",
      uncertainties:
        "Preservation and excavation vary; not every household had the same facilities.",
      tags: ["drainage", "water", "engineering"],
      source: "Wikimedia Commons",
      imageAlt: "Brick-lined drainage channel among excavated remains at Lothal.",
    },
    "city-plan",
  ),
  item(
    {
      id: "lothal",
      title: "Lothal settlement",
      image: MUSEUM_IMAGES.lothalSite,
      period: "Mature Harappan",
      location: "Gujarat, India",
      description:
        "Lothal was an important settlement in the southern part of the Indus cultural network.",
      significance:
        "Its location and material finds indicate connections with regional and overseas exchange.",
      uncertainties:
        "The large basin at Lothal is often called a dockyard, but its precise function is debated.",
      tags: ["lothal", "water", "exchange"],
      source: "Wikimedia Commons",
      imageAlt: "Archaeological remains at Lothal, Gujarat.",
    },
    "city-plan",
  ),
  item(
    {
      id: "dholavira",
      title: "Dholavira waterworks",
      image: MUSEUM_IMAGES.dholavira,
      period: "Mature Harappan",
      location: "Kutch, Gujarat, India",
      description:
        "Dholavira is known for reservoirs and water-management features adapted to a dry landscape.",
      significance:
        "The city’s architecture and water systems reveal a distinctive regional plan.",
      uncertainties:
        "The operation and chronology of individual structures continue to be studied.",
      tags: ["dholavira", "reservoir", "water"],
      source: "Wikimedia Commons",
      imageAlt: "Ruins within the Dholavira archaeological site.",
    },
    "city-plan",
  ),
  item(
    {
      id: "street-grid",
      title: "Street and block plan",
      image: MUSEUM_IMAGES.cityPlan,
      period: "Mature Harappan",
      location: "Mohenjo-daro",
      description:
        "Excavated streets intersect with lanes and building blocks in planned arrangements.",
      significance:
        "Urban layouts show evidence of design and repeated building conventions.",
      uncertainties:
        "The degree of planning differed between cities and across phases.",
      tags: ["streets", "grid", "planning"],
      source: "Wikimedia Commons",
      imageAlt: "Original schematic street-grid diagram; not to scale and not a surveyed site plan.",
    },
    "city-plan",
  ),
  item(
    {
      id: "red-torso-photo",
      title: "Red jasper torso",
      image: ARTIFACTS[6].image!,
      period: "Mature Harappan",
      material: "Red jasper",
      dimensions: "Fragment about 9 cm high",
      location: "Harappa",
      description: "A small, polished stone sculpture survives as a fragment.",
      significance: "It points to a sophisticated tradition of stone carving.",
      uncertainties:
        "The original figure’s identity and full appearance are not known.",
      tags: ["sculpture", "jasper", "craft"],
      source: "Wikimedia Commons",
      imageAlt: "Small red jasper male torso from Harappa, shown against a light background.",
    },
    "crafts",
  ),
  item(
    {
      id: "bronze-tools",
      title: "Copper-alloy tools",
      image: undefined,
      period: "Mature Harappan",
      material: "Copper and copper alloys",
      location: "Multiple sites",
      description:
        "Metal tools and implements include objects such as blades, chisels and points.",
      significance:
        "Metal production required access to raw materials and specialist knowledge.",
      uncertainties:
        "Alloy composition and tool functions vary across examples.",
      tags: ["metal", "tools", "craft"],
      source: "Wikimedia Commons",
      imageNote: "No photo is shown until a rights-cleared source is verified.",
    },
    "crafts",
  ),
  item(
    {
      id: "etched-carnelian",
      title: "Etched carnelian beads",
      image: MUSEUM_IMAGES.etchedCarnelian,
      period: "Mature Harappan",
      material: "Carnelian",
      location: "Indus sites and other exchange centres",
      description:
        "Fine beads could be drilled and decorated using demanding techniques.",
      significance:
        "Comparable materials found far from the Indus region point to extensive exchange.",
      uncertainties:
        "The exact movement of craftspeople and objects is reconstructed from incomplete finds.",
      tags: ["beads", "trade", "carnelian"],
      source: "Wikimedia Commons",
      imageAlt: "A close-up image of a single etched carnelian bead from Mohenjo-daro.",
    },
    "crafts",
  ),
  item(
    {
      id: "faience",
      title: "Faience and glazed objects",
      image: undefined,
      period: "Mature Harappan",
      material: "Faience",
      location: "Multiple sites",
      description:
        "Brightly coloured faience was used for beads and small objects.",
      significance:
        "Its manufacture involved controlled heating and specialized material knowledge.",
      uncertainties:
        "Recipes and production methods differed across time and place.",
      tags: ["faience", "glaze", "craft"],
      source: "Wikimedia Commons",
      imageNote: "No object photo is shown until a rights-cleared source is verified.",
    },
    "crafts",
  ),
  item(
    {
      id: "harappa-site",
      title: "Harappa archaeological site",
      image: MUSEUM_IMAGES.harappaWell,
      period: "Excavated from 1920s",
      location: "Punjab, Pakistan",
      description:
        "Excavations at Harappa helped establish the scale and character of the Indus civilization.",
      significance: "The civilization takes its modern name from this site.",
      uncertainties:
        "Much of the ancient settlement was damaged before modern archaeological recording.",
      tags: ["harappa", "excavation", "site"],
      source: "Wikimedia Commons",
      imageAlt: "A well and bathing platforms among the archaeological remains at Harappa.",
    },
    "archaeology",
  ),
  item(
    {
      id: "excavation-mohenjo",
      title: "Mohenjo-daro excavations",
      image: MUSEUM_IMAGES.hero,
      period: "Major campaigns in the 1920s",
      location: "Sindh, Pakistan",
      description:
        "Early excavations exposed streets, buildings and objects that reshaped ancient South Asian history.",
      significance:
        "Archaeological methods and documentation have changed substantially since the first campaigns.",
      tags: ["excavation", "mohenjo-daro", "history"],
      source: "Wikimedia Commons",
      imageAlt: "Panoramic view across excavated brick buildings at Mohenjo-daro.",
    },
    "archaeology",
  ),
  item(
    {
      id: "rakhigarhi",
      title: "Rakhigarhi landscape",
      image: MUSEUM_IMAGES.rakhigarhi,
      period: "Harappan periods",
      location: "Haryana, India",
      description:
        "Rakhigarhi is among the largest known Harappan settlements and remains an active area of research.",
      significance:
        "Its finds contribute to a more geographically diverse understanding of the civilization.",
      uncertainties:
        "Site size estimates and settlement boundaries depend on survey methods and preservation.",
      tags: ["rakhigarhi", "site", "research"],
      source: "Wikimedia Commons",
      imageAlt: "Landscape and mound at the Rakhigarhi archaeological site.",
    },
    "archaeology",
  ),
  item(
    {
      id: "john-marshall",
      title: "John Marshall",
      image: undefined,
      period:
        "Director-General of the Archaeological Survey of India, 1902–1928",
      location: "British India",
      description:
        "Marshall oversaw major excavations and publications at Mohenjo-daro and Harappa.",
      significance:
        "His work publicized the civilization internationally, while later scholarship has revised many early interpretations.",
      tags: ["archaeologist", "history", "excavation"],
      source: "Wikimedia Commons",
      imageNote: "Text-only record; no portrait is included without a verified image license.",
    },
    "archaeology",
  ),
  item(
    {
      id: "art-dancing",
      title: "Bronze figurine: pose and technique",
      image: ARTIFACTS[10].image!,
      period: "Mature Harappan",
      material: "Bronze",
      location: "Mohenjo-daro",
      description:
        "A small figure demonstrates controlled casting and a memorable, asymmetrical pose.",
      significance:
        "Lost-wax casting is one technique used in ancient metalworking; this figure is widely cited in discussions of Harappan bronze craft.",
      uncertainties:
        "The pose does not establish that the figure depicts a dancer.",
      tags: ["sculpture", "bronze", "art"],
      source: "Wikimedia Commons",
      subSection: "sculpture",
      artInfo: {
        Technique:
          "Often described as lost-wax casting; specific production details are inferred from the finished object.",
        "Artistic note":
          "The figure is shown with one hand at the hip and multiple bangles on an arm.",
        "Interpretive caution":
          "The modern title does not prove the figure’s activity or identity.",
      },
      imageAlt: "Bronze figure from Mohenjo-daro displayed standing on a museum pedestal.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-bust",
      title: "Bearded bust: carved surface",
      image: ARTIFACTS[8].image!,
      period: "Mature Harappan",
      material: "Steatite",
      location: "Mohenjo-daro",
      description:
        "Incised details and traces of pigment create a carefully finished surface.",
      significance:
        "The robe’s trefoil pattern has parallels in other regions, but the relationship is not certain.",
      uncertainties:
        "The name “Priest-King” is not supported by direct evidence.",
      tags: ["sculpture", "steatite", "art"],
      source: "Wikimedia Commons",
      subSection: "sculpture",
      artInfo: {
        Technique:
          "Steatite carving with fine incised details; pigment traces have been reported.",
        "Artistic note":
          "The repeating trefoil pattern is a prominent decorative feature.",
        "Interpretive caution":
          "Neither the sitter’s title nor status is known.",
      },
      imageAlt: "Steatite bust from Mohenjo-daro, photographed against a dark background.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-unicorn-seal",
      title: "Animal seal: the single-horn motif",
      image: ARTIFACTS[1].image!,
      period: "Mature Harappan",
      material: "Fired steatite",
      location: "Multiple Indus sites",
      description:
        "A familiar animal motif is paired with a short sign sequence and a stand-like form.",
      significance:
        "The carved image and signs show how compact visual information was placed on small objects.",
      uncertainties:
        "Neither the animal’s identity nor the sign sequence has a secure interpretation.",
      tags: ["seal", "motif", "script"],
      source: "Wikimedia Commons",
      subSection: "seals-art",
      artInfo: {
        Motif: "Single-horned animal in profile, commonly called a unicorn.",
        "Surface design":
          "Incised lines define the animal, signs and a small object in front of it.",
        "Interpretive caution":
          "Modern descriptions do not translate the original image or inscription.",
      },
      imageAlt: "Steatite seal with a single-horned animal and short Indus signs, photographed in a museum display.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-seated-figure-seal",
      title: "Seated figure seal: image and inscription",
      image: ARTIFACTS[0].image!,
      period: "c. 2500–2400 BCE",
      material: "Fired steatite",
      location: "Mohenjo-daro",
      description:
        "A compact composition combines an unusual seated figure, surrounding animals and Indus signs.",
      significance:
        "The seal has prompted long-running debate about Indus iconography.",
      uncertainties:
        "Its modern nickname does not establish the figure’s identity or religious significance.",
      tags: ["seal", "figure", "iconography"],
      source: "Wikimedia Commons",
      subSection: "seals-art",
      artInfo: {
        Composition:
          "The figure is centrally placed among animals and a short row of signs.",
        Technique:
          "Fine lines were carved into the steatite surface before firing and finishing.",
        "Interpretive caution":
          "The Indus script is undeciphered and the image has no confirmed caption.",
      },
      imageAlt: "Historical halftone reproduction of the seated Pashupati seal with animals and a short sign row.",
      imageNote: "Archival reproduction from E. J. H. Mackay’s 1935 publication, not a modern photograph of the museum object.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-pottery",
      title: "Geometric painted ware",
      image: ARTIFACTS[7].image!,
      period: "Mature Harappan",
      material: "Terracotta with painted decoration",
      description:
        "Painted pottery combines vessel form with geometric and natural motifs.",
      significance:
        "The decoration records shared visual traditions and regional variation.",
      uncertainties:
        "The symbolic meaning of individual patterns is not established.",
      tags: ["pottery", "motif", "art"],
      source: "Wikimedia Commons",
      subSection: "pottery-art",
      artInfo: {
        Motifs:
          "Geometric forms and plant or animal motifs occur across a range of vessels.",
        Technique:
          "Painted surfaces were applied before firing; recipes and methods varied.",
        "Interpretive caution":
          "A motif’s presence does not by itself reveal its meaning.",
      },
      imageAlt: "A painted Harappan pottery vessel in a museum collection.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-bath",
      title: "Great Bath: construction and water",
      image: ARTIFACTS[4].image!,
      period: "Mature Harappan",
      material: "Fired brick, gypsum mortar and bitumen",
      location: "Mohenjo-daro",
      description:
        "The pool and surrounding spaces represent a carefully engineered built environment.",
      significance:
        "Its waterproofing and water control are significant features of the structure.",
      uncertainties:
        "The name “Great Bath” describes the form; its original use is not known.",
      tags: ["architecture", "water", "engineering"],
      source: "Wikimedia Commons",
      subSection: "architecture",
      artInfo: {
        Construction:
          "Brickwork, mortar and bitumen were used in different parts of the structure.",
        Innovation:
          "Steps and drainage allowed controlled access to and emptying of the pool.",
        "Interpretive caution":
          "Function remains unconfirmed without inscriptions or other direct evidence.",
      },
      imageAlt: "Excavated brick pool and steps at Mohenjo-daro’s Great Bath.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-lothal",
      title: "Lothal basin and settlement",
      image: MUSEUM_IMAGES.lothalSite,
      period: "Mature Harappan",
      location: "Gujarat, India",
      description:
        "A large brick-lined basin is one of the most discussed structures at Lothal.",
      significance:
        "The site’s position and artefacts indicate participation in regional exchange networks.",
      uncertainties:
        "The basin’s identification as a dockyard and its exact operation are debated.",
      tags: ["architecture", "lothal", "water"],
      source: "Wikimedia Commons",
      subSection: "architecture",
      artInfo: {
        Construction:
          "A substantial basin and associated channels form part of the excavated settlement.",
        Debate:
          "The “dockyard” interpretation is influential but not universally accepted.",
        "Interpretive caution":
          "The water regime and original function are still under discussion.",
      },
      imageAlt: "Archaeological remains at Lothal, Gujarat.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-jewellery",
      title: "Beads and personal ornament",
      image: MUSEUM_IMAGES.carnelianPlate,
      period: "Mature Harappan",
      material: "Carnelian, shell, faience and other materials",
      description:
        "Beads were made from a wide range of materials and could involve complex drilling and finishing.",
      significance:
        "Ornaments reveal craft specialization and exchange across long distances.",
      uncertainties:
        "The identity and social meaning of individual ornaments are difficult to establish.",
      tags: ["jewellery", "beads", "craft"],
      source: "Wikimedia Commons",
      subSection: "jewellery",
      artInfo: {
        Materials:
          "Carnelian, shell, faience, agate and metal are among the materials used.",
        Technique:
          "Drilling and shaping required specialist tools and considerable skill.",
        "Interpretive caution":
          "Wearers’ identities and social roles are rarely recoverable from an object alone.",
      },
      imageAlt: "A historical line illustration of decorated Harappan carnelian beads with a scale.",
    },
    "art-architecture",
  ),
  item(
    {
      id: "art-city-plan",
      title: "Urban blocks and streets",
      image: MUSEUM_IMAGES.cityPlan,
      period: "Mature Harappan",
      location: "Mohenjo-daro",
      description:
        "Excavations reveal streets and building blocks arranged in planned neighbourhoods.",
      significance:
        "Urban planning is a defining feature of several major Harappan settlements.",
      uncertainties:
        "Plans changed over time and were not identical across every city.",
      tags: ["planning", "streets", "architecture"],
      source: "Wikimedia Commons",
      subSection: "planning",
      artInfo: {
        Layout: "Street alignments and blocks are visible in excavated areas.",
        Water:
          "Wells, drains and bathing spaces appear across parts of the city.",
        "Interpretive caution":
          "A modern plan simplifies a settlement that changed over centuries.",
      },
      imageAlt: "Original schematic street-grid diagram; not to scale and not a surveyed site plan.",
    },
    "art-architecture",
  ),
];

export const TIMELINE_EVENTS = [
  {
    year: "c. 7000 BCE",
    title: "Mehrgarh farming communities",
    type: "early",
    description:
      "Agricultural and pastoral communities developed in the region that later formed part of the wider South Asian cultural landscape. Mehrgarh is not itself a Harappan city.",
  },
  {
    year: "c. 3300 BCE",
    title: "Early Harappan phase",
    type: "harappan",
    description:
      "Regional communities show increasing craft production, settlement growth and cultural interaction.",
  },
  {
    year: "c. 2800 BCE",
    title: "Changing settlement networks",
    type: "harappan",
    description:
      "Some settlements developed larger, more organized forms in the centuries before the Mature Harappan period.",
  },
  {
    year: "c. 2600 BCE",
    title: "Mature Harappan period begins",
    type: "highlight",
    description:
      "Urban centres, shared material practices and long-distance exchange reached a major phase of development.",
  },
  {
    year: "c. 2500 BCE",
    title: "Great Bath at Mohenjo-daro",
    type: "harappan",
    description:
      "The brick tank belongs to the city’s Mature Harappan occupation. Its specific purpose is unknown.",
  },
  {
    year: "c. 2500–1900 BCE",
    title: "Seals and short inscriptions",
    type: "harappan",
    description:
      "Square seals with animal imagery and short sign sequences circulated at many sites. The script remains undeciphered.",
  },
  {
    year: "c. 2500–1900 BCE",
    title: "Bronze figurine",
    type: "harappan",
    description:
      "The small bronze figure popularly called the Dancing Girl is evidence of specialized metalworking; the modern title is not a confirmed identity.",
  },
  {
    year: "c. 2400–1900 BCE",
    title: "Lothal settlement",
    type: "harappan",
    description:
      "Lothal participated in regional exchange. The function of its large basin, often called a dockyard, remains debated.",
  },
  {
    year: "3rd millennium BCE",
    title: "Connections with West Asia",
    type: "harappan",
    description:
      "Texts and material finds indicate contact between the Indus region and communities in Mesopotamia and the Gulf.",
  },
  {
    year: "c. 2000 BCE",
    title: "Bearded man bust",
    type: "harappan",
    description:
      "A steatite bust was made at Mohenjo-daro. “Priest-King” is a later nickname, not a verified title.",
  },
  {
    year: "c. 1900 BCE",
    title: "Urban transformation",
    type: "change",
    description:
      "Major urban centres changed and many populations shifted; this was a complex transformation, not a single proven collapse event.",
  },
  {
    year: "c. 1700 BCE",
    title: "Regional Late Harappan phases",
    type: "change",
    description:
      "Settlement patterns and material traditions continued in varied regional forms after the Mature urban phase.",
  },
  {
    year: "c. 1300 BCE",
    title: "Later regional traditions",
    type: "change",
    description:
      "By this broad date, distinctive Harappan material traditions had changed substantially. Chronology differs across regions.",
  },
  {
    year: "1826 CE",
    title: "Harappa described by Charles Masson",
    type: "modern",
    description:
      "Masson recorded the ruins during travels in the region; local communities already knew the landscape.",
  },
  {
    year: "1856 CE",
    title: "Ancient bricks reused",
    type: "modern",
    description:
      "Bricks from the Harappa area were reportedly reused during railway construction. The full scale of loss is unknown.",
  },
  {
    year: "1919–20 CE",
    title: "Mohenjo-daro excavated",
    type: "modern",
    description:
      "R. D. Banerji’s work helped draw archaeological attention to the site.",
  },
  {
    year: "1921 CE",
    title: "Excavations at Harappa",
    type: "modern",
    description:
      "Daya Ram Sahni began major excavations at Harappa under the Archaeological Survey of India.",
  },
  {
    year: "1924 CE",
    title: "Civilization announced to scholars",
    type: "modern",
    description:
      "John Marshall publicized the significance of discoveries at Harappa and Mohenjo-daro.",
  },
  {
    year: "1947 CE",
    title: "Partition reshapes archaeological geography",
    type: "modern",
    description:
      "Harappa and Mohenjo-daro became part of Pakistan, while other major Harappan sites lie in present-day India.",
  },
  {
    year: "1980 CE",
    title: "Mohenjo-daro listed by UNESCO",
    type: "modern",
    description:
      "The archaeological ruins were inscribed on the UNESCO World Heritage List.",
  },
  {
    year: "Today",
    title: "Research and conservation continue",
    type: "modern",
    description:
      "Archaeological study, scientific analysis and conservation continue to refine understanding of the Indus world.",
  },
];

export const GALLERY_NAMES: Record<string, string> = {
  exterior: "Museum Grounds",
  entrance: "Entrance Hall",
  atrium: "Central Atrium",
  seals: "Gallery I · Seals & Signs",
  "daily-life": "Gallery II · Daily Life",
  "city-plan": "Gallery III · Cities & Water",
  crafts: "Gallery IV · Craft & Exchange",
  archaeology: "Gallery V · Archaeology",
  "art-architecture": "Gallery VI · Art & Architecture",
};
