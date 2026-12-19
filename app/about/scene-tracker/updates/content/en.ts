import { releaseVersionRange } from "../release-notes";
import type { UpdatesCopy } from "./types";

const { oldest, latest } = releaseVersionRange;

export const en: UpdatesCopy = {
  metadata: {
    title: "Release Notes | Scene Tracker",
    description: `See what changed in Scene Tracker from version ${oldest} through ${latest}.`,
  },
  header: { localeSwitchLabel: "Page language", back: "Back to project ↗" },
  hero: {
    title: "What’s new",
    body: "Follow how Scene Tracker has grown, from its first release to the latest improvements.",
  },
  historyHeading: "Version history",
  footerLink: "Explore Scene Tracker ↗",
  releases: {
    "1.1.0": {
      title: "Find the right title and follow the scene",
      summary: "Improved title search, iPhone Duo layouts, visit history, and navigation.",
      changes: [
        "Movies and series with the same title are now easier to tell apart by release year, format, and country of production.",
        "Added the option to search again using a detail such as the release year or a cast member.",
        "Title matches now appear below the search field. On iPhone, the on-screen search button dismisses the keyboard. An alert appears if a search fails.",
        "Adjusted layouts for iPhone Duo. Wider screens can show search and results side by side, or a route map alongside its stops in visit order.",
        "Fixed an issue where visit history from a previous account could remain visible after switching accounts.",
        "Improved saving and back navigation when editing visit records and trip routes.",
        "Simplified travel data credits on Home, My Trip, and trip route screens. Data providers are listed on place detail screens.",
        "The coffee smells good today.",
      ],
    },
    "1.0.4": {
      title: "Thorough and planned Travel",
      summary: "Made it easier to create Travel plans.",
      changes: [
        "Added AI-powered stop order suggestions for travel itineraries.",
        "Fixed various bugs and improved usability.",
        "The developer is still running low on caffeine.",
      ],
    },
    "1.0.3": {
      title: "Find scenes. Keep memories. Travel again.",
      summary: "A smoother way to search titles and keep track of your travels.",
      changes: [
        "Added search autocomplete to help you find saved titles faster.",
        "You can now collect travel stamps as your visit history grows.",
        "Improved how the app searches for title details and filming locations.",
        "Fixed various bugs affecting screen display and navigation.",
        "The developer is running low on caffeine and needs a refill.",
      ],
    },
    "1.0.2": {
      title: "A more polished launch experience",
      summary: "Refined the app on real devices ahead of its first release.",
      changes: [
        "Improved safe-area spacing and bottom-tab layouts on iPhone.",
        "Adjusted scrolling so content remains reachable beneath Liquid Glass tabs.",
        "Applied Scene Tracker branding to the launch screen and app icon.",
      ],
    },
    "1.0.1": {
      title: "Stability improvements for launch",
      summary: "Refined the initial app experience before release.",
      changes: [
        "Adjusted scrolling and safe-area handling across screens.",
        "Improved presentation during launch and screen transitions.",
      ],
    },
    "1.0": {
      title: "Introducing Scene Tracker",
      summary: "The first step from favorite on-screen scenes to real journeys.",
      changes: [
        "Explore film and drama locations alongside nearby tourism information.",
        "Save places and create personal travel courses.",
        "Manage visit history and travel preferences.",
        "Use an account and submit filming-location suggestions.",
      ],
    },
  },
};
