import { SparkLineChart } from "@mui/x-charts/SparkLineChart";
import { lineClasses } from "@mui/x-charts/LineChart";
import { chartsAxisHighlightClasses } from "@mui/x-charts/ChartsAxisHighlight";
interface SparklineProps {
  data: number[];
  color: string;
}

const Sparkline = ({ data, color }: SparklineProps) => {
  return (
    <SparkLineChart
      data={data}
      width={150}
      height={40}
      className=" ml-auto text-right items-center justify-center flex  "
      color={color}
      curve="natural"
      area
      baseline="min"
      margin={{
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      }}
      sx={{
        [`& .${lineClasses.area}`]: {
          opacity: 0.15,
        },
        [`& .${lineClasses.line}`]: {
          strokeWidth: 2,
        },
        [`& .${chartsAxisHighlightClasses.root}`]: {
          stroke: "rgb(137, 86, 255)",
          strokeDasharray: "none",
          strokeWidth: 2,
        },
        slotProps: {
          lineHighlight: { r: 4 }, // Reduce the radius of the axis highlight.
        },
        clipAreaOffset: { top: 2, bottom: 2 },
        axisHighlight: { x: "line" },
      }}
    />
  );
};

export default Sparkline;
