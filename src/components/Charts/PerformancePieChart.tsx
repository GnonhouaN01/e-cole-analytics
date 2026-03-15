import * as d3 from 'd3';
import { useD3 } from '../../hooks/useD3';

const PerformancePieChart = ({ data }: { data: { subject: string; value: number; color: string }[] }) => {
  const ref = useD3((svg) => {
    const width = 300;
    const height = 300;
    const radius = Math.min(width, height) / 2;

    svg.selectAll("*").remove();

    const g = svg
      .attr("viewBox", `0 0 ${width} ${height}`)
      .append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    const pie = d3.pie<any>().value(d => d.value).sort(null);
    const arc = d3.arc().innerRadius(radius * 0.4).outerRadius(radius * 0.8).padAngle(0.03);

    g.selectAll("path")
      .data(pie(data))
      .enter()
      .append("path")
      .attr("d", arc as any)
      .attr("fill", d => d.data.color);
      
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-gray-800">Performance Académique par Matière</h3>
          <p className="text-xs text-gray-400">Pie Chart</p>
        </div>
        <div className="flex gap-1">
            <button className="p-1 bg-gray-50 rounded border border-gray-100 text-gray-400"><small>Filtrer</small></button>
        </div>
      </div>
      <p className="text-center text-xs font-bold text-gray-700 mb-2">Moyenne par Matière</p>
      <svg ref={ref} className="w-full h-48"></svg>
      <div className="grid grid-cols-2 gap-2 mt-4 text-[10px]">
        {data.slice(0, 4).map((d) => (
            <div key={d.value} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{backgroundColor: d.color}}></span>
                <span className="truncate">{d.subject} {d.value}%</span>
            </div>
        ))}
      </div>
    </div>
  );
};

export default PerformancePieChart;