export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

export interface NavConfig {
  topLinks: NavLink[];
  groups: NavGroup[];
  languages: string[];
  footerLinks: NavLink[];
}
