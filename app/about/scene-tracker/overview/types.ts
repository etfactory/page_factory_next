/** Translated copy of the Scene Tracker project page. Lines arrays render with a line break between items. */
export type OverviewCopy = {
  metadata: { title: string; description: string };
  header: {
    homeAriaLabel: string;
    navAriaLabel: string;
    localeSwitchLabel: string;
    download: string;
  };
  hero: { titleLead: string; titleEmphasis: string; explore: string };
  statement: {
    titleLead: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    body: string[];
  };
  /** Six feature cards, in the order of the feature icons. */
  features: { title: string[]; items: { title: string; description: string }[] };
  /** Five step descriptions for SCENE, EVIDENCE, PLAN, VISIT and RECORD. */
  flow: { title: string[]; steps: string[] };
  system: {
    title: string[];
    body: string;
    checks: string[];
    /** Four diagram nodes for DISCOVER, RESEARCH, CONNECT and REVIEW. */
    nodes: { title: string; detail: string }[];
  };
  status: {
    title: string[];
    body: string;
    implemented: { summary: string; detail: string };
    planned: { summary: string; detail: string };
    stack: {
      travelData: string;
      research: string;
      trust: string;
      operations: string;
      delivery: string;
    };
  };
  cta: {
    titleLead: string;
    titleHighlight: string;
    appStoreAlt: string;
    backHome: string;
    privacy: string;
    updates: string;
  };
};
