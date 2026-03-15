import * as d3 from 'd3';
import { useD3 } from '../../hooks/useD3';

const AttendanceBarChart = ({ data }: { data: { day: number; value: number }[] }) => {
  const ref = useD3((svg) => {
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = 500 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    svg.selectAll("*").remove();

    const g = svg
      .attr("viewBox", `0 0 500 300`)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Échelles
    const x = d3.scaleBand()
      .domain(data.map(d => d.day.toString()))
      .range([0, width])
      .padding(0.3);

    const y = d3.scaleLinear()
      .domain([0, 100])
      .range([height, 0]);

    // Axe X (on n'affiche que quelques labels pour la lisibilité)
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickValues(["1", "3", "5", "7", "11", "13", "15", "19", "21", "23", "25", "27", "30"]))
      .call(g => g.select(".domain").remove())
      .selectAll("text").style("color", "#94a3b8");

    // Axe Y
    g.append("g")
      .call(d3.axisLeft(y).ticks(5).tickFormat(d => d + "%"))
      .call(g => g.select(".domain").remove())
      .selectAll("text").style("color", "#94a3b8");

    // Ligne de référence 95% (comme sur l'image)
    g.append("line")
      .attr("x1", 0)
      .attr("x2", width)
      .attr("y1", y(95))
      .attr("y2", y(95))
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4");

    // Barres
    g.selectAll(".bar")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "bar")
      .attr("x", d => x(d.day.toString()) || 0)
      .attr("y", d => y(d.value))
      .attr("width", x.bandwidth())
      .attr("height", d => height - y(d.value))
      .attr("fill", "#22a6b3")
      .attr("rx", 2); // Arrondis légers sur les barres
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-1 lg:col-span-1">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-bold text-gray-800">Tendances de Présence Mensuelle</h3>
          <p className="text-xs text-gray-400">Bar 30 jours</p>
        </div>
        <button className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 font-medium">Filtrer ▾</button>
      </div>
      <svg ref={ref} className="w-full h-auto"></svg>
      <p className="text-center text-xs font-bold text-gray-500 mt-2 uppercase tracking-widest">Dates</p>
    </div>
  );
};

export default AttendanceBarChart;