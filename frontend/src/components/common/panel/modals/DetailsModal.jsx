import { FiClipboard, FiX } from "react-icons/fi"

import { getValue } from "utils/objects";
import { formatGregorianToJalaliDate } from "utils/date";
import { formatNumber } from "utils/number";
import "./detailsModal.css"

function DetailsModal({ onClose, primaryInfo, list, data }) {
    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div className="admin-modal-box user-details-modal" style={{ maxWidth: '750px' }} onClick={(e) => e.stopPropagation()}>
                <div className="modal-header-hero d-flex gap-2 align-items-center">
                    <button className="modal-close-btn" onClick={onClose} title="بستن">
                        <FiX fontSize="20px" />
                    </button>
                    <div className="user-hero-info">
                        {getValue(data, "files.0.url") ? (
                            <img
                                src={getValue(data, "files.0.url")}
                                className="user-avatar-circle"
                                style={{ objectFit: 'cover' }}
                            />
                        ) : (
                            <div className="user-avatar-circle">
                                <FiClipboard fontSize="36px" />
                            </div>
                        )}
                    </div>
                    <div className="user-hero-texts">
                        <h3 className="user-hero-name">{primaryInfo}</h3>
                    </div>
                </div>

                <div className="modal-body-content" style={{ maxHeight: '70vh', overflowY: 'auto' }}>

                    <div className="details-cards-grid">

                        {list?.map((item, index) => {
                            let rawValue = getValue(data, item.name);
                            let value = item.render ? item.render(rawValue) : rawValue;

                            switch (item.type) {
                                case "mainImage":
                                    return null

                                case "boolean":
                                    value = value ? (item.trueText ?? 'بله') : (item.falseText ?? 'خیر');
                                    break;

                                case "date":
                                    value = formatGregorianToJalaliDate(value, "date")
                                    break;

                                case "number":
                                    value = formatNumber(value, { locale: 'fa-IR', preserveLeadingZeros: true })
                                    break;

                                case "multiple":
                                    value = item.multiple?.find(i => i.value === value)?.label
                                    break;

                                case "list":
                                    value = value.map(i => i[item.displayKey]).join(" ، ");
                            }
                            return (
                                <div key={index} className="detail-card">
                                    <div className="detail-icon-wrap icon-indigo">
                                        {<item.Icon fontSize="18px" color={item.color} />}
                                    </div>
                                    <div className="detail-text-wrap">
                                        <span className="detail-title">{item.label}</span>
                                        <span className="detail-value direction-rtl">{`${value || 'ثبت نشده'}`}</span>
                                    </div>
                                </div>
                            )
                        })}

                    </div>

                </div>

                <div className="modal-custom-footer" style={{ padding: '14px 20px' }}>
                    <button className="admin-btn-secondary" onClick={onClose}>
                        بستن پنجره
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DetailsModal