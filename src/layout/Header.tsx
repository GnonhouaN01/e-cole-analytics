import { Download,  Filter, RefreshCw } from 'lucide-react';
import { useState } from 'react';

const Header = () => {


    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

    const formattedDate = new Date(date).toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      year: "numeric",
    });

  const display = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <header >
      {/* Ligne supérieure : Titre et bouton de rafraîchissement */}
      <div className="flex  md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-5">
        <div>
          <h1 className="text-gray-500 text-[10px] md:text-xs font-bold uppercase  tracking-[0.2em] flex items-center gap-2">
            <span className="h-[2px] w-4 bg-gray-400 md:pl-2 "></span> TABLEAU DE BORD
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-sm border border-gray-100">

      <span className="text-sm font-medium">{display}</span>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="opacity-0 absolute"
      />
    </div>
          <button className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-md text-xs font-bold border border-emerald-100 hover:bg-emerald-100 transition-colors">
            <RefreshCw size={14} />
            Rafraîchir en temps réel
          </button>
        </div>
      </div>

      {/* Ligne des Filtres et Actions (Responsive) */}
      <div className="flex justify-between px-8 md:p-8 pb-2 ">

         <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mt-1">
            Tableau de bord 
          </h2>

        <div className="flex flex-wrap items-center justify-end gap-3 ">
        
          {/* Sélecteur de Date */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm border border-gray-100 cursor-pointer hover:bg-gray-50 transition-all">
            <input type="date"  />
          </div>

          {/* Bouton Filtrer */}
          <button className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 text-slate-600 hover:bg-gray-500 hover:border-2-gray-500 border- hover:text-white transition-all">
            <Filter size={18} />
          </button>

          {/* Bouton Exporter (Fidèle au bleu vif) */}
          <button className="flex items-center gap-2 bg-brand-blue text-white px-4 md:px-6 py-2 rounded-lg shadow-md hover:shadow-lg hover:bg-blue-700 transition-all">
            <Download size={18} />
            <span className="font-bold uppercase text-[10px] md:text-xs tracking-wider">
              Exporter les données
            </span>
          </button>
      </div>
      </div>
    </header>
  );
};

export default Header;