export interface DropdownItem {
  name: string;
  href?: string;
  children?: DropdownItem[];
  description?: string;
  badge?: string;
}

export interface NavItem {
  name: string;
  href?: string;
  dropdown?: DropdownItem[];
  description?: string;
  badge?: string;
}

export interface NavbarProps {
  brandName?: string;
  tagline?: string;
  logoNode?: React.ReactNode;
  items?: NavItem[];
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  className?: string;
}

export const DEFAULT_NAV_ITEMS: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/about",
    dropdown: [
      { name: "Overview", href: "/about#overview" },
      { name: "History", href: "/about#history" },
      { name: "Mission", href: "/about#mission" },
    ],
  },
  {
    name: "Products",
    href: "/product",
    dropdown: [
      {
        name: "Poles",
        children: [
          { name: "PSC Poles", href: "/product/category/pscc-poles" },
          { name: "Rail Poles", href: "/product/category/rail-poles" },
        ],
      },
      {
        name: "Wires",
        children: [
          { name: "Conductor", href: "/product/conductor" },
          { name: "Cable", href: "/product/ab-cable" },
          { name: "DPC Wire", href: "/product/dpc-wire" },
          { name: "DPC Strip", href: "/product/dpc-strip" },
          { name: "Enamelled Wire", href: "/product/category/super-enamelled-wire" },
          { name: "Enamelled Strip", href: "/product/enamelled-flat-wire" },
        ],
      },
    ],
  },
  {
    name: "Operations",
    dropdown: [
      { name: "Manufacturing", href: "/operations/manufacture" },
      {
        name: "Quality",
        href: "/operations/quality",
        children: [
          { name: "Quality Overview", href: "/operations/quality#overview" },
          { name: "Pole Testing", href: "/operations/quality#pole-testing" },
          { name: "Rail Testing", href: "/operations/quality#rail-testing" },
          { name: "Wire Testing", href: "/operations/quality#wire-testing" },
        ],
      },
    ],
  },
  { name: "Logistics", href: "/logistics" },
  {
    name: "Client",
    dropdown: [
      { name: "Client List", href: "/client/client-list" },
      { name: "Testimonials", href: "/client/testimonials" },
    ],
  },
  { name: "Contact", href: "/contact" },
];
