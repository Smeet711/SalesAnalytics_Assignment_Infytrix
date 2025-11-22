import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Legend, Tooltip);

const colorPalette = [
  "#2563eb", // blue
  "#16a34a", // green
  "#dc2626", // red
  "#9333ea", // purple
];

const LineChart = ({ data, selectedMetrics }) => {
  const labels = data.map((x) => x.date);

  const datasets = selectedMetrics.map((metric, idx) => ({
    label: metric.toUpperCase(),
    data: data.map((x) => x[metric]),
    borderColor: colorPalette[idx % colorPalette.length],
    backgroundColor: colorPalette[idx % colorPalette.length] + "33",
    pointRadius: 4,
    pointHoverRadius: 6,
    borderWidth: 3,
    tension: 0.4,
  }));

  return (
    <Line
      data={{ labels, datasets }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
            labels: {
              font: { size: 14, weight: 500 },
              color: "#fff",
            },
          },
          tooltip: {
            backgroundColor: "rgba(0,0,0,0.7)",
            titleFont: { size: 14 },
            bodyFont: { size: 13 },
            padding: 12,
            cornerRadius: 10,
          },
        },
        scales: {
          x: {
            ticks: { color: "#ccc" },
            grid: { display: false },
          },
          y: {
            ticks: { color: "#ccc" },
            grid: { color: "rgba(255,255,255,0.05)" },
          },
        },
      }}
      height={350}
    />
  );
};

export default LineChart;
