import { useState } from "react";
import { FiEdit2, FiX } from "react-icons/fi";

import { FormChangeHandler } from "utils/form";
import { getValue } from "utils/objects";
import FormInput from "components/forms/FormInput";
import "./editModal.css"

const createEditForm = (data, list) => {
    return Object.fromEntries(
        list.map(item => [
            item.name,
            item.type === "file"
                ? null
                : getValue(data, item.path) ?? ""
        ])
    );
};
function EditModal({ onClose, onConfirm, primaryInfo, list, data }) {
    const [editForm, setEditForm] = useState(() => createEditForm(data, list));
    const editChangeHandler = FormChangeHandler(setEditForm);

    const formHandler = e => {
        e.preventDefault();

        const objectData = { ...editForm };

        const hasFileField = list.some(field => field.type === "file");
        if (hasFileField) {
            const formData = new FormData();

            list.filter(field => field.type === "file").forEach(field => {
                const files = objectData[field.name];
                delete objectData[field.name];

                if (Array.isArray(files)) {
                    files.forEach(file => formData.append(field.name, file));
                } else if (files instanceof File) {
                    formData.append(field.name, files);
                }
            });

            formData.append("data", JSON.stringify(objectData));
            onConfirm({ id: data?.id, data: formData });
        }
        else {
            onConfirm({ id: data?.id, data: objectData });
        }

        onClose();
    }

    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div
                className="admin-modal-box user-details-modal"
                style={{ maxWidth: '680px' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header-hero">
                    <button className="modal-close-btn" onClick={onClose}>
                        <FiX size={20} />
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
                                <FiEdit2 size={36} />
                            </div>
                        )}
                        <div className="user-hero-texts">
                            <h3 className="user-hero-name">ویرایش اطلاعات</h3>
                            <p style={{ color: '#94a3b8', fontSize: '0.82rem', margin: 0 }}>
                                {primaryInfo}
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={formHandler}>
                    <div className="modal-body-content" style={{ maxHeight: '65vh', overflowY: 'auto' }}>
                        <div className="modal-form-grid">

                            {list?.map(item => (
                                <div key={item.name}>
                                    <FormInput
                                        label={item.label}
                                        type={item.type}
                                        name={item.name}
                                        value={editForm[item.name]}
                                        changeHandler={editChangeHandler}
                                        moreClasses={item.moreClasses}
                                        placeholder={item.placeholder}
                                        list={item.list}
                                        isMultipleImage={item.isMultipleImage}
                                    />
                                </div>
                            ))}

                        </div>
                    </div>

                    <div className="modal-custom-footer">
                        <button type="button" className="admin-btn-secondary m-1" onClick={onClose}>
                            انصراف
                        </button>
                        <button type="submit" className="admin-btn-primary save-password-btn m-1">
                            ذخیره تغییرات
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditModal