const DataTable = ({ rawData }) => {
  return (
    <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-md mt-8">
      <div className="text-xl font-semibold mb-8 text-neutral-900 dark:text-neutral-100">
        Performance by Shoe
      </div>

      {/* Outer wrapper for responsive scroll */}
      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table className="w-full min-w-[700px]">
          <thead className="bg-neutral-100 dark:bg-neutral-800">
            <tr className="text-center text-sm text-neutral-600 dark:text-neutral-300">
              <th className="px-4 py-3 text-left font-medium">Shoe Name</th>
              <th className="px-4 py-3 font-medium">Sales</th>
              <th className="px-4 py-3 font-medium">Ad Cost</th>
              <th className="px-4 py-3 font-medium">Impressions</th>
              <th className="px-4 py-3 font-medium">Clicks</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {rawData?.rows?.map((row) => (
              <tr
                key={row.shoeName}
                className="text-center text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all"
              >
                <td className="px-4 py-3 text-left font-medium text-neutral-900 dark:text-neutral-100">
                  {row.shoeName}
                </td>
                <td className="px-4 py-3">{row.sales}</td>
                <td className="px-4 py-3">{row.adCost}</td>
                <td className="px-4 py-3">{row.impressions}</td>
                <td className="px-4 py-3">{row.clicks}</td>
              </tr>
            ))}
          </tbody>

          <tfoot className="bg-neutral-100 dark:bg-neutral-800 font-semibold border-t border-neutral-200 dark:border-neutral-700">
            <tr className="text-center text-white">
              <td className="px-4 py-3 text-left text-neutral-900 dark:text-neutral-200">
                Total
              </td>
              <td className="px-4 py-3">{rawData.grandTotals?.sales}</td>
              <td className="px-4 py-3">{rawData.grandTotals?.adCost}</td>
              <td className="px-4 py-3">{rawData.grandTotals?.impressions}</td>
              <td className="px-4 py-3">{rawData.grandTotals?.clicks}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
