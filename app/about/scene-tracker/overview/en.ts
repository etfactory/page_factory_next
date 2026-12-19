import type { OverviewCopy } from "./types";

export const en: OverviewCopy = {
  metadata: {
    title: "Scene Tracker | pageFactory",
    description:
      "An introduction to Scene Tracker, a project that turns the filming locations of your favorite titles into real trips.",
  },
  header: {
    homeAriaLabel: "Go to pageFactory home",
    navAriaLabel: "Scene Tracker page sections",
    localeSwitchLabel: "Page language",
    download: "Get the app",
  },
  hero: {
    titleLead: "Follow the scene,",
    titleEmphasis: "and the trip begins.",
    explore: "Explore the project",
  },
  statement: {
    titleLead: "Filming locations are scattered,",
    titleBefore: "and travel needs ",
    titleHighlight: "context",
    titleAfter: ".",
    body: [
      "Filming-location information scattered across title introductions, blogs and social media often lacks exact locations and nearby travel information.",
      "Scene Tracker checks the evidence for each place and combines data to answer “Can I actually visit it today?”",
    ],
  },
  features: {
    title: ["From the moment you discover a scene", "to the moment you set out."],
    items: [
      {
        title: "Exploration that starts from a title",
        description:
          "Search for drama, film and variety show titles, and find saved titles with autocomplete. You can review filming-location candidates linked to public evidence.",
      },
      {
        title: "The context your trip needs",
        description:
          "Based on the filming location's coordinates, see the weather and the tourist attractions, cultural facilities and restaurants within a 3km radius at a glance.",
      },
      {
        title: "Preparation that fits you",
        description:
          "Save your companions, means of transportation, walking accessibility needs and interests, and the place details show the visit information you need.",
      },
      {
        title: "Travel courses you build yourself",
        description:
          "Choose saved places and set the order yourself, or review the order suggested by Gemini AI before applying it. The suggestion keeps your first stop and is based on straight-line distance for reference only; it does not guarantee an actual travel route or the shortest route. Directions open in an external map app.",
      },
      {
        title: "Visit records that build up your travels",
        description:
          "Check your visit records, course progress and stamps based on the number of places visited. Manual records sync to the server when you are signed in, and automatic visit records you consent to are determined only while the app is in use and kept on the device.",
      },
      {
        title: "Filming locations filled in together",
        description:
          "When members submit filming locations and evidence, the operator supplements, approves or merges them and publishes them as reviewed places.",
      },
    ],
  },
  flow: {
    title: ["Not an app that collects information,", "but a flow that connects trust."],
    steps: [
      "Search for a title you love.",
      "Check filming-location candidates linked to sources.",
      "Save places and set the visit order yourself.",
      "Get there with the map and step-by-step directions.",
      "Record your visit and check your course progress.",
    ],
  },
  system: {
    title: ["AI searches,", "evidence and boundaries verify."],
    body: "For titles that are not yet registered, Scene Tracker researches filming-location candidates based on public evidence. Results are stored separately from confirmed facts, and it does not guess coordinates or force a match to place information provided by external sources. The current location used for on-site checks is processed only on the device.",
    checks: [
      "Reuses stored results for the same title to prevent duplicate calls",
      "Stores the source URL, publisher, evidence sentence and research time",
      "Blocks sending current coordinates, accuracy and automatic visit decisions to the server",
      "Minimal operating metrics without email, location or free-text search terms",
    ],
    nodes: [
      { title: "Title search", detail: "DB lookup first" },
      { title: "Evidence-based research", detail: "Gemini Grounding" },
      { title: "Nearby travel info", detail: "Live lookup within 3km" },
      { title: "Admin review and publishing", detail: "AI candidates · Member submissions" },
    ],
  },
  status: {
    title: ["From search to visit records,", "a travel app that keeps improving after launch."],
    body: "The app is available in five languages: Korean, English, Japanese, Simplified Chinese and Traditional Chinese. Place, weather and filming-location details follow the chosen language through the Korea Tourism Organization's multilingual API and machine translation. Scene Tracker also provides linked travel information, title search autocomplete and stamps based on visit records. Version 1.0.4 added AI visit-order suggestions. Version 1.1.0 improved search for titles with the same name and the screen layout on iPhone Duo, and refined visit records and screen navigation. Data providers are listed on the place details screen. Personalized ranking recommendations and real travel-route optimization are being considered for the future, and the version you can install is available on the App Store.",
    implemented: {
      summary: "5 languages: Korean, English, Japanese, Simplified and Traditional Chinese",
      detail: "Multilingual place, weather and filming-location details · Search autocomplete · Courses · Map links · Visit records · Stamps",
    },
    planned: {
      summary: "Features under consideration",
      detail: "Personalized ranking recommendations · Real travel-route optimization",
    },
    stack: {
      travelData: "Travel information · Filming-location information · Korea Meteorological Administration weather",
      research: "Gemini Grounding · Evidence storage · Admin review",
      trust: "Email verification · Admin TOTP MFA · Rate limiting",
      operations: "AWS Lightsail Seoul · PostgreSQL · Minimal-collection metrics",
      delivery: "EAS Build · TestFlight on-device testing · Store signing",
    },
  },
  cta: {
    titleLead: "The scenes you loved,",
    titleHighlight: "now your journey.",
    appStoreAlt: "Download Scene Tracker on the App Store",
    backHome: "Back to pageFactory",
    privacy: "Privacy Policy",
    updates: "Release notes",
  },
};
