function Insights({ transactions }) {
    if (!transactions || transactions.length === 0) {
        return <div className="panel insights-panel"><h2>Financial Insights</h2><p>No data available to generate insights.</p></div>;
    }

    let totalIncome = 0;
    let totalExpense = 0;
    const categoryMap = {};
    let largestExpense = null;

    transactions.forEach(t => {
        if (t.type === "income") {
            totalIncome += t.amount;
        } else if (t.type === "expense") {
            totalExpense += t.amount;
            categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
            
            if (!largestExpense || t.amount > largestExpense.amount) {
                largestExpense = t;
            }
        }
    });

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;
    
    let topCategory = "None";
    let topCategoryAmount = 0;
    Object.keys(categoryMap).forEach(cat => {
        if (categoryMap[cat] > topCategoryAmount) {
            topCategory = cat;
            topCategoryAmount = categoryMap[cat];
        }
    });

    const topCategoryPercentage = totalExpense > 0 ? ((topCategoryAmount / totalExpense) * 100).toFixed(1) : 0;

    return (
        <div className="panel insights-panel">
            <h2>Financial Insights</h2>
            
            {/* Insight 1: Savings Rate */}
            <div className={`insight-card ${totalExpense > totalIncome ? 'suggestion' : ''}`}>
                <div className={`insight-icon ${totalExpense > totalIncome ? 'alert-icon' : ''}`}>
                    {totalExpense > totalIncome ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    )}
                </div>
                <div className="insight-content">
                    <h4>Savings Health</h4>
                    {totalExpense > totalIncome ? (
                        <p>You are spending more than you earn! Your expenses exceed income by <strong>₹{(totalExpense - totalIncome).toLocaleString()}</strong>.</p>
                    ) : (
                        <p>You saved <strong>{savingsRate}%</strong> of your income. Great job maintaining a positive cash flow!</p>
                    )}
                </div>
            </div>

            {/* Insight 2: Category Spending */}
            {topCategory !== "None" && (
                <div className="insight-card">
                    <div className="insight-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>
                    </div>
                    <div className="insight-content">
                        <h4>Spending Patterns</h4>
                        <p><strong>{topCategory}</strong> is your primary expense, making up <strong>{topCategoryPercentage}%</strong> of your entire outgoing flow (₹{topCategoryAmount.toLocaleString()}).</p>
                    </div>
                </div>
            )}

            {/* Insight 3: Largest Single Expense */}
            {largestExpense && (
                <div className="insight-card suggestion">
                    <div className="insight-icon alert-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 8 12 12 14 14"></polyline></svg>
                    </div>
                    <div className="insight-content">
                        <h4>Unusual Transaction Alert</h4>
                        <p>Your largest single expense is <strong>₹{largestExpense.amount.toLocaleString()}</strong> on {largestExpense.date} for {largestExpense.category}. Keep an eye on big purchases!</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Insights;