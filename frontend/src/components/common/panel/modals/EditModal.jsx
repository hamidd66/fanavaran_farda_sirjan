import { useEffect, useState } from "react";
import { FiEdit2, FiX } from "react-icons/fi";

import { FormChangeHandler } from "utils/form";
import { getValue } from "utils/objects";
import FormInput from "components/forms/FormInput";
import "./editModal.css"

function EditModal({ isOpen, onClose, onConfirm, primaryInfo, list, data }) {
    const initialEditForm = Object.fromEntries(
        list.map(item => [
            item.name,
            item.type === "file" ? null : "",
        ])
    );
    const [editForm, setEditForm] = useState(initialEditForm);
    const editChangeHandler = FormChangeHandler(setEditForm);

    useEffect(() => {
        if (!!data) {
            setEditForm(prev => {
                const newData = {};

                Object.keys(prev).forEach(key => {
                    const field = list.find(i => i.name == key);
                    if (field.type === "file")
                        newData[key] = null;
                    else
                        newData[key] = getValue(data, field.path) ?? '';
                });

                return newData;
            });
        }
    }, [data]);

    const formHandler = e => {
        e.preventDefault();

        const objectData = { ...editForm };
        const formData = new FormData();
        
        list.filter(field => field.type === "file").forEach(field => {
            const file = objectData[field.name];
            delete objectData[field.name];
            
            if (file) formData.append(field.name, file);
        });
        
        formData.append("data", JSON.stringify(objectData));

        onConfirm({ id: data?.id, data: formData });
        onClose();
    }

    if (!isOpen) return null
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