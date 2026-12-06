import { useEffect, useState } from "react"
import { FiUsers, FiEdit2, FiEye, FiUser, FiUserCheck, FiBookOpen, FiCalendar, FiPhone, FiMail, FiMapPin, FiCreditCard, FiLogIn, FiImage, FiBook, FiBookmark, FiShare2, FiActivity, FiPhoneCall, FiHeart, FiTool, FiShield, FiBriefcase } from "react-icons/fi";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { educationLevelOptions, employmentStatusOptions, employmentTypeOptions, genderOptions, referralSourceOptions } from "constants/enums";
import { editUser } from "services/user";
import { FormChangeHandler } from "utils/form";
import { useGetUser } from "hooks/user";
import { getValue } from "utils/objects";
import { formatGregorianToJalaliDate } from "utils/date";
import { formatNumber } from "utils/number";
import FormInput from "components/forms/FormInput";
import HeadingSection from "components/common/panel/HeadingSection"
import "./profilePage.css"
import "../styles/panel.css"


const detailsInformation = [
    { name: "files.0.url", type: "mainImage", label: "", Icon: FiImage, color: "#db2777" },
    { name: "created_at", type: "date", label: "تاریخ ثبت نام", Icon: FiCalendar, color: "#4f46e5" },
    { name: "last_login", type: "date", label: "آخرین ورود", Icon: FiLogIn, color: "#0d9488" },
    { name: "national_code", type: "number", label: "کد ملی", Icon: FiCreditCard, color: "#7c3aed" },
    { name: "username", type: "text", label: "نام کاربری", Icon: FiUser, color: "#2563eb" },
    { name: "email", type: "text", label: "ایمیل", Icon: FiMail, color: "#0891b2" },
    { name: "phone", type: "number", label: "شماره تلفن", Icon: FiPhone, color: "#0d9488" },
    { name: "person.first_name", type: "text", label: "نام کوچک", Icon: FiUser, color: "#2563eb" },
    { name: "person.last_name", type: "text", label: "نام خانوادگی", Icon: FiUsers, color: "#4f46e5" },
    { name: "person.father_name", type: "text", label: "نام پدر", Icon: FiUsers, color: "#6366f1" },
    { name: "person.birth_date", type: "date", label: "تاریخ تولد", Icon: FiHeart, color: "#db2777" },
    { name: "person.gender", type: "multiple", multiple: genderOptions, label: "جنسیت", Icon: FiUser, color: "#9333ea" },
    { name: "person.address", type: "text", label: "آدرس محل زندگی", Icon: FiMapPin, color: "#ea580c" },
    { name: "person.bio", type: "text", label: "بیو", Icon: FiBookOpen, color: "#0891b2" },
    { name: "person.education_level", type: "multiple", multiple: educationLevelOptions, label: "مقطع تحصیلی", Icon: FiBook, color: "#4f46e5" },
    { name: "person.field_of_study", type: "text", label: "رشته تحصیلی", Icon: FiBookmark, color: "#0891b2" },
    { name: "person.referral_source", type: "multiple", multiple: referralSourceOptions, label: "طریقه آشنایی", Icon: FiShare2, color: "#d97706" },
    { name: "person.student_profile.educational_status", type: "text", label: "وضعیت تحصیلی", Icon: FiActivity, color: "#16a34a" },
    { name: "person.student_profile.parent_phone", type: "number", label: "شماره والدین", Icon: FiPhoneCall, color: "#0d9488" },
    { name: "person.staff_profile.employment_type", type: "multiple", multiple: employmentTypeOptions, label: "نوع اشتغال", Icon: FiBriefcase, color: "#2563eb" },
    { name: "person.staff_profile.employment_status", type: "multiple", multiple: employmentStatusOptions, label: "وضعیت اشتغال", Icon: FiActivity, color: "#16a34a" },
    { name: "person.staff_profile.job_title", type: "text", label: "عنوان شغلی", Icon: FiUserCheck, color: "#9333ea" },
    { name: "person.staff_profile.card_number", type: "number", label: "شماره کارت", Icon: FiCreditCard, color: "#d97706" },
    { name: "person.staff_profile.sheba_number", type: "number", label: "شماره شبا", Icon: FiCreditCard, color: "#0891b2" },
    { name: "person.staff_profile.hire_date", type: "date", label: "تاریخ استخدام", Icon: FiCalendar, color: "#0d9488" },
    { name: "specialties", type: "list", displayKey: "name", label: "مهارت ها", Icon: FiTool, color: "#9333ea" },
    { name: "roles", type: "list", displayKey: "title", label: "نقش ها", Icon: FiShield, color: "#dc2626" },
];

