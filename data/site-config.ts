export type NavigationItem = {
  readonly label: string;
  readonly href: `/${string}` | "/";
};

export type ContactValue = {
  readonly display: string;
  readonly href: string;
  readonly confirmed: boolean;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "M/s Md. Rakib Hasan",
  shortName: "MRH",
  descriptor: "Contractor • Supplier • Auctioneer",
  url: siteUrl,
  locale: "en_BD",
  country: "Bangladesh",
  summary:
    "A Bangladesh-based contracting, supply and auction enterprise focused on disciplined delivery for institutional, government and commercial clients.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly NavigationItem[],
  contact: {
    // TODO: confirm the mobile number with the client. This is the most credible value in the reference demo.
    phone: {
      display: "+880 1711-270825",
      href: "tel:+8801711270825",
      confirmed: false,
    } satisfies ContactValue,
    // TODO: confirm the landline and whether it should remain public.
    landline: {
      display: "+880 2-9833330",
      href: "tel:+88029833330",
      confirmed: false,
    } satisfies ContactValue,
    // TODO: confirm the email address and preferred public inbox with the client.
    email: {
      display: "msmdrakibhasan1992@gmail.com",
      href: "mailto:msmdrakibhasan1992@gmail.com",
      confirmed: false,
    } satisfies ContactValue,
    // TODO: the reference contains conflicting company details; verify this office address before launch.
    address: {
      display: "House 320, Road 21, DOHS, Mohakhali, Dhaka, Bangladesh",
      href: "https://www.google.com/maps/search/?api=1&query=House+320+Road+21+DOHS+Mohakhali+Dhaka+Bangladesh",
      confirmed: false,
    } satisfies ContactValue,
    // TODO: confirm the official working schedule with the client.
    hours: "Saturday–Thursday, 9:00 AM–6:00 PM",
    // TODO: confirm the service-level expectation before publishing.
    responseTime: "We aim to respond within one business day.",
    // TODO: confirm that the public mobile number is enabled for WhatsApp before launch.
    whatsapp: {
      display: "+880 1711-270825",
      href: "https://wa.me/8801711270825",
      confirmed: false,
    } satisfies ContactValue,
  },
  socials: [] as const,
  contentStatus: "Demo contact details — confirm with client before launch.",
  copyrightStartYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
