'use client';

import { FC, useState } from 'react';
import { UserMenuLoggedOutProps } from '@/types/header';
import { Button } from '@/components/ui/button';

export const UserMenuLoggedOut: FC<UserMenuLoggedOutProps> = ({
  onSignUp,
  onLogin,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState<'signup' | 'login' | null>(null);

  return (
    <div
      className={`h-14 p-2 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/50 flex justify-start items-center gap-2 transition-all duration-300 ${className}`}
      onMouseLeave={() => setIsHovered(null)}
    >
      <Button
        variant="outline"
        size="sm"
        onClick={onSignUp}
        onMouseEnter={() => setIsHovered('signup')}
        className={`px-4 py-2 rounded-xl h-auto font-bold text-sm leading-6 transition-all duration-300 ${
          isHovered === 'signup'
            ? 'bg-gray-50 border-gray-300 transform scale-105'
            : 'border-gray-200 hover:bg-gray-50'
        }`}
        aria-label="Sign up"
      >
        S'inscrire
      </Button>
      <Button
        size="sm"
        onClick={onLogin}
        onMouseEnter={() => setIsHovered('login')}
        className={`px-4 py-2 rounded-xl h-auto font-bold text-sm leading-6 transition-all duration-300 relative overflow-hidden ${
          isHovered === 'login'
            ? 'bg-blue-700 transform scale-105 shadow-lg'
            : 'bg-blue-600 hover:bg-blue-700'
        } text-white`}
        aria-label="Log in"
      >
        <span className="relative z-10">Se connecter</span>
        {isHovered === 'login' && (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        )}
      </Button>
    </div>
  );
};
