import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieChartIcon,
  Calendar,
  Crosshair,
  ChartColumn,
  CircleDollarSign,
} from "lucide-react";
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "./Dashboard.css";

const Dashboard = ({ transactions, totalIncome, totalExpense, balance }) => {
  const monthlyData = {};
  transactions.forEach((t) => {
    const month = new Date(t.date).getMonth();
    const monthName = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ][month];
    if (!monthlyData[monthName]) {
      monthlyData[monthName] = {
        month: monthName,
        income: 0,
        expense: 0,
        balance: 0,
      };
    }
    if (t.type === "income") {
      monthlyData[monthName].income += t.amount;
    } else {
      monthlyData[monthName].expense += t.amount;
    }
    monthlyData[monthName].balance =
      monthlyData[monthName].income - monthlyData[monthName].expense;
  });

  const chartData = Object.values(monthlyData);

  const categoryData = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      if (!categoryData[t.category]) {
        categoryData[t.category] = 0;
      }
      categoryData[t.category] += t.amount;
    });

  const pieData = Object.keys(categoryData).map((key) => ({
    name: key,
    value: categoryData[key],
  }));

  const COLORS = [
    "#667eea",
    "#f093fb",
    "#4facfe",
    "#43e97b",
    "#fa709a",
    "#fee140",
    "#30cfd0",
    "#a8edea",
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-income">
            Income: ${payload[0]?.value?.toFixed(2)}
          </p>
          <p className="tooltip-expense">
            Expense: ${payload[1]?.value?.toFixed(2)}
          </p>
          <p className="tooltip-balance">
            Balance: ${(payload[0]?.value - payload[1]?.value)?.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  const stats = [
    {
      title: "Total Balance",
      value: `$${balance.toFixed(2)}`,
      icon: DollarSign,
      color: "#667eea",
      change: "+12%",
    },
    {
      title: "Total Income",
      value: `$${totalIncome.toFixed(2)}`,
      icon: TrendingUp,
      color: "#10b981",
      change: "+8%",
    },
    {
      title: "Total Expenses",
      value: `$${totalExpense.toFixed(2)}`,
      icon: TrendingDown,
      color: "#ef4444",
      change: "-3%",
    },
  ];

  return (
    <div className="dashboard">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <div
                className="stat-icon"
                style={{ background: `${stat.color}15` }}
              >
                <stat.icon size={24} color={stat.color} />
              </div>
              <span className="stat-change">{stat.change}</span>
            </div>
            <h3 className="stat-title">{stat.title}</h3>
            <p className="stat-value">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">
              <Calendar size={20} />
              <h3>Monthly Overview</h3>
            </div>
            <p className="chart-subtitle">Income vs Expenses Trend</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="income"
                  stackId="1"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="expense"
                  stackId="1"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div className="chart-title">
              <PieChartIcon size={20} />
              <h3>Spending Distribution</h3>
            </div>
            <p className="chart-subtitle">Expenses by Category</p>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <Insights transactions={transactions} />
    </div>
  );
};

const Insights = ({ transactions }) => {
  const categoryTotals = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

  const highestCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] > categoryTotals[b] ? a : b,
        )
      : "None";

  const monthlySpending = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const month = new Date(t.date).getMonth();
      monthlySpending[month] = (monthlySpending[month] || 0) + t.amount;
    });

  const avgMonthlySpending =
    Object.values(monthlySpending).length > 0
      ? Object.values(monthlySpending).reduce((a, b) => a + b, 0) /
        Object.values(monthlySpending).length
      : 0;

  const largestExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((max, t) => (t.amount > max.amount ? t : max), {
      amount: 0,
      description: "None",
    });

  const insights = [
    {
      icon: <Crosshair />,
      title: "Top Spending Category",
      value: highestCategory,
      description: "Highest expense area",
    },
    {
      icon: <ChartColumn />,
      title: "Monthly Average",
      value: `$${avgMonthlySpending.toFixed(0)}`,
      description: "Average monthly spending",
    },
    {
      icon: <CircleDollarSign />,
      title: "Largest Expense",
      value: `$${largestExpense.amount}`,
      description: largestExpense.description,
    },
  ];

  return (
    <div className="insights-section">
      <h3 className="insights-title">Financial Insights</h3>
      <div className="insights-grid">
        {insights.map((insight, index) => (
          <div key={index} className="insight-card">
            <div className="insight-icon">{insight.icon}</div>
            <div className="insight-content">
              <h4>{insight.title}</h4>
              <p className="insight-value">{insight.value}</p>
              <p className="insight-description">{insight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
