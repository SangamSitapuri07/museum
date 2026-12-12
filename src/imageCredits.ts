export interface GalleryImageCredit {
  creator: string;
  title: string;
  sourceUrl?: string;
  originalFileUrl?: string;
  license: string;
  licenseUrl?: string;
  kind: "photograph" | "illustration" | "archival reproduction";
  modificationNote?: string;
}

export const MUSEUM_IMAGES = {
  hero: "/images/gallery/mohenjo-site.webp",
  pashupatiSeal: "/images/gallery/pashupati-seal.webp",
  unicornSeal: "/images/gallery/unicorn-seal.webp",
  elephantSeal: "/images/gallery/elephant-seal.webp",
  harappanSeals: "/images/gallery/harappan-seals.webp",
  toyCart: "/images/gallery/toy-cart.webp",
  dancingGirl: "/images/gallery/dancing-girl.webp",
  femaleFigurine: "/images/gallery/female-figurine.webp",
  potteryJar: "/images/gallery/pottery-jar.webp",
  brickDiagram: "/images/gallery/brick-proportion.svg",
  weights: "/images/gallery/weights.webp",
  etchedCarnelian: "/images/gallery/etched-carnelian.webp",
  carnelianPlate: "/images/gallery/carnelian-plate.webp",
  priestKing: "/images/gallery/priest-king.webp",
  redJasperTorso: "/images/gallery/red-jasper-torso.webp",
  greatBath: "/images/gallery/great-bath.webp",
  mohenjoRuins: "/images/gallery/mohenjo-site.webp",
  lothalSite: "/images/gallery/lothal-site.webp",
  lothalDrainage: "/images/gallery/lothal-drainage.webp",
  dholavira: "/images/gallery/dholavira.webp",
  harappaWell: "/images/gallery/harappa-well.webp",
  rakhigarhi: "/images/gallery/rakhigarhi.webp",
  cityPlan: "/images/gallery/city-plan.svg",
} as const;

const webOptimized =
  "Resized and re-encoded to WebP for local display; no compositional edits.";
const cc0Url = "https://creativecommons.org/publicdomain/zero/1.0/";
const ccBySa = (version: string) =>
  `https://creativecommons.org/licenses/by-sa/${version}/`;

