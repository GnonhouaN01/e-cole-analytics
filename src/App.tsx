import MainLayout from './layout/MainLayout';
import StatCard from './components/StatCard/StatCard';
import DoughnutChart from './components/Charts/DoughnutChart';
import AttendanceBarChart from './components/Charts/AttendanceBarChart';
import PerformancePieChart from './components/Charts/PerformancePieChart';
import { attendanceData } from './components/data/attendance';

// Données fidèles à l'image
const genderData = [
  { label: 'Filles', value: 598, percentage: 48, color: '#4dd0e1' },
  { label: 'Garçons', value: 647, percentage: 52, color: '#00acc1' }
];

const performanceData = [
  { subject: 'Mathématiques', value: 22, color: '#1a73e8' },
  { subject: 'Sciences', value: 19, color: '#26a69a' },
  { subject: 'Français', value: 18, color: '#4db6ac' },
  { subject: 'Histoire-Géo', value: 16, color: '#ffb74d' },
  { subject: 'Sciences', value: 18, color: '#7986cb' },
  { subject: 'Géo', value: 3, color: '#90a4ae' },
  { subject: 'Economique', value: 7, color: '#64b5f6' },
];

function App() {
  return (
    <MainLayout>
      {/* Ligne des Indicateurs Clés (KPI) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Élèves Inscrits" value="1,245" />
        <StatCard title="Taux de Présence Aujourd'hui" value="96%" />
        <StatCard title="Enseignants Actifs" value="72" />
        <StatCard title="Classes en Cours" value="48" />
      </div>

      {/* Grille des Graphiques */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        <DoughnutChart data={genderData} />
        <AttendanceBarChart data={attendanceData} />
        <PerformancePieChart data={performanceData} />
      </div>
    </MainLayout>
  );
}

export default App;