const editFields = [
    { name: "avatar", path: "files.0.url", type: "file", label: "", placeholder: "", moreClasses: "" },
    { name: "username", path: "username", type: "text", label: "نام کاربری", placeholder: "name1234", moreClasses: "direction-ltr" },
    { name: "national_code", path: "national_code", type: "text", label: "کد ملی", placeholder: "3060000000", moreClasses: "direction-ltr letter-spacing-3" },
    { name: "phone", path: "phone", type: "text", label: "شماره تلفن", placeholder: "09000000000", moreClasses: "direction-ltr letter-spacing-3" },
    { name: "email", path: "email", type: "email", label: "ایمیل", placeholder: "name@example.com", moreClasses: "direction-ltr" },
    { name: "first_name", path: "person.first_name", type: "text", label: "نام کوچک", placeholder: "نام", moreClasses: "" },
    { name: "last_name", path: "person.last_name", type: "text", label: "نام خانوادگی", placeholder: "نام خانوادگی", moreClasses: "" },
    { name: "father_name", path: "person.father_name", type: "text", label: "نام پدر", placeholder: "نام پدر", moreClasses: "" },
    { name: "birth_date", path: "person.birth_date", type: "date", label: "تاریخ تولد", placeholder: "انتخاب تاریخ تولد", moreClasses: "" },
    { name: "gender", path: "person.gender", type: "list", label: "جنسیت", placeholder: "جنسیت", moreClasses: "", list: genderOptions },
    { name: "address", path: "person.address", type: "text", label: "آدرس", placeholder: "کرمان، ...", moreClasses: "" },
    { name: "bio", path: "person.bio", type: "text", label: "بیو", placeholder: "درباره شما", moreClasses: "" },
    { name: "field_of_study", path: "person.field_of_study", type: "text", label: "رشته تحصیلی", placeholder: "رشته آخرین سطح تحصیلی", moreClasses: "" },
    { name: "education_level", path: "person.education_level", type: "list", label: "مقطع تحصیلی", placeholder: "آخرین سطح تحصیلات", moreClasses: "", list: educationLevelOptions },
    { name: "referral_source", path: "person.referral_source", type: "list", label: "طریقه آشنایی", placeholder: "روش آشنا شدن با مجموعه فناوران فردا", moreClasses: "", list: referralSourceOptions },

    { name: "job_title", path: "person.staff_profile.job_title", type: "text", label: "عنوان شغلی", placeholder: "برنامه نویس", moreClasses: "" },
    { name: "card_number", path: "person.staff_profile.card_number", type: "text", label: "شماره کارت", placeholder: "0000000000000000", moreClasses: "" },
    { name: "sheba_number", path: "person.staff_profile.sheba_number", type: "text", label: "شماره شبا", placeholder: "000000000000000000000000", moreClasses: "" },

    { name: "parent_phone", path: "person.student_profile.parent_phone", type: "text", label: "شماره تلفن پدر", placeholder: "09000000000", moreClasses: "direction-ltr letter-spacing-3" },
];

const initialEditForm = Object.fromEntries(
    editFields.map(item => [
        item.name,
        item.type === "file" ? null : "",
    ])
);
function ProfilePage() {
    const [viewOrEdit, setViewOrEdit] = useState('view');
    const [editForm, setEditForm] = useState(initialEditForm);
    const { user, refetch } = useGetUser();
    const editChangeHandler = FormChangeHandler(setEditForm);
    
    let isUser = user.roles.some(i => i.name == 'student');

    const { mutate } = useMutation({
        mutationFn: editUser,
        onSuccess: () => {
            refetch();
            setViewOrEdit('view');
        },
        onError: () => toast.error('ویرایش اطلاعات با مشکل مواجه شد', { id: 'editError' }),
        meta: { skipGlobalError: true },
    });

    useEffect(() => {
        if (!!user)
            setPrevData();
    }, [user]);

    const formHandler = e => {
        e.preventDefault();

        const { avatar, ...studentData } = editForm;

        const formData = new FormData();
        formData.append("data", JSON.stringify(studentData));

        if (avatar)
            formData.append("avatar", avatar);

        mutate({ id: user.id, data: formData });
    }

    const setPrevData = () => {
        setEditForm(prev => {
            const newData = {};

            Object.keys(prev).forEach(key => {
                const field = editFields.find(i => i.name == key);
                if (field.type === "file")
                    newData[key] = null;
                else
                    newData[key] = getValue(user, field.path) || '';
            });

            return newData;
        });
    }

    return (
        <div className="admin-page-container mt-4 mb-5">
            <HeadingSection
                title="پروفایل"
                subTitle="مشاهده و ویرایش اطلاعات کاربری"
                Icon={FiUser}
                buttons={[{ text: viewOrEdit == 'view' ? 'ویرایش' : 'نمایش', Icon: viewOrEdit == 'view' ? FiEdit2 : FiEye, isActive: true, onClick: () => setViewOrEdit(prev => prev == 'view' ? 'edit' : 'view') }]}
            />

            {viewOrEdit == 'view' ? (
                <div className="details-cards-grid">
                    {detailsInformation?.map((item, index) => {
                        let value = getValue(user, item.name);
                        if (value === undefined) return

                        switch (item.type) {
                            case "mainImage":
                                if (!value) return;
                                value = <img height='60px' src={value} />
                                break;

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
                            <div key={index} className="detail-card" style={item.type == 'mainImage' ? { gridColumn: '1 / -1' } : {}}>
                                <div className="detail-icon-wrap icon-indigo">
                                    {<item.Icon fontSize="18px" color={item.color} />}
                                </div>
                                <div className="detail-text-wrap">
                                    <span>{item.label}</span>
                                    <span className="detail-value direction-rtl">{value || 'ثبت نشده'}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            ) : (
                <form onSubmit={formHandler} className="px-md-5">
                    <div className="modal-form-grid">

                        {editFields.map(item => {
                            if (isUser && ['job_title', 'card_number', 'sheba_number'].includes(item.name)) return null
                            else if (!isUser && item.name == 'parent_phone') return null
                            return (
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
                            )
                        })}

                    </div>

                    <div className="d-flex">
                        <button type="button" className="admin-btn-secondary m-1" onClick={() => {
                            setPrevData();
                            setViewOrEdit('view');
                        }}>
                            انصراف
                        </button>
                        <button type="submit" className="admin-btn-primary save-password-btn m-1">
                            ذخیره تغییرات
                        </button>
                    </div>
                </form>
            )}
        </div>
    )
}

export default ProfilePage