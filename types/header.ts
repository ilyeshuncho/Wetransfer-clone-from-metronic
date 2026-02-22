export interface NavItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  notificationCount?: number;
  role?: string;
}

export interface HeaderProps {
  user?: User | null;
  navItems?: NavItem[];
  activeNavItem?: string;
  onNavItemClick?: (item: NavItem) => void;
  onSignUp?: () => void;
  onLogin?: () => void;
  onProfileClick?: () => void;
  onNotificationsClick?: () => void;
  onSettingsClick?: () => void;
  onLogout?: () => void;
  className?: string;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
}

export interface NavMenuProps {
  items: NavItem[];
  activeItem?: string;
  onItemClick?: (item: NavItem) => void;
  className?: string;
  mobile?: boolean;
}

export interface LogoProps {
  className?: string;
  onClick?: () => void;
  animated?: boolean;
}

export interface UserMenuLoggedInProps {
  user: User;
  onProfileClick?: () => void;
  onNotificationsClick?: () => void;
  onSettingsClick?: () => void;
  onLogout?: () => void;
  className?: string;
}

export interface UserMenuLoggedOutProps {
  onSignUp?: () => void;
  onLogin?: () => void;
  className?: string;
}

export interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}
