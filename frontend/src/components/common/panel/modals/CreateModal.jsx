import { useState } from 'react'
import { FiCheck, FiUserPlus, FiX } from 'react-icons/fi'

import { FormChangeHandler } from 'utils/form';
import FormInput from 'components/forms/FormInput';
import "./createModal.css"

function CreateModal({ onClose, onConfirm, list }) {
    const initialCreateForm = Object.fromEntries(
        list.map(item => [
            item.name,
            item.type === "file" ? null : "",
        ])
    );
    const [createForm, setCreateForm] = useState(initialCreateForm);
    const createChangeHandler = FormChangeHandler(setCreateForm);

    const formHandler = e => {
        e.preventDefault();

        const objectData = { ...createForm };

        const urlParamField = list.find(field => field.isUrlParam);
        const urlParam = urlParamField ? objectData[urlParamField.name] : null;
        if (urlParamField) delete objectData[urlParamField.name];

        const hasFileField = list.some(field => field.type === "file");
        let data;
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

            data = formData;
        }
        else {
            data = objectData;
        }

        if (urlParamField) onConfirm({ data: data, urlParam });
        else onConfirm(data);

        onClose();
    }

    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div className="admin-modal-container" onClick={(e) => e.stopPropagation()}>

                <div className="admin-modal-header">
                    <div className="admin-modal-header-title">
                        <div className="admin-modal-header-icon" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
                            <FiUserPlus size={20} />
                        </div>
                        <div>
                            <h3 className="admin-modal-title">افزودن داده جدید</h3>
                            <p className="admin-modal-subtitle">اطلاعات لازمه رو وارد کنید</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="admin-modal-close-btn"
                        onClick={onClose}
                        title="بستن"
                    >
                        <FiX size={18} />
                    </button>
                </div>

                <form onSubmit={formHandler} className="admin-modal-form">

                    <div className='d-flex flex-wrap gap-3'>
                        {list?.map(item => (
                            <div key={item.name} className='flex-grow-1' style={{ minWidth: "200px" }}>
                                <FormInput
                                    label={item.label}
                                    type={item.type}
                                    name={item.name}
                                    value={createForm[item.name]}
                                    changeHandler={item.changeHandler || createChangeHandler}
                                    moreClasses={item.moreClasses}
                                    placeholder={item.placeholder}
                                    list={item.list}
                                    isMultipleImage={item.isMultipleImage}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="admin-modal-footer-modern">
                        <button
                            type="button"
                            className="admin-btn-cancel-modern"
                            onClick={onClose}
                        >
                            <FiX size={17} />
                            <span>انصراف</span>
                        </button>
                        <button
                            type="submit"
                            className="admin-btn-submit-modern"
                        >
                            <FiCheck size={18} />
                            <span>ثبت و ذخیره</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default CreateModal