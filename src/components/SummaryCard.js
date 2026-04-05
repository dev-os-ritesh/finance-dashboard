function SummaryCard({ title, value, type }) {
    return (
        <div className={`card card-${type}`}>
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-value">₹ {value.toLocaleString()}</p>
            </div>
            <div className="card-decoration"></div>
        </div>
    );
}
export default SummaryCard;