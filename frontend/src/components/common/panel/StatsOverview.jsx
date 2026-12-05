import { formatNumber } from "utils/number"
import "./statsOverview.css"

// items = [{ title: "", value: "", unit: "", Icon: "", color: "" }]
function StatsOverview({ items = [] }) {
    return (
        <div className="admin-stats-grid">

            {items.map((item, index) => (
                <div key={index} className="admin-stat-card justify-content-around" style={{ '--card-color': item.color || "#64748b" }}>
                    <div className="stat-card-icon" style={{ color: item.color }}>
                        {<item.Icon fontSize="40px" />}
                    </div>
                    <div className="stat-card-info">
                        <span className="stat-card-title">{item.title}</span>
                        <p className="stat-card-value d-flex gap-2 align-items-center">
                            <span>{item.unit}</span>
                            <span>{formatNumber(item.value, { locale: "fa-IR" })}</span>
                        </p>
                    </div>
                </div>
            ))}

        </div>
    )
}

export default StatsOverview