export interface LogoProps {
  brandName: string;
  tagline?: string;
}

export interface NavigationLink {
  name: string;
  href: string;
}

export interface MenuProps {
  links: NavigationLink[];
  onNavigate?: (href: string) => void;
}

export interface LayoutHeaderProps {
  onCartClick: () => void;
  cartCount: number;
}
