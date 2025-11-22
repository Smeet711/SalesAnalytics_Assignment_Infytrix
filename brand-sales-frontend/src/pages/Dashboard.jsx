import { useState, useEffect } from "react";
import DateRangePicker from "@/components/dashboard/DateRangePicker";
import SummaryTile from "@/components/dashboard/SummaryTile";
import ChartSection from "@/components/dashboard/ChartSection";
import DataTable from "@/components/dashboard/DataTable";
import { DollarSign, TrendingUp, Eye, MousePointer } from "lucide-react";
import axios from "axios";

const Dashboard = () => {
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d;
  });
  const [endDate, setEndDate] = useState(new Date());

  const [summary, setSummary] = useState({});
  const [shoeList, setShoeList] = useState([]);

  const [lineData, setLineData] = useState([]);

  const [tableData, setTableData] = useState([]);

  const [selectedShoe, setSelectedShoe] = useState("");
  const [selectedMetrics, setSelectedMetrics] = useState(["sales", "clicks"]);

  // ---------- GET SHOE LIST ----------
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/analytics/shoes")
      .then((res) => {
        setShoeList(res.data.data);
        setSelectedShoe(res.data[0]?.name);
      })
      .catch((err) => console.error(err));
  }, []);

  // ---------- CALL ALL APIs WHEN DATE CHANGES ----------
  useEffect(() => {
    fetchSummary();
    fetchTableData();
    if (selectedShoe) fetchLineData();
  }, [startDate, endDate, selectedShoe, selectedMetrics]);

  // ---------- SUMMARY API ----------
  const fetchSummary = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics/summary", {
      params: {
        start: startDate.toISOString().split("T")[0],
        end: endDate.toISOString().split("T")[0],
      },
    });
    setSummary(res.data.data);
  };

  // ---------- LINE CHART API ----------
  const fetchLineData = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics/line", {
      params: {
        shoe: selectedShoe,
        metrics: selectedMetrics.join(","),
        start: startDate.toISOString().split("T")[0],
        end: endDate.toISOString().split("T")[0],
      },
    });

    // Ensure lineData is set as the array of data points
    setLineData(res.data.data.data); // Assuming 'data' holds the array of chart data
  };

  // ---------- TABLE API ----------
  const fetchTableData = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics/table", {
      params: {
        start: startDate.toISOString().split("T")[0],
        end: endDate.toISOString().split("T")[0],
      },
    });
    setTableData(res.data.data);
  };

  return (
    <div className="min-h-screen ">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div
            className="
      flex flex-col sm:flex-row items-start sm:items-center justify-between 
      gap-3
    "
          >
            <div
              className="
        text-4xl font-bold tracking-tight 
        text-neutral-900 dark:text-neutral-100
        bg-gradient-to-r from-primary to-primary/50 bg-clip-text text-transparent
        animate-fadeIn
      "
            >
              Brand Sales Analytics
            </div>
          </div>

          <p className="text-neutral-500 dark:text-neutral-400 mt-1 text-sm">
            Detailed performance insights across your brand shoes & ad metrics.
          </p>
        </div>

        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onDateChange={(s, e) => {
            setStartDate(s);
            setEndDate(e);
          }}
        />

        {/* SUMMARY TILES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 mb-10">
          <SummaryTile
            title="Total Sales"
            value={summary.totalSales}
            icon={DollarSign}
            trend={12}
          />
          <SummaryTile
            title="Ad Cost"
            value={summary.totalAdCost}
            icon={TrendingUp}
            trend={-4}
          />
          <SummaryTile
            title="Impressions"
            value={summary.totalImpressions}
            icon={Eye}
            trend={8}
          />
          <SummaryTile
            title="Clicks"
            value={summary.totalClicks}
            icon={MousePointer}
            trend={3}
          />
        </div>

        {/* LINE CHART */}
        <ChartSection
          shoeList={shoeList}
          selectedShoe={selectedShoe}
          selectedMetrics={selectedMetrics}
          onShoeChange={setSelectedShoe}
          onMetricsChange={setSelectedMetrics}
          lineData={lineData}
        />

        {/* TABLE */}
        <DataTable rawData={tableData} />
      </div>
    </div>
  );
};

export default Dashboard;
