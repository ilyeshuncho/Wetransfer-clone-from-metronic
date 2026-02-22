'use client';

import { FC, useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  CreditCard,
  HelpCircle,
  LogOut,
  Settings,
  User,
} from 'lucide-react';
import { UserMenuLoggedInProps, User as UserType } from '@/types/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export const UserMenuLoggedIn: FC<UserMenuLoggedInProps> = ({
  user,
  onProfileClick,
  onNotificationsClick,
  onSettingsClick,
  onLogout,
  className = '',
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [notificationAnimating, setNotificationAnimating] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  useEffect(() => {
    if (user?.notificationCount && user.notificationCount > 0) {
      setNotificationAnimating(true);
      const timer = setTimeout(() => setNotificationAnimating(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [user?.notificationCount]);

  const dropdownItems = [
    {
      icon: User,
      label: 'Profile',
      onClick: onProfileClick,
      color: 'text-gray-600',
    },
    {
      icon: CreditCard,
      label: 'Billing',
      onClick: () => console.log('Billing clicked'),
      color: 'text-gray-600',
    },
    {
      icon: Settings,
      label: 'Settings',
      onClick: onSettingsClick,
      color: 'text-gray-600',
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      onClick: () => console.log('Help clicked'),
      color: 'text-gray-600',
    },
    {
      icon: LogOut,
      label: 'Sign Out',
      onClick: onLogout,
      color: 'text-red-600',
      separator: true,
    },
  ];

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div className="flex justify-start items-center gap-2">
        {/* Notifications with animation */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onNotificationsClick}
          className={`relative w-10 h-10 p-2 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:bg-gray-50/50 transition-all duration-300 ${
            notificationAnimating ? 'animate-bounce' : ''
          }`}
          aria-label={`View notifications${user?.notificationCount ? ` (${user.notificationCount})` : ''}`}
        >
          <Bell className="h-5 w-5 text-gray-500 transition-colors" />
          {user?.notificationCount && user.notificationCount > 0 && (
            <span
              className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center"
              aria-hidden="true"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex h-5 w-5 rounded-full bg-red-500 text-white text-xs items-center justify-center font-medium">
                {user.notificationCount > 9 ? '9+' : user.notificationCount}
              </span>
            </span>
          )}
        </Button>

        {/* Settings */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onSettingsClick}
          className="w-10 h-10 p-2 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:bg-gray-50/50 transition-all duration-300"
          aria-label="Open settings"
        >
          <Settings className="h-5 w-5 text-gray-500 transition-colors" />
        </Button>

        {/* User Avatar with dropdown */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="h-10 p-1 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:bg-gray-50/50 transition-all duration-300"
          aria-label="User menu"
          aria-expanded={isDropdownOpen}
        >
          <div className="flex items-center gap-2">
            <Avatar className="w-8 h-8">
              <AvatarImage
                src={user?.avatar}
                alt={`${user?.name || 'User'} avatar`}
              />
              <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-medium">
                {user?.name ? getUserInitials(user.name) : 'US'}
              </AvatarFallback>
            </Avatar>
            <ChevronDown
              className={`h-4 w-4 text-gray-500 transition-transform duration-300 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </div>
        </Button>
      </div>

      {/* Dropdown menu with animations */}
      {isDropdownOpen && (
        <div
          className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-lg border border-gray-200/50 rounded-2xl shadow-2xl z-50 transition-all duration-300 ease-in-out origin-top-right"
          style={{
            animation: 'dropdownSlideIn 0.3s ease-out',
          }}
        >
          {/* User info header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage
                  src={user?.avatar}
                  alt={`${user?.name || 'User'} avatar`}
                />
                <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium">
                  {user?.name ? getUserInitials(user.name) : 'US'}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium text-gray-900">{user?.name}</div>
                <div className="text-sm text-gray-500">{user?.email}</div>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="p-2">
            {dropdownItems.map((item, index) => (
              <div key={index}>
                {item.separator && (
                  <div className="my-2 border-t border-gray-100" />
                )}
                <button
                  onClick={() => {
                    item.onClick?.();
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-3 text-left rounded-xl transition-all duration-200 hover:bg-gray-50/50 ${item.color}`}
                  style={{
                    animation: `dropdownItemSlideIn 0.3s ease-out ${index * 50}ms both`,
                  }}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes dropdownSlideIn {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes dropdownItemSlideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};