export const GALLERY_IMAGE_CREDITS: Record<string, GalleryImageCredit> = {
  [MUSEUM_IMAGES.pashupatiSeal]: {
    creator: "Ernest John Henry Mackay",
    title: "Pashupati seal impression",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Pashupati_seal_impression.jpg",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    kind: "archival reproduction",
    modificationNote:
      "Historical halftone reproduction published in E. J. H. Mackay’s Indus civilization (1935); re-encoded to WebP for local display.",
  },
  [MUSEUM_IMAGES.unicornSeal]: {
    creator: "Biswarup Ganguly",
    title:
      "Seal - Unicorn - Harappan Civilization - Human Evolution Gallery - Indian Museum - Kolkata (2014)",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Seal_-_Unicorn_-_Harappan_Civilization_-_Human_Evolution_Gallery_-_Indian_Museum_-_Kolkata_2014-04-04_4485.jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.elephantSeal]: {
    creator: "Zunkir",
    title: "Elephant harappan seal - BM.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Elephant_harappan_seal_-_BM.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa("4.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.harappanSeals]: {
    creator: "Gary Todd",
    title: "Harappan seals (Indus Valley).jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Harappan_seals_(Indus_Valley).jpg",
    license: "CC0",
    licenseUrl: cc0Url,
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.toyCart]: {
    creator:
      "Uncredited photographer (Commons author field: “Photo of a wheeled cart in Indian National Museum”)",
    title: "Hand-propelled wheel cart from Indus Valley Civilization.GIF",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Hand-propelled_wheel_cart_from_Indus_Valley_Civilization.GIF",
    license: "CC BY-SA 3.0",
    licenseUrl: ccBySa("3.0"),
    kind: "photograph",
    modificationNote:
      "Converted from the Commons preview to WebP; no compositional edits.",
  },
  [MUSEUM_IMAGES.dancingGirl]: {
    creator: "Gary Todd",
    title: "Dancing girl of Mohenjo-daro.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Dancing_girl_of_Mohenjo-daro.jpg",
    license: "CC0",
    licenseUrl: cc0Url,
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.femaleFigurine]: {
    creator: "Ismoon",
    title: "Female figurine 4. Mature Harappan period. Indus civilization.JPG",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Female_figurine_4._Mature_Harappan_period._Indus_civilization.JPG",
    license: "CC0",
    licenseUrl: cc0Url,
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.potteryJar]: {
    creator: "Daderot",
    title:
      "Jar, Indus Valley Tradition, Harappan Phase, Quetta, Southern Baluchistan, Pakistan, c. 2500–1900 BC — Royal Ontario Museum — DSC09717.JPG",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jar,_Indus_Valley_Tradition,_Harappan_Phase,_Quetta,_Southern_Baluchistan,_Pakistan,_c._2500-1900_BC_-_Royal_Ontario_Museum_-_DSC09717.JPG",
    license: "CC0",
    licenseUrl: cc0Url,
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.brickDiagram]: {
    creator: "Museum project",
    title: "Brick proportion study (schematic, not an excavated object)",
    license: "Original project illustration",
    kind: "illustration",
    modificationNote:
      "A diagram of the commonly reported 1:2:4 brick proportion; not a measured specimen.",
  },
  [MUSEUM_IMAGES.weights]: {
    creator: "Zunkir",
    title: "Poids cubiques harappéens - BM.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Poids_cubiques_harapp%C3%A9ens_-_BM.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa("4.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.etchedCarnelian]: {
    creator: "Ernest John Henry Mackay",
    title:
      "Etched carnelian bead, Mohenjo-daro, Indus Valley Civilization.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Etched_carnelian_bead,_Mohenjo-daro,_Indus_Valley_Civilization.jpg",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.carnelianPlate]: {
    creator: "Ernest J. Mackay",
    title:
      "Decorated Carnelian Beads, Harappa Culture, Chanhudaro (1943 plate).jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Decorated_Carnelian_Beads,_Harappa_Culture,_Chanhudaro,_Ernest_J._Mackay,_American_Oriental_Society,_1943.jpg",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    kind: "photograph",
    modificationNote:
      "Historical plate re-encoded to WebP; source drawing and layout are unchanged.",
  },
  [MUSEUM_IMAGES.priestKing]: {
    creator: "Mamoon Mengal",
    title: "Mohenjo-daro Priesterkönig.jpeg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mohenjo-daro_Priesterk%C3%B6nig.jpeg",
    originalFileUrl:
      "https://upload.wikimedia.org/wikipedia/commons/d/df/Mohenjo-daro_Priesterk%C3%B6nig.jpeg",
    license: "CC BY-SA 1.0",
    licenseUrl: ccBySa("1.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.redJasperTorso]: {
    creator: "Gary Todd",
    title: "Harappa red jasper male torso.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Harappa_red_jasper_male_torso.jpg",
    license: "CC0",
    licenseUrl: cc0Url,
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.greatBath]: {
    creator: "Saqib Qayyum",
    title: "Great bath view Mohenjodaro.JPG",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Great_bath_view_Mohenjodaro.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: ccBySa("3.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.hero]: {
    creator: "Nikesh Chawla",
    title: "Excavated ruins of Mohenjo-daro.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Excavated_ruins_of_Mohenjo-daro.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa("4.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.lothalSite]: {
    creator: "Raveesh Vyas",
    title: "Lothal.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lothal.jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: ccBySa("2.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.lothalDrainage]: {
    creator: "Abhilashdvbk",
    title: "The drainage system at Lothal 2.JPG",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_drainage_system_at_Lothal_2.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: ccBySa("3.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.dholavira]: {
    creator: "Bhuppigraphy",
    title: "Dholavira archaeological site.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Dholavira_archaeological_site.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa("4.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.harappaWell]: {
    creator: "Obed Suhail",
    title: "WellAndBathingPlatforms-Harappa.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:WellAndBathingPlatforms-Harappa.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: ccBySa("3.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.rakhigarhi]: {
    creator: "Durgeshkushvaha",
    title: "Rakhigarhi Harappan civilization.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Rakhigarhi_Harappan_civilization.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: ccBySa("4.0"),
    kind: "photograph",
    modificationNote: webOptimized,
  },
  [MUSEUM_IMAGES.cityPlan]: {
    creator: "Museum project",
    title: "Street-grid study (schematic, not to scale)",
    license: "Original project illustration",
    kind: "illustration",
    modificationNote:
      "An explanatory diagram only; it is not a surveyed plan or a reconstruction of a specific site.",
  },
};

export function getImageCredit(image?: string): GalleryImageCredit | undefined {
  return image ? GALLERY_IMAGE_CREDITS[image] : undefined;
}
