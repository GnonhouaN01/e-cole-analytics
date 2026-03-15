import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export const useD3 = (renderChartFn: (selection: d3.Selection<any, any, any, any>) => void, dependencies: any[]) => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (ref.current) {
      renderChartFn(d3.select(ref.current));
    }
  }, dependencies);

  return ref;
};