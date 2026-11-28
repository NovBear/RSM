export interface ImportMetaEnv {
  /** Formspree form id, e.g. "xyzabcd". Set as VITE_FORMSPREE_ID. */
  readonly VITE_FORMSPREE_ID?: string;
  /** Any endpoint accepting multipart/form-data (alternative to Formspree). */
  readonly VITE_FORM_ENDPOINT?: string;
  /** Optional absolute production URL, e.g. https://rsmroofingbristol.com */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
