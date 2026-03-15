import * as d3 from 'd3';
import { useD3 } from '../../hooks/useD3';

const DoughnutChart = ({ data }: { data: { label: string; value: number; color: string }[] }) => {
  const ref = useD3((svg) => {
    const height = 250;
    const width = 250;
    const radius = Math.min(width, height) / 2;

    svg.selectAll("*").remove(); // Nettoyage avant rendu

    const g = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    const pie = d3.pie<any>().value((d) => d.value).sort(null);
    const arc = d3.arc().innerRadius(radius * 0.6).outerRadius(radius * 0.9);

    // Dessin des segments
    g.selectAll("path")
      .data(pie(data))
      .enter()
      .append("path")
      .attr("d", arc as any)
      .attr("fill", (d) => d.data.color)
      .attr("stroke", "white")
      .style("stroke-width", "2px");

    // Texte central
    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", ".35em")
      .style("font-size", "14px")
      .style("font-weight", "600")
      .style("fill", "#64748b")
      .text("Total: 1,245");
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
      <div className="w-full mb-4">
        <h3 className="font-bold text-gray-800">Répartition des Élèves par Genre</h3>
        <p className="text-xs text-gray-400">Doughnut Chart</p>
      </div>
      
      <svg ref={ref}></svg>

      <div className="flex gap-6 mt-4 text-sm font-medium">
        {data.map((item) => (
          <div key={item.value} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></span>
            <span className="text-gray-500">{item.label}: {item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoughnutChart;