import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import LineChart from "./LineChart";

const metricOptions = [
  { value: "sales", label: "Sales" },
  { value: "advertisingCost", label: "Ad Cost" },
  { value: "impressions", label: "Impressions" },
  { value: "clicks", label: "Clicks" },
];

const ChartSection = ({
  shoeList,
  selectedShoe,
  selectedMetrics,
  onShoeChange,
  onMetricsChange,
  lineData,
}) => {
  const toggleMetric = (m) => {
    if (selectedMetrics.includes(m)) {
      onMetricsChange(selectedMetrics.filter((x) => x !== m));
    } else if (selectedMetrics.length < 2) {
      onMetricsChange([...selectedMetrics, m]);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg p-6 border border-neutral-200 dark:border-neutral-800 transition-all">
      <h2 className="text-xl font-semibold mb-3 text-neutral-900 dark:text-white">
        Trend Analysis
      </h2>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
        Compare performance metrics visually for better insights.
      </p>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {/* Shoe Selector */}
        <div className="w-full md:w-64">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Select Shoe
          </label>
          <Select value={selectedShoe} onValueChange={onShoeChange} className="text-white">
            <SelectTrigger className="mt-1 h-11 px-4 rounded-xl  bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
              <SelectValue placeholder="Choose a shoe..." />
            </SelectTrigger>
            <SelectContent>
              {Array.isArray(shoeList) &&
                shoeList.map((shoe) => (
                  <SelectItem key={shoe.shoeName} value={shoe.shoeName}>
                    {shoe.shoeName}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        {/* Metric Selector */}
        <div className="flex flex-wrap gap-4 items-center">
          {metricOptions.map((m) => {
            const active = selectedMetrics.includes(m.value);
            return (
              <button
                key={m.value}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all
                ${
                  active
                    ? "dark:bg-blue-600 border-blue-700 text-white shadow-md"
                    : "bg-neutral-100 dark:text-gray-400 dark:bg-neutral-800 border-neutral-300 dark:border-neutral-700   hover:bg-neutral-200 dark:hover:bg-neutral-700"
                }`}
                onClick={() => toggleMetric(m.value)}
              >
                <Checkbox checked={active} />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Modern Chart */}
      <div className="bg-neutral-50 dark:bg-neutral-800 rounded-xl p-4 shadow-inner">
        <LineChart data={lineData} selectedMetrics={selectedMetrics} />
      </div>
    </div>
  );
};

export default ChartSection;
