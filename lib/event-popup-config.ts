export interface EventPopupConfig {
  /** Set to false to disable the popup site-wide */
  enabled: boolean
  /** Accessible title announced by screen readers */
  title: string
  /** Accessible description announced by screen readers */
  description: string
  /** Public path or URL for the 2:1 event banner image */
  imageSrc: string
  imageAlt: string
  /** Redirect URL when clicking the banner */
  ctaHref: string
  /** Open the redirect URL in a new tab */
  openInNewTab: boolean
  /** Allow clicking the banner image itself to trigger the CTA link */
  makeImageClickable: boolean
  /** Delay in milliseconds before opening the popup on initial load / reload */
  delayMs: number
  /** Optional route prefixes where the popup should not appear (e.g. ["/contact"]) */
  excludedPaths?: string[]
}

export const EVENT_POPUP_CONFIG: EventPopupConfig = {
  enabled: false,
  title: "SchoolsOS Presents The Future School Summit '27 by ET Education",
  description: "22nd Jan 2027 at Shangri-La, New Delhi. Limited seats available.",
  imageSrc: "/event/Website-Event-Popup.webp",
  imageAlt:
    "SchoolsOS Presents The Future School Summit '27 by ET Education — 22nd Jan 2027, Shangri-La, New Delhi",
  ctaHref: "https://education.economictimes.indiatimes.com/future-school-summit",
  openInNewTab: true,
  makeImageClickable: true,
  delayMs: 1800,
  excludedPaths: [],
}
