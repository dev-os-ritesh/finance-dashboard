import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

function DashboardCharts({ transactions }) {
  // Aggregate data for Time-Based Chart (Line)
  const aggregatedByDate = transactions.reduce((acc, curr) => {
    if (!acc[curr.date]) {
      acc[curr.date] = { date: curr.date, income: 0, expense: 0 };
    }
    if (curr.type === 'income') acc[curr.date].income += curr.amount;
    if (curr.type === 'expense') acc[curr.date].expense += curr.amount;
    return acc;
  }, {});

  // Convert to array and sort by date ascending
  const timeData = Object.values(aggregatedByDate).sort((a, b) => new Date(a.date) - new Date(b.date));

  // Aggregate data for Categorical Chart (Pie)
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const aggregatedByCategory = expenseTransactions.reduce((acc, curr) => {
    if (!acc[curr.category]) acc[curr.category] = { name: curr.category, value: 0 };
    acc[curr.category].value += curr.amount;
    return acc;
  }, {});
  
  const categoryData = Object.values(aggregatedByCategory);

  return (
    <div className="charts-grid dashboard-mb">
      <div className="panel chart-panel">
        <div className="panel-header">
            <h2>Income & Expenses Trend</h2>
        </div>
        <div style={{ width: '100%', height: 280 }}>
          {timeData.length > 0 ? (
          <ResponsiveContainer>
            <LineChart data={timeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickMargin={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(value) => `₹${value}`} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Income" />
              <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Expense" />
            </LineChart>
          </ResponsiveContainer>
          ) : (
            <div className="empty-state">No trend data available</div>
          )}
        </div>
      </div>

      <div className="panel chart-panel">
        <div className="panel-header">
            <h2>Expense Breakdown</h2>
        </div>
        <div style={{ width: '100%', height: 280 }}>
          {categoryData.length > 0 ? (
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Amount']}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div className="empty-state">No expenses to visualize</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardCharts;
