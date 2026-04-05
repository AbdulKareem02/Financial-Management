import React from "react";
import "./Insights.css";

const Insights = ({ transactions }) => {
  const transactionArray = transactions || [];

  // Find highest spending category
  const categoryTotal = {};
  transactionArray
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      categoryTotal[t.category] = (categoryTotal[t.category] || 0) + t.amount;
    });

  const highestCategory =
    Object.keys(categoryTotal).length > 0
      ? Object.keys(categoryTotal).reduce((a, b) =>
          categoryTotal[a] > categoryTotal[b] ? a : b,
        )
      : "None";

  // Calculate monthly average
  const monthlyExpenses = {};
  transactionArray
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      const month = new Date(t.date).getMonth();
      monthlyExpenses[month] = (monthlyExpenses[month] || 0) + t.amount;
    });

  const avgMonthlyExpense =
    Object.values(monthlyExpenses).length > 0
      ? Object.values(monthlyExpenses).reduce((a, b) => a + b, 0) /
        Object.values(monthlyExpenses).length
      : 0;

  return (
    <div className="insights">
      <h3>💡 Financial Insights</h3>
      <div className="insights-grid">
        <div className="insight-card">
          <span className="insight-icon">🎯</span>
          <div>
            <h4>Highest Spending</h4>
            <p>{highestCategory} category</p>
          </div>
        </div>
        <div className="insight-card">
          <span className="insight-icon">📊</span>
          <div>
            <h4>Monthly Average</h4>
            <p>${avgMonthlyExpense.toFixed(0)} per month</p>
          </div>
        </div>
        <div className="insight-card">
          <span className="insight-icon">📈</span>
          <div>
            <h4>Total Transactions</h4>
            <p>{transactionArray.length} records</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
