import { PieChart } from "@mui/x-charts";

const categories = [
  {
    id: 1,
    label: "Men's Clothing",
    value: 30,
    percentage: 33,
    color: "#2563eb",
  },
  {
    id: 2,
    label: "Electronics",
    value: 30,
    percentage: 25,
    color: "#39b98e",
  },
  {
    id: 3,
    label: "Women's Clothing",
    value: 20,
    percentage: 21,
    color: "#7568f8",
  },
  {
    id: 4,
    label: "Jewelry",
    value: 10,
    percentage: 10,
    color: "#fc0324",
  },
  {
    id: 5,
    label: "Others",
    value: 10,
    percentage: 11,
    color: "#ffb84d",
  },
];

const PieAnimation = () => {
  // محاسبه تعداد کل محصولات
  const totalProducts = categories.reduce(
    (total, category) => total + category.value,
    0,
  );

  return (
    <section className="w-[48%] mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-1">
        <h1 className="text-lg font-bold text-slate-800">
          Categories Overview
        </h1>

        <button className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium hover:text-blue-700">
          View All
        </button>
      </div>

      {/* Chart and Legend */}
      <div className="mt-5 flex flex-col items-center justify-around gap-4 sm:flex-row">
        {/* Pie Chart */}
        <div className="relative h-55 w-55 shrink-0">
          <PieChart
            width={220}
            height={220}
            hideLegend
            margin={0}
            series={[
              {
                data: categories,
                innerRadius: 50,
                outerRadius: 95,
                paddingAngle: 2,
                cornerRadius: 2,
              },
            ]}
          />

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <h2 className="text-3xl font-bold text-slate-900">
              {totalProducts}
            </h2>

            <span className="text-sm text-slate-600">Total</span>
          </div>
        </div>

        {/* Custom Legend */}
        <div className="flex w-full flex-col gap-5 sm:w-auto">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex items-center justify-between  gap-20"
            >
              {/* Color and Category Name */}
              <div className="flex items-center gap-3 ">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: category.color }}
                />

                <span className="whitespace-nowrap text-sm text-slate-800">
                  {category.label}
                </span>
              </div>

              {/* Count and Percentage */}
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-slate-800">
                  {category.value}
                </span>

                <span className="text-slate-500">({category.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PieAnimation;
