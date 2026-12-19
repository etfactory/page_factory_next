import type { AccountDeletionCopy } from "./types";

export const en: AccountDeletionCopy = {
  metadata: {
    title: "Request Account Deletion | Scene Tracker",
    description:
      "A page for Scene Tracker members who cannot access the app to request deletion of their account and linked data.",
  },
  header: {
    projectAriaLabel: "Go to the Scene Tracker project page",
    localeSwitchLabel: "Page language",
    privacy: "Privacy Policy",
  },
  hero: {
    title: "Request account deletion",
    intro:
      "Even if you have deleted the app or cannot sign in, you can request deletion of your Scene Tracker account and linked data on this page.",
  },
  guide: {
    deletedTitle: "Information that is deleted",
    deletedItems: [
      "Email, password hash, authentication sessions and consent history",
      "Visit records stored on the server and optional notes",
      "Original filming-location submissions, evidence URLs and account-linked review history",
    ],
    timingTitle: "When it is processed",
    timing:
      "Account access is blocked as soon as you make the request, and your email and authentication information are immediately deleted or de-identified. Data waiting to be deleted is immediately excluded from normal access and permanently deleted within 30 days.",
    deviceTitle: "Device data you need to delete separately",
    device:
      "Saved places, favorite titles, travel courses, travel preferences and device-only automatic visit records are not stored in your server account. Delete the app data or the app itself on that device.",
  },
  formCard: {
    title: "Confirm your registered details",
    intro:
      "To prevent someone else from deleting your account, we ask for your sign-up email and current password again.",
    supportQuestion: "Forgot your password, or was your request not processed?",
    supportBefore: "Contact ",
    supportAfter: "",
    supportSubject: "[Scene Tracker] Account deletion inquiry",
  },
  footerBack: "Back to the project page",
  form: {
    notConfigured:
      "Web account deletion is being set up. Please use the contact email below.",
    confirmRequired: "Please review what will be deleted and agree.",
    rejected:
      "The account details are incorrect, or the account has already been deleted.",
    failed:
      "We could not process your account deletion request. Please try again later.",
    successTitle: "Your account deletion request is complete",
    successBody:
      "Your email and authentication information have been deleted or de-identified immediately. Visit records and original filming-location submissions on the server are immediately excluded from normal access and permanently deleted within 30 days.",
    emailLabel: "Sign-up email",
    emailPlaceholder: "Email address you signed up with",
    passwordLabel: "Current password",
    passwordPlaceholder: "Current password",
    confirmation:
      "I understand that the account cannot be recovered, and that places, courses and travel settings stored only on my device must be removed by deleting or resetting the app myself.",
    submitting: "Deleting",
    submit: "Request permanent account deletion",
    securityBefore:
      "We never store the password you enter as plain text. Always make sure the address bar shows ",
    securityAfter: " with an HTTPS connection.",
  },
};
