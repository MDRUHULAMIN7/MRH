export type NavigationItem = {
  readonly label: string;
  readonly href: `/${string}` | "/";
};

export type ContactValue = {
  readonly display: string;
  readonly href: string;
  readonly confirmed: boolean;
};

export type SocialLink = {
  readonly label: string;
  readonly href: string;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "M/S Md. Rakib Hasan",
  brandName: "M/S Md. Rakib Hasan",
  shortName: "MRH",
  descriptor: "Construction · Supply · Auctions",
  logo: {
    src: "/media/logo-mrh.jpeg",
    width: 1024,
    height: 568,
    alt: "MRH official logo",
  },
  url: siteUrl,
  locale: "en_BD",
  country: "Bangladesh",
  summary:
    "A first-class contracting firm providing construction, procurement, supply, auction, and industrial asset removal services across Bangladesh.",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Certificates", href: "/certificates" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly NavigationItem[],
  footerNavigation: [
    { label: "Notices & Tenders", href: "/notices" },
    { label: "Request a Quotation", href: "/quotation" },
    { label: "Products", href: "/products" },
    { label: "CSR & Achievements", href: "/csr-achievements" },
  ] satisfies readonly NavigationItem[],
  contact: {
    // TODO: confirm phone and email contact details with the client before production launch.
    phone: {
      display: "+880 1711-270825",
      href: "tel:+8801711270825",
      confirmed: false,
    } satisfies ContactValue,
    landline: {
      display: "+880 2-9833330",
      href: "tel:+88029833330",
      confirmed: false,
    } satisfies ContactValue,
    email: {
      display: "msmdrakibhasan1992@gmail.com",
      href: "mailto:msmdrakibhasan1992@gmail.com",
      confirmed: false,
    } satisfies ContactValue,
    address: {
      display:
        "House No. 320, Level 7, Road No. 21, Mohakhali DOHS, Dhaka, Bangladesh",
      href: "https://www.google.com/maps/search/?api=1&query=House+320+Road+21+Mohakhali+DOHS+Dhaka+Bangladesh",
      confirmed: true,
    } satisfies ContactValue,
    mapEmbedUrl:
      "https://www.google.com/maps?q=House%20320%2C%20Road%2021%2C%20Mohakhali%20DOHS%2C%20Dhaka%2C%20Bangladesh&output=embed",
    hours: "Saturday–Thursday, 9:00 AM–6:00 PM",
    responseTime: "We aim to respond within one business day.",
    whatsapp: {
      display: "+880 1711-270825",
      href: "https://wa.me/8801711270825",
      confirmed: false,
    } satisfies ContactValue,
  },
  // Replace these platform URLs with client-verified MRH profile URLs.
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/p/MS-Md-Rakib-Hasan-61591953166378/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X", href: "https://x.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ] as readonly SocialLink[],
  companyProfile: {
    label: "View Company Profile",
    href: "https://drive.google.com/drive/folders/1FS1JOCGllKL-gA_eSoMnNI0gQ4HvrTR9?usp=sharing",
  },
  contentStatus: "Contact details require client confirmation before launch.",
  copyrightStartYear: 2015,
} as const;

export type SiteConfig = typeof siteConfig;
