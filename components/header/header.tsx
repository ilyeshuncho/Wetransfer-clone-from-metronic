'use client';

import { FC, useEffect, useState } from 'react';
import { HeaderProps, NavItem } from '@/types/header';
import { Logo } from './logo';
import { NavMenu } from './nav-menu';
import { SearchBar } from './search-bar';
import { UserMenuLoggedIn } from './user-menu-logged-in';
import { UserMenuLoggedOut } from './user-menu-logged-out';
import '@/css/styles.css';

export const Header: FC<HeaderProps> = ({
  user = null,
  navItems,
  activeNavItem = 'accueil',
  onNavItemClick,
  onSignUp,
  onLogin,
  onProfileClick,
  onNotificationsClick,
  onSettingsClick,
  onLogout,
  className = '',
  showSearch = false,
  onSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    console.log('Logo clicked');
    onNavItemClick?.({ id: 'accueil', label: 'Accueil' });
  };

  const handleNavItemClick = (item: NavItem) => {
    onNavItemClick?.(item);
    console.log('Navigation item clicked:', item);
  };

  return (
    <header
      className={`w-full sticky top-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-200/50'
          : 'bg-white/80 backdrop-blur-sm'
      } ${className}`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full flex justify-between items-center py-3">
          {/* Logo - Always visible */}
          <div className="flex-shrink-0">
            <Logo onClick={handleLogoClick} animated />
          </div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
            <NavMenu
              items={navItems}
              activeItem={activeNavItem}
              onItemClick={handleNavItemClick}
            />
          </div>

          {/* Right Section: Search + User Menu */}
          <div className="flex items-center gap-3">
            {/* Desktop Search */}
            {showSearch && (
              <div className="hidden lg:block">
                <SearchBar onSearch={onSearch} />
              </div>
            )}

            {/* Mobile Search Toggle */}
            {showSearch && (
              <button
                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                className="lg:hidden p-2 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:bg-gray-50/50 transition-all duration-300"
                aria-label="Toggle search"
              >
                <svg
                  className="h-5 w-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            )}

            {/* User Actions */}
            {user ? (
              <UserMenuLoggedIn
                user={user}
                onProfileClick={onProfileClick}
                onNotificationsClick={onNotificationsClick}
                onSettingsClick={onSettingsClick}
                onLogout={onLogout}
              />
            ) : (
              <UserMenuLoggedOut onSignUp={onSignUp} onLogin={onLogin} />
            )}

            {/* Mobile Navigation Toggle */}
            <div className="lg:hidden">
              <NavMenu
                items={navItems}
                activeItem={activeNavItem}
                onItemClick={handleNavItemClick}
                mobile
              />
            </div>
          </div>
        </div>

        {/* Mobile Search Bar - Slide down animation */}
        {showSearch && isMobileSearchOpen && (
          <div
            className="lg:hidden pb-3 transition-all duration-300 ease-in-out"
            style={{
              animation: 'slideDown 0.3s ease-out',
            }}
          >
            <SearchBar onSearch={onSearch} className="w-full" />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
            max-height: 0;
          }
          to {
            opacity: 1;
            transform: translateY(0);
            max-height: 60px;
          }
        }
      `}</style>
    </header>
  );
};
