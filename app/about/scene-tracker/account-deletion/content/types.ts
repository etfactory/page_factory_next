/** Translated messages of the account deletion form (client component). */
export type AccountDeletionFormCopy = {
  notConfigured: string;
  confirmRequired: string;
  rejected: string;
  failed: string;
  successTitle: string;
  successBody: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  confirmation: string;
  submitting: string;
  submit: string;
  /** Text around the highlighted site domain in the security note. */
  securityBefore: string;
  securityAfter: string;
};

/** Translated copy of the account deletion page. */
export type AccountDeletionCopy = {
  metadata: { title: string; description: string };
  header: {
    projectAriaLabel: string;
    localeSwitchLabel: string;
    privacy: string;
  };
  hero: { title: string; intro: string };
  guide: {
    deletedTitle: string;
    deletedItems: string[];
    timingTitle: string;
    timing: string;
    deviceTitle: string;
    device: string;
  };
  formCard: {
    title: string;
    intro: string;
    supportQuestion: string;
    /** Text around the support email address in the contact link. */
    supportBefore: string;
    supportAfter: string;
    supportSubject: string;
  };
  footerBack: string;
  form: AccountDeletionFormCopy;
};
