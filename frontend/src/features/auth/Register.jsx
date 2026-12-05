import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import toast from 'react-hot-toast';

import { educationLevelOptions, genderOptions, referralSourceOptions } from "constants/enums";
import { registerStudent } from 'services/user';
import FormInput from 'components/forms/FormInput';
import { FormChangeHandler, areRequiredFieldsFilled } from 'utils/form';

export const registerStudentFields = [
    { name: "avatar", type: "file", label: "", placeholder: "", moreClasses: "" },
    { name: "username", type: "text", label: "نام کاربری", placeholder: "name1234", moreClasses: "direction-ltr" },
    { name: "national_code", type: "text", label: "کد ملی", placeholder: "3060000000", moreClasses: "letter-spacing-3 direction-ltr" },
    { name: "phone", type: "text", label: "شماره تلفن", placeholder: "09000000000", moreClasses: "letter-spacing-3 direction-ltr" },
    { name: "email", type: "email", label: "ایمیل", placeholder: "name@example.com", moreClasses: "direction-ltr" },
    { name: "password", type: "password", label: "رمز عبور", placeholder: "••••••••", moreClasses: "letter-spacing-3 direction-ltr" },
    { name: "first_name", type: "text", label: "نام کوچک", placeholder: "نام", moreClasses: "" },
    { name: "last_name", type: "text", label: "نام خانوادگی", placeholder: "نام خانوادگی", moreClasses: "" },
    { name: "birth_date", type: "date", label: "تاریخ تولد", placeholder: "انتخاب تاریخ تولد", moreClasses: "" },
    { name: "gender", type: "list", label: "جنسیت", placeholder: "جنسیت", moreClasses: "", list: genderOptions },
    { name: "father_name", type: "text", label: "نام پدر", placeholder: "نام پدر", moreClasses: "" },
    { name: "parent_phone", type: "text", label: "شماره تلفن پدر", placeholder: "09000000000", moreClasses: "letter-spacing-3 direction-ltr" },
    { name: "address", type: "text", label: "آدرس محل زندگی", placeholder: "کرمان، ...", moreClasses: "" },
    { name: "bio", type: "text", label: "بیو", placeholder: "درباره شما", moreClasses: "" },
    { name: "field_of_study", type: "text", label: "رشته تحصیلی", placeholder: "رشته آخرین سطح تحصیلی", moreClasses: "" },
    { name: "education_level", type: "list", label: "آخرین سطح تحصیلات", placeholder: "آخرین سطح تحصیلات", moreClasses: "", list: educationLevelOptions },
    { name: "referral_source", type: "list", label: "روش آشنا شدن با مجموعه فناوران فردا", placeholder: "روش آشنا شدن", moreClasses: "", list: referralSourceOptions },
];

const initialForm = {
    avatar: null,
    username: '',
    national_code: '',
    phone: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    father_name: '',
    birth_date: '',
    gender: '',
    address: '',
    bio: '',
    field_of_study: '',
    education_level: '',
    referral_source: '',
    parent_phone: '',
}

const requiredFields = [
    'national_code',
    'phone',
    'password',
    'first_name',
    'last_name',
    'father_name',
    'birth_date',
    'gender',
    'address',
    'education_level',
    'referral_source',
    'parent_phone',
];

function Register({ refetch }) {
    const [form, setForm] = useState(initialForm);
    const changeHandler = FormChangeHandler(setForm);
    const queryClient = useQueryClient();

    const { mutate } = useMutation({
        mutationFn: registerStudent,
        onSuccess: () => {
            refetch();
            queryClient.invalidateQueries({
                queryKey: ['currentUser']
            });
        },
        onError: e => console.error(e.data),
    })

    const formHandler = e => {
        e.preventDefault();

        if (!areRequiredFieldsFilled(form, requiredFields)) {
            toast.error("لطفا فیلد ها را پر کنید", { id: 'CheckFieldsComplete' });
            return
        };

        const { avatar, ...studentData } = form;

        const formData = new FormData();
        formData.append("data", JSON.stringify(studentData));

        if (avatar)
            formData.append("avatar", avatar);

        mutate(formData);
    }

    return (
        <div className="panels">
            <div className="panel mt-4">
                <p className="card-subtitle">جهت ثبت نام لطفا با دقت اطلاعات خود را وارد کنید</p>
                <form onSubmit={formHandler} className='mt-4'>

                    {registerStudentFields.map(item => (
                        <div key={item.name}>
                            <FormInput
                                label={item.label}
                                type={item.type}
                                name={item.name}
                                value={form[item.name]}
                                changeHandler={changeHandler}
                                moreClasses={item.moreClasses}
                                placeholder={item.placeholder}
                                list={item.list}
                            />
                        </div>
                    ))}

                    <Button type="submit" className="btn-main">
                        ثبت نام
                    </Button>

                    <Link to="/" className="link-back-home">
                        بازگشت به صفحه اصلی
                    </Link>
                </form>
            </div>
        </div>
    )
}

export default Register