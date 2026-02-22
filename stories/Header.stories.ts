import type { Meta, StoryObj } from '@storybook/react';
import { Header } from '../components/header/header';
import { NavItem, User } from '../types/header';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Header Component

A fully responsive, animated header component with modern design patterns.

## Features

- **Responsive Design**: Works seamlessly across all device sizes
- **Animated Interactions**: Smooth transitions and micro-interactions
- **Accessibility**: Full keyboard navigation and screen reader support
- **TypeScript**: Complete type safety with interfaces
- **Customizable**: Extensive props for customization

## Usage

\`\`\`tsx
import { Header } from '@/components/header/header';
import { User, NavItem } from '@/types/header';

const user: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  notificationCount: 3
};

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'pricing', label: 'Pricing', href: '/pricing' }
];

export default function App() {
  return (
    <Header
      user={user}
      navItems={navItems}
      activeNavItem="home"
      onNavItemClick={(item) => console.log('Navigated to:', item)}
      showSearch={true}
      onSearch={(query) => console.log('Search:', query)}
    />
  );
}
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    user: {
      control: 'object',
      description: 'User object for authenticated state',
      table: {
        type: { summary: 'User | null' },
        defaultValue: { summary: 'null' },
      },
    },
    navItems: {
      control: 'object',
      description: 'Array of navigation items',
      table: {
        type: { summary: 'NavItem[]' },
        defaultValue: { summary: 'Default navigation items' },
      },
    },
    activeNavItem: {
      control: 'text',
      description: 'ID of the currently active navigation item',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'accueil' },
      },
    },
    onNavItemClick: {
      action: 'navItemClicked',
      description: 'Callback when a navigation item is clicked',
      table: {
        type: { summary: '(item: NavItem) => void' },
      },
    },
    onSignUp: {
      action: 'signUpClicked',
      description: 'Callback when sign up button is clicked',
      table: {
        type: { summary: '() => void' },
      },
    },
    onLogin: {
      action: 'loginClicked',
      description: 'Callback when login button is clicked',
      table: {
        type: { summary: '() => void' },
      },
    },
    onProfileClick: {
      action: 'profileClicked',
      description: 'Callback when profile is clicked',
      table: {
        type: { summary: '() => void' },
      },
    },
    onNotificationsClick: {
      action: 'notificationsClicked',
      description: 'Callback when notifications are clicked',
      table: {
        type: { summary: '() => void' },
      },
    },
    onSettingsClick: {
      action: 'settingsClicked',
      description: 'Callback when settings are clicked',
      table: {
        type: { summary: '() => void' },
      },
    },
    onLogout: {
      action: 'logoutClicked',
      description: 'Callback when logout is clicked',
      table: {
        type: { summary: '() => void' },
      },
    },
    showSearch: {
      control: 'boolean',
      description: 'Whether to show the search bar',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onSearch: {
      action: 'searchPerformed',
      description: 'Callback when search is performed',
      table: {
        type: { summary: '(query: string) => void' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'empty string' },
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data
const mockUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar:
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  notificationCount: 3,
  role: 'Premium User',
};

const mockUserNoAvatar: User = {
  id: '2',
  name: 'Jane Smith',
  email: 'jane.smith@example.com',
  notificationCount: 0,
};

const customNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', label: 'Analytics', href: '/analytics' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'team', label: 'Team', href: '/team' },
  { id: 'settings', label: 'Settings', href: '/settings' },
];

const ecommerceNavItems: NavItem[] = [
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'categories', label: 'Categories', href: '/categories' },
  { id: 'deals', label: 'Deals', href: '/deals' },
  { id: 'about', label: 'About', href: '/about' },
];

// Stories
export const Default: Story = {
  args: {
    user: null,
    activeNavItem: 'accueil',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Default header state with no user logged in and default navigation items.',
      },
    },
  },
};

export const LoggedIn: Story = {
  args: {
    user: mockUser,
    activeNavItem: 'tarifs',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Header with authenticated user showing profile dropdown and notifications.',
      },
    },
  },
};

export const LoggedInNoAvatar: Story = {
  args: {
    user: mockUserNoAvatar,
    activeNavItem: 'apropos',
  },
  parameters: {
    docs: {
      description: {
        story: 'Authenticated user without avatar - shows initials fallback.',
      },
    },
  },
};

export const WithCustomNavigation: Story = {
  args: {
    user: mockUser,
    navItems: customNavItems,
    activeNavItem: 'analytics',
  },
  parameters: {
    docs: {
      description: {
        story: 'Header with custom navigation items for a SaaS application.',
      },
    },
  },
};

export const WithSearch: Story = {
  args: {
    user: mockUser,
    showSearch: true,
    activeNavItem: 'accueil',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Header with search functionality enabled for both desktop and mobile.',
      },
    },
  },
};

export const EcommerceHeader: Story = {
  args: {
    user: mockUser,
    navItems: ecommerceNavItems,
    activeNavItem: 'products',
    showSearch: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'E-commerce header with product-focused navigation and search.',
      },
    },
  },
};

export const WithManyNotifications: Story = {
  args: {
    user: {
      ...mockUser,
      notificationCount: 15,
    },
    activeNavItem: 'accueil',
  },
  parameters: {
    docs: {
      description: {
        story: 'User with many notifications showing the "9+" badge indicator.',
      },
    },
  },
};

// Responsive Stories
export const MobileLoggedOut: Story = {
  args: {
    user: null,
    activeNavItem: 'accueil',
  },
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        story: 'Mobile view of logged out header with hamburger menu.',
      },
    },
  },
};

export const MobileLoggedIn: Story = {
  args: {
    user: mockUser,
    activeNavItem: 'apropos',
  },
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        story:
          'Mobile view of logged in header with user menu and notifications.',
      },
    },
  },
};

export const MobileWithSearch: Story = {
  args: {
    user: mockUser,
    showSearch: true,
    activeNavItem: 'entreprise',
  },
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        story: 'Mobile header with search functionality expanded.',
      },
    },
  },
};

export const TabletView: Story = {
  args: {
    user: mockUser,
    activeNavItem: 'entreprise',
  },
  parameters: {
    viewport: { defaultViewport: 'tablet' },
    docs: {
      description: {
        story: 'Tablet view showing responsive navigation behavior.',
      },
    },
  },
};

export const TabletWithSearch: Story = {
  args: {
    user: mockUser,
    showSearch: true,
    activeNavItem: 'tarifs',
  },
  parameters: {
    viewport: { defaultViewport: 'tablet' },
    docs: {
      description: {
        story: 'Tablet view with search functionality.',
      },
    },
  },
};

// Interactive Stories
export const InteractiveHeader: Story = {
  args: {
    user: mockUser,
    showSearch: true,
    activeNavItem: 'accueil',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Interactive header with all callbacks available in the Actions panel.',
      },
    },
  },
};

// Edge Cases
export const NoNavigationItems: Story = {
  args: {
    user: mockUser,
    navItems: [],
    activeNavItem: '',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Header with no custom navigation items - uses default navigation.',
      },
    },
  },
};

export const LongNavigationLabels: Story = {
  args: {
    user: mockUser,
    navItems: [
      {
        id: 'very-long-item-name',
        label: 'Very Long Navigation Item Name',
        href: '/long',
      },
      {
        id: 'another-long-item',
        label: 'Another Extremely Long Navigation Item',
        href: '/another',
      },
      { id: 'short', label: 'Short', href: '/short' },
    ],
    activeNavItem: 'very-long-item-name',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Header with long navigation labels to test responsive behavior.',
      },
    },
  },
};

export const CustomClassName: Story = {
  args: {
    user: mockUser,
    className: 'custom-header-class',
    activeNavItem: 'accueil',
  },
  parameters: {
    docs: {
      description: {
        story: 'Header with custom CSS class applied for additional styling.',
      },
    },
  },
};
