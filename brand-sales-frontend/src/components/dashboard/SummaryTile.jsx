const SummaryTile = ({ title, value, icon: Icon, trend }) => {
  const formattedValue =
    typeof value === "number" ? value.toLocaleString() : value;

  const trendColor =
    trend > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400";

  return (
    <div
      className="
        group relative overflow-hidden rounded-2xl p-6 
        bg-white dark:bg-neutral-900 
        border border-neutral-200 dark:border-neutral-800 
        shadow-sm hover:shadow-lg hover:-translate-y-1 
        transition-all duration-300
      "
    >
      {/* Soft gradient glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
        bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div
          className="
            p-3 rounded-xl 
            bg-primary/10 dark:bg-primary/20 
            group-hover:bg-primary/20 transition-all
          "
        >
          <Icon className="h-6 w-6 text-white" />
        </div>

       
      </div>

      <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-1 relative z-10">
        {title}
      </h3>

      <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight relative z-10">
        {formattedValue}
      </p>
    </div>
  );
};

export default SummaryTile;
