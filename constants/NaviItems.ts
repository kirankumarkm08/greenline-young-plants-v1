import type { ReactNode } from "react";

// Interfaces
export interface NaviItemType {
  name: string;
  dropdownMenu?: DropdownMenuItem[];
  href?: string; // Added href to NaviItem for consistency
}

export interface DropdownMenuItem {
  label: string;
  href: string;
  icon?: React.ComponentType<any> | string; // Icon can be a React component or a string (for placeholder)
}

// Placeholder icon component

// Data
export const NaviItems: NaviItemType[] = [
  {
    name: "Our Products",
    dropdownMenu: [
      {
        label: "carnation",
        href: "/carnation",
      },
      {
        label: "spray carnation",
        href: "/spray-carnations",
      },
      {
        label: "gypsophila",
        href: "/gypsophila",
      },
      {
        label: "orchids",
        href: "/orchids",
      },
      {
        label: "Punky Ball",
        href: "/punky-ball",
      },
    ],
  },
  {
    name: "Contact Us",
    href: "/contact",
  },
];
