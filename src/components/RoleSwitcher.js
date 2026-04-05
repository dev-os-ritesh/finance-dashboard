function RoleSwitcher({ role, setRole }) {
    return (
        <div className="role-switcher-container">
            <span className="role-label">Mode:</span>
            <select className="role-select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
            </select>
        </div>
    );
}
export default RoleSwitcher;