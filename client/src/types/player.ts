/**
 * Domain types for the athlete archive.
 * Single source of truth: every page reads `Player[]` from `data/players.ts`.
 */

export type Bilingual = {
  zh: string;
  en: string;
};

export type GripHand = "left" | "right";
export type GripType = "shakehand" | "penhold";

export type Medal = "gold" | "silver" | "bronze";

export type HonorCategory =
  | "olympic"
  | "worlds"
  | "worldcup"
  | "wtt"
  | "asiangames"
  | "other";

/** 项目 / event discipline, e.g. 男单, 男双, 混双, 男团. */
export type Discipline =
  | "men-singles"
  | "womens-singles"
  | "men-doubles"
  | "womens-doubles"
  | "mixed-doubles"
  | "men-team"
  | "womens-team";

export interface Honor {
  year: number;
  /** 1–12, or null when the exact month is not published. */
  month: number | null;
  eventZh: string;
  eventEn: string;
  category: HonorCategory;
  discipline: Discipline;
  disciplineZh: string;
  disciplineEn: string;
  medal: Medal;
  /** Doubles partner; `slug` links to that athlete's page when archived. */
  partner: { nameZh: string; nameEn?: string; slug?: string } | null;
  /** Milestones are rendered at 1.5× and allowed to break the grid. */
  isMilestone: boolean;
  /** One-line annotation revealed on hover / focus. */
  noteZh: string;
  noteEn: string;
  /** Marks entries whose month or detail still needs an official cross-check. */
  pendingVerification?: boolean;
}

export interface PlayerStats {
  /** Peak spin rate of the signature stroke, revolutions per minute. */
  spinRpm: number;
  /** Peak forehand ball speed, km/h. */
  forehandKmh: number;
  /** Career senior win rate, percent. */
  winRatePct: number;
  /** Career singles titles counted in the archive. */
  titleCount: number;
}

export interface Quote {
  zh: string;
  en: string;
  sourceZh: string;
  sourceEn: string;
}

export interface TimelineEntry {
  year: number;
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
}

export type RelationKind = "rival" | "partner" | "lineage";

export interface Relation {
  kind: RelationKind;
  slug: string;
  labelZh: string;
  labelEn: string;
}

export interface Player {
  id: string;
  slug: string;
  /** Archive number, rendered as `No.01`. */
  index: number;
  nameZh: string;
  nameEn: string;
  /** Romanised pinyin used by the portrait placeholder. */
  initials: string;
  countryZh: string;
  countryEn: string;
  countryCode: string;
  birthDate: string;
  birthplaceZh: string;
  birthplaceEn: string;
  gripHand: GripHand;
  gripType: GripType;
  gripZh: string;
  gripEn: string;
  styleZh: string[];
  styleEn: string[];
  heightCm: number;
  careerStart: number;
  worldRankPeak: number;
  isFeatured: boolean;
  eraZh: string;
  eraEn: string;
  tagline: Bilingual;
  introShort: Bilingual;
  introLong: Bilingual[];
  honors: Honor[];
  stats: PlayerStats;
  quotes: Quote[];
  timeline: TimelineEntry[];
  relations: Relation[];
  relatedSlugs: string[];
  /** Honesty markers: which numbers are measured, which are estimated. */
  dataNotes?: string[];
  /** True when the archive page is a full editorial build-out. */
  fullFeature?: boolean;
}

export interface EraNode {
  year: number;
  titleZh: string;
  titleEn: string;
  bodyZh: string;
  bodyEn: string;
  /** Highlighted node — the present-day protagonist. */
  spotlight?: boolean;
  slug?: string;
}

export interface DataWallFigure {
  value: number;
  suffix: string;
  labelZh: string;
  labelEn: string;
  captionZh: string;
  captionEn: string;
}
