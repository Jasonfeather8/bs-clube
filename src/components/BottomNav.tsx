import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', icon: 'fa-house', label: 'Início' },
    { path: '/meus-jogos', icon: 'fa-ticket', label: 'Meus Jogos' },
    { path: '/resultados', icon: 'fa-trophy', label: 'Resultados' },
    { path: '/carteira', icon: 'fa-wallet', label: 'Carteira' },
    { path: '/perfil', icon: 'fa-user', label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-brand-bg/95 backdrop-blur-md border-t border-brand-line pb-safe">
      <div className="max-w-md mx-auto px-2 sm:px-6 py-3 flex justify-between items-center text-xs font-medium">
        {navItems.map((item) => {
          const isActive = item.path === '/' ? location.pathname === '/' : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center space-y-1 flex-1 min-w-0 relative transition cursor-pointer ${
                isActive ? 'text-brand-green-bright' : 'text-brand-dim hover:text-white'
              }`}
            >
              {isActive && (
                <div className="absolute -top-3 w-10 h-1 bg-brand-green rounded-b-full shadow-[0_0_12px_rgba(34,197,94,0.65)]"></div>
              )}
              <i className={`fa-solid ${item.icon} text-lg mb-0.5 ${isActive ? 'drop-shadow-[0_0_8px_rgba(34,197,94,0.55)]' : ''}`}></i>
              <span className={`text-[10px] leading-tight truncate max-w-full ${isActive ? 'font-bold' : ''}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
