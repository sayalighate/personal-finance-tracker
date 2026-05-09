import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function ExpenseChart({ transactions }) {
  // Pie Chart Data
  const pieData = transactions.map((t) => ({
    name: t.category,
    value: Math.abs(t.amount),
  }));

  // Bar Chart Data
  const categoryMap = {};

  transactions.forEach((transaction) => {
    const category = transaction.category;

    if (!categoryMap[category]) {
      categoryMap[category] = 0;
    }

    categoryMap[category] += Math.abs(
      transaction.amount
    );
  });

  const barData = Object.keys(categoryMap).map(
    (category) => ({
      category,
      amount: categoryMap[category],
    })
  );

  const COLORS = [
    "#00b894",
    "#0984e3",
    "#6c5ce7",
    "#fdcb6e",
    "#e17055",
    "#d63031",
  ];

  return (
    <div className="charts-container">
      {/* Pie Chart */}
      <div className="chart-box">
        <h3>Expense Distribution</h3>

        <PieChart width={350} height={300}>
          <Pie
            data={pieData}
            dataKey="value"
            outerRadius={100}
            label
          >
            {pieData.map((entry, index) => (
              <Cell
                key={index}
                fill={
                  COLORS[index % COLORS.length]
                }
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </div>

      {/* Bar Chart */}
      <div className="chart-box">
        <h3>Category Analytics</h3>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="category" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="amount" fill="#6c5ce7" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ExpenseChart;