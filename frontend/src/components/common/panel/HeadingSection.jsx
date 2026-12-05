import "./headingSection.css"

// buttons = [{ text: "", Icon: "", isActive: false, onClick: function }]

function HeadingSection({ title, subTitle, Icon, buttons = [] }) {
    return (
        <div className="admin-page-header">
            <div className="admin-header-right">
                <div
                    className="admin-page-header-icon"
                    style={{
                        backgroundColor: 'rgba(37, 99, 235, 0.12)',
                        color: '#ffffff'
                    }}
                >
                    <Icon fontSize="28px" />
                </div>

                <div>
                    <h1 className="admin-page-title">{title}</h1>
                    <p className="admin-page-subtitle">{subTitle}</p>
                </div>
            </div>

            <div className='d-flex flex-wrap gap-2 justify-content-end w-100'>
                {buttons.map((button, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`${button.isActive ? "admin-btn-primary" : ""} admin-add-student-btn flex-grow-0 m-0`}
                        onClick={button.onClick}
                    >
                        {<button.Icon fontSize="20px" />}
                        <span>{button.text}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default HeadingSection