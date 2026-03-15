interface StatCardProps {
  title: string;
  value: string | number;
}

const StatCard = ({ title, value }: StatCardProps) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
    <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
  </div>
);

export default StatCard;