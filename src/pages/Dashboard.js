import React, { useState, useEffect } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import DashboardCharts from "../components/DashboardCharts";

function Dashboard({ transactions, loading, dispatch, role, setRole }) {
    const [theme, setTheme] = useState(() => localStorage.getItem("finance-theme") || "dark");

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem("finance-theme", theme);
    }, [theme]);

    const income = transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0);
    const balance = income - expense;

    const exportData = (format) => {
        if (!transactions || !transactions.length) return;
        
        let blob, filename;
        if (format === 'json') {
            blob = new Blob([JSON.stringify(transactions, null, 2)], { type: 'application/json' });
            filename = 'finance_transactions.json';
        } else {
            const csvRows = [];
            const headers = Object.keys(transactions[0]).filter(k => k !== 'id').join(',');
            csvRows.push(headers);
            for (const row of transactions) {
                const values = Object.keys(row).filter(k => k !== 'id').map(k => `"${row[k]}"`).join(',');
                csvRows.push(values);
            }
            blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
            filename = 'finance_transactions.csv';
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', filename);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="dashboard-wrapper">
            <div className="container">
                <header className="dashboard-header">
                    <div>
                        <h1 className="title">Finance Dashboard</h1>
                        <p className="subtitle">Welcome back, here is your financial overview.</p>
                    </div>
                    <div className="action-bar-top">
                        <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle Theme">
                            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
                        </button>
                        <div className="role-switcher-container">
                            <span className="role-label" style={{ display: 'flex', alignItems: 'center' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Export:
                            </span>
                            <select className="role-select" onChange={(e) => { if(e.target.value) exportData(e.target.value); e.target.value = ''; }}>
                                <option value="">Select...</option>
                                <option value="csv">CSV</option>
                                <option value="json">JSON</option>
                            </select>
                        </div>
                        <RoleSwitcher role={role} setRole={setRole} />
                    </div>
                </header>

                {loading ? (
                    <div className="skeleton-container">
                        <div className="skeleton-box" style={{height: '140px', borderRadius: '1.25rem', marginBottom: '2.5rem'}}></div>
                        <div className="skeleton-box" style={{height: '350px', borderRadius: '1.25rem', marginBottom: '2.5rem'}}></div>
                        <div className="skeleton-box" style={{height: '400px', borderRadius: '1.25rem'}}></div>
                    </div>
                ) : (
                    <>
                        <div className="cards-grid">
                            <SummaryCard title="Total Balance" value={balance} type="balance" />
                            <SummaryCard title="Total Income" value={income} type="income" />
                            <SummaryCard title="Total Expense" value={expense} type="expense" />
                        </div>
                        
                        <DashboardCharts transactions={transactions} />

                        <div className="dashboard-content">
                            <div className="main-panel">
                                <TransactionTable
                                    transactions={transactions}
                                    role={role}
                                    dispatch={dispatch}
                                />
                            </div>
                            <div className="side-panel">
                                <Insights transactions={transactions} />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Dashboard;