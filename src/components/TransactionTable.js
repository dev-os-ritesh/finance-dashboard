import React, { useState } from "react";

function TransactionTable({ transactions, role, dispatch }) {
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [sortBy, setSortBy] = useState("date");

    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [newTx, setNewTx] = useState({ date: '', category: '', type: 'expense', amount: '' });

    let filtered = transactions.filter(t => {
        const matchesSearch = t.category.toLowerCase().includes(search.toLowerCase());
        const matchesType = filterType === 'all' || t.type === filterType;
        return matchesSearch && matchesType;
    });

    if (sortBy === 'amount') {
        filtered.sort((a, b) => b.amount - a.amount);
    } else {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    const handleSave = (e) => {
        e.preventDefault();
        if (!newTx.date || !newTx.category || !newTx.amount) return;
        
        const payload = {
            id: editingId || Date.now(),
            date: newTx.date,
            category: newTx.category,
            type: newTx.type,
            amount: Number(newTx.amount)
        };

        if (editingId) {
            dispatch({ type: 'UPDATE_TX', payload });
            setEditingId(null);
        } else {
            dispatch({ type: 'ADD_TX', payload });
        }
        
        setIsAdding(false);
        setNewTx({ date: '', category: '', type: 'expense', amount: '' });
    };

    const startEdit = (tx) => {
        setNewTx(tx);
        setEditingId(tx.id);
        setIsAdding(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Delete this transaction?")) {
            dispatch({ type: 'DELETE_TX', payload: id });
        }
    };

    const cancelForm = () => {
        setIsAdding(false);
        setEditingId(null);
        setNewTx({ date: '', category: '', type: 'expense', amount: '' });
    };

    return (
        <div className="panel transaction-panel">
            <div className="panel-header advanced-header">
                <h2>Transactions</h2>
                <div className="filters-container">
                    <div className="search-container">
                        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        <input
                            className="search-input"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <select className="filter-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                        <option value="all">All Types</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                    <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="date">Sort: Date</option>
                        <option value="amount">Sort: Amount</option>
                    </select>
                </div>
            </div>

            {isAdding && (
                <div className="add-transaction-form">
                    <form className="tx-form" onSubmit={handleSave}>
                        <input type="date" value={newTx.date} onChange={e => setNewTx({...newTx, date: e.target.value})} required />
                        <select value={newTx.type} onChange={e => setNewTx({...newTx, type: e.target.value, category: ''})}>
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                        <select value={newTx.category} onChange={e => setNewTx({...newTx, category: e.target.value})} required>
                            <option value="" disabled>Select Category</option>
                            {newTx.type === 'expense' ? (
                                <>
                                    <option value="Food">Food</option>
                                    <option value="Shopping">Shopping</option>
                                    <option value="Transport">Transport</option>
                                    <option value="Entertainment">Entertainment</option>
                                    <option value="Utilities">Utilities</option>
                                    <option value="Health">Health</option>
                                    <option value="Other">Other</option>
                                </>
                            ) : (
                                <>
                                    <option value="Salary">Salary</option>
                                    <option value="Freelance">Freelance</option>
                                    <option value="Investment">Investment</option>
                                    <option value="Other">Other</option>
                                </>
                            )}
                        </select>
                        <input type="number" placeholder="Amount" value={newTx.amount} onChange={e => setNewTx({...newTx, amount: e.target.value})} required />
                        <div className="btn-group">
                            <button type="submit" className="primary-btn">{editingId ? 'Update' : 'Save'}</button>
                            <button type="button" className="secondary-btn" onClick={cancelForm}>Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="table-responsive">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th className="amount-col">Amount</th>
                            {role === 'admin' && <th className="actions-col">Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length > 0 ? (
                            filtered.map(t => (
                                <tr key={t.id}>
                                    <td className="date-cell" data-label="Date">{t.date}</td>
                                    <td data-label="Category">
                                        <span className="category-badge">{t.category}</span>
                                    </td>
                                    <td data-label="Type">
                                        <span className={`type-badge type-${t.type}`}>
                                            {t.type}
                                        </span>
                                    </td>
                                    <td className={`amount-cell amount-${t.type}`} data-label="Amount">
                                        {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                                    </td>
                                    {role === 'admin' && (
                                        <td className="actions-cell" data-label="Actions">
                                            <button className="icon-action-btn edit" onClick={() => startEdit(t)}>✏️</button>
                                            <button className="icon-action-btn delete" onClick={() => handleDelete(t.id)}>🗑️</button>
                                        </td>
                                    )}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={role === 'admin' ? 5 : 4}>
                                    <div className="empty-state">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, marginBottom: '1rem' }}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                                        <p>No transactions found.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {role === "admin" && !isAdding && (
                <div className="panel-footer">
                    <button className="primary-btn pulse-animation" onClick={() => setIsAdding(true)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        Add Transaction
                    </button>
                </div>
            )}
        </div>
    );
}

export default TransactionTable;