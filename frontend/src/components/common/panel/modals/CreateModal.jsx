import { useState } from 'react'
import { FiCheck, FiUserPlus, FiX } from 'react-icons/fi'

import { FormChangeHandler } from 'utils/form';
import FormInput from 'components/forms/FormInput';
import "./createModal.css"

function CreateModal({ isOpen, onClose, onConfirm, list }) {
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

        const { avatar, ...studentData } = createForm;

        const formData = new FormData();
        formData.append("data", JSON.stringify(studentData));

        if (avatar)
            formData.append("avatar", avatar);

        onConfirm(formData);
        onClose();
    }

    if (!isOpen) return null
    return (
        <div className="admin-modal-overlay" onClick={onClose}>
            <div className="admin-modal-container" onClick={(e) => e.stopPropagation()}>

                <div className="admin-modal-header">
                    <div className="admin-modal-header-title">
                        <div className="admin-modal-header-icon" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)', color: '#2563eb' }}>
                            <FiUserPlus size={20} />
                        </div>
                        <div>
                            <h3 className="admin-modal-title">افزودن هنرجوی جدید</h3>
                            <p className="admin-modal-subtitle">اطلاعات هویتی و تماسی هنرجو را وارد کنید</p>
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
                            <div key={item.name} className='flex-grow-1' style={{minWidth: "200px"}}>
                                <FormInput
                                    label={item.label}
                                    type={item.type}
                                    name={item.name}
                                    value={createForm[item.name]}
                                    changeHandler={createChangeHandler}
                                    moreClasses={item.moreClasses}
                                    placeholder={item.placeholder}
                                    list={item.list}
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
                            <span>ثبت و ذخیره هنرجو</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default CreateModal