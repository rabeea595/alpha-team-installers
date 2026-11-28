export interface ProjectImageAsset {
  src: string;
  width: number;
  height: number;
}

export const SITE_IMAGES = {
  heroInstallation: {
    src: '/src/assets/images/hero_drywall_installation_1795782910549.jpg',
    width: 1408,
    height: 768,
  },
  repairFinishing: {
    src: '/src/assets/images/drywall_repair_finishing_1795782909855.jpg',
    width: 1152,
    height: 896,
  },
  commercialFraming: {
    src: '/src/assets/images/commercial_metal_stud_framing_1795782910825.jpg',
    width: 1152,
    height: 896,
  },
  levelFiveFinish: {
    src: '/src/assets/images/level_five_smooth_finish_1795782910875.jpg',
    width: 1152,
    height: 896,
  },
  remodelBasement: {
    src: '/src/assets/images/drywall_remodel_basement_1795782911386.jpg',
    width: 1152,
    height: 896,
  },
  restorationCeiling: {
    src: '/src/assets/images/drywall_restoration_ceiling_1795782913041.jpg',
    width: 1152,
    height: 896,
  },
} as const satisfies Record<string, ProjectImageAsset>;
