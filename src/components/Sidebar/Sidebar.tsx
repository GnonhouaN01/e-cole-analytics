import { useState } from 'react';
import { Home, Users, GraduationCap, Grid, BarChart3, Settings, Menu, X, LogOut } from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 1, icon: <Home size={20} />, label: 'Tableau de bord', active: true },
    { id: 2, icon: <Users size={20} />, label: 'Élèves' },
    { id: 3, icon: <GraduationCap size={20} />, label: 'Enseignants' },
    { id: 4, icon: <Grid size={20} />, label: 'Classes' },
    { id: 5, icon: <BarChart3 size={20} />, label: 'Rapports' },
    { id: 6, icon: <Settings size={20} />, label: 'Paramètres' },
  ];

  return (
    <>
      {/* Bouton Mobile Menu */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-brand-blue text-white rounded-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Overlay (Mobile) */}
      <div className={`
        fixed inset-0 z-40 transition-transform duration-300 transform lg:relative lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        w-64 bg-white border-r border-gray-200 flex flex-col h-screen
      `}>
        {/* Header de la Sidebar */}
        <div className="p-6 flex items-center gap-3 text-brand-blue font-bold text-lg">
          <GraduationCap fill="currentColor" />
          <span>E-COLE</span>
        </div>

        {/* Navigation Principale */}
        <nav className="flex-1 px-4">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer mb-1 ${
                item.active ? 'bg-blue-50 text-brand-blue font-bold' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        {/* Bouton de Déconnexion (Bas de page) */}
        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => console.log('Déconnexion...')}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut size={20} />
            <span className="font-medium">Déconnexion</span>
          </button>
        </div>
      </div>
    </>
  );
}