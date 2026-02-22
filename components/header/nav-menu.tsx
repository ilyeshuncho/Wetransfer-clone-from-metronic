'use client';

import { FC, useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NavItem, NavMenuProps } from '@/types/header';

export const NavMenu: FC<NavMenuProps> = ({
                                            items = [],
                                            activeItem,
                                            onItemClick,
                                            className = '',
                                            mobile = false,
                                          }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeIndicatorPosition, setActiveIndicatorPosition] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const defaultItems: NavItem[] = [
    { id: 'accueil', label: 'Accueil', href: '/' },
    { id: 'tarifs', label: 'Tarifs', href: '/pricing' },
    { id: 'apropos', label: 'À propos', href: '/about' },
    { id: 'entreprise', label: 'Entreprise', href: '/business' },
  ];

  const navItems = items.length > 0 ? items : defaultItems;

  useEffect(() => {
    if (activeItem && navRef.current) {
      const activeIndex = navItems.findIndex((item) => item.id === activeItem);
      const itemWidth = 100 / navItems.length;
      const position = activeIndex * itemWidth + (itemWidth / 2) - 14;
      setActiveIndicatorPosition(position);
    }
  }, [activeItem, navItems]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleItemClick = (item: NavItem) => {
    onItemClick?.(item);
    setIsMobileMenuOpen(false);
  };

  // Desktop Navigation
  const DesktopNav = () => (
    <nav
      ref={navRef}
      className={`hidden lg:flex p-2 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/50 items-center gap-1 overflow-hidden relative ${className}`}
      aria-label="Main navigation"
    >
      {navItems.map((item, index) => (
        <button
          key={item.id}
          onClick={() => handleItemClick(item)}
          className={`relative px-6 py-3 text-lg font-normal leading-7 transition-all duration-300 ease-in-out rounded-xl z-10 ${
            activeItem === item.id
              ? 'text-blue-600 font-medium'
              : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50/50'
          }`}
          aria-current={activeItem === item.id ? 'page' : undefined}
          style={{ transitionDelay: `${index * 50}ms` }}
        >
          <span className="relative z-10">{item.label}</span>
          {activeItem === item.id && (
            <span className="absolute inset-0 bg-blue-50 rounded-xl" />
          )}
        </button>
      ))}
    </nav>
  );

  // Mobile Navigation
  const MobileNav = () => (
    <div className="lg:hidden" ref={menuRef}>
      {/* Mobile menu button with animation */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className={`p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:bg-gray-50/50 transition-all duration-300 ${
          isMobileMenuOpen ? 'rotate-90' : ''
        }`}
        aria-label="Toggle menu"
        aria-expanded={isMobileMenuOpen}
      >
        <div className="relative w-6 h-6">
          <Menu
            className={`absolute inset-0 h-6 w-6 text-gray-600 transition-all duration-300 ${
              isMobileMenuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
            }`}
          />
          <X
            className={`absolute inset-0 h-6 w-6 text-gray-600 transition-all duration-300 ${
              isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
            }`}
          />
        </div>
      </button>

      {/* Mobile menu dropdown with slide animation */}
      <div
        className={`fixed inset-x-4 top-20 bg-white/95 backdrop-blur-lg border border-gray-200/50 rounded-2xl shadow-2xl z-50 transition-all duration-500 ease-in-out ${
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        }`}
        style={{ transformOrigin: 'top right' }}
      >
        <nav
          className="p-2 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`px-4 py-4 text-left rounded-xl transition-all duration-300 ease-in-out relative overflow-hidden ${
                activeItem === item.id
                  ? 'text-blue-600 font-medium bg-blue-50'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50/50'
              }`}
              aria-current={activeItem === item.id ? 'page' : undefined}
              style={{
                transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)',
                opacity: isMobileMenuOpen ? 1 : 0
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-['Space_Grotesk']">
                  {item.label}
                </span>
                {activeItem === item.id && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                )}
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Backdrop overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );

  return mobile ? <MobileNav /> : <DesktopNav />;
};