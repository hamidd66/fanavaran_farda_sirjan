import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FiUsers, FiUser, FiUserCheck, FiBookOpen, FiTrash2, FiCalendar, FiPhone, FiMail, FiMapPin, FiCreditCard, FiLogIn, FiPower, FiImage, FiClipboard, FiBook, FiBookmark, FiShare2, FiActivity, FiHeart, FiTool, FiShield, FiBriefcase } from "react-icons/fi";

import { educationLevelOptions, employmentStatusOptions, employmentTypeOptions, genderOptions, referralSourceOptions } from "constants/enums";
import { createTeacher, deleteUser, editUser, getTeachers } from "services/user";
import { formatNumber } from "utils/number";
import { formatGregorianToJalaliDate } from "utils/date";
import useDebounce from "hooks/useDebounce";
import Table from "components/common/panel/Table";
import HeadingSection from "components/common/panel/HeadingSection";
import StatsOverview from "components/common/panel/StatsOverview";
import TableFilters from "components/common/panel/TableFilters";
import '../styles/panel.css';


const detailsInformation = [
    { name: "created_at", type: "date", label: "تاریخ ثبت نام", Icon: FiCalendar, color: "#4f46e5" },
    { name: "deleted_at", type: "date", label: "تاریخ حذف", Icon: FiTrash2, color: "#d97706" },
    { name: "last_login", type: "date", label: "آخرین ورود", Icon: FiLogIn, color: "#0d9488" },
    { name: "is_active", type: "boolean", trueText: "فعال", falseText: "مسدود", label: "وضعیت مسدودیت حساب", Icon: FiPower, color: "#16a34a" },
    { name: "national_code", type: "number", label: "کد ملی", Icon: FiCreditCard, color: "#7c3aed" },
    { name: "username", type: "text", label: "نام کاربری", Icon: FiUser, color: "#2563eb" },
    { name: "email", type: "text", label: "ایمیل", Icon: FiMail, color: "#0891b2" },
    { name: "phone", type: "number", label: "شماره تلفن", Icon: FiPhone, color: "#0d9488" },
    { name: "files.0.url", type: "mainImage", label: "عکس پروفایل", Icon: FiImage, color: "#db2777" },
    { name: "person.first_name", type: "text", label: "نام کوچک", Icon: FiUser, color: "#2563eb" },
    { name: "person.last_name", type: "text", label: "نام خانوادگی", Icon: FiUsers, color: "#4f46e5" },
    { name: "person.father_name", type: "text", label: "نام پدر", Icon: FiUsers, color: "#6366f1" },
    { name: "person.birth_date", type: "date", label: "تاریخ تولد", Icon: FiHeart, color: "#db2777" },
    { name: "person.gender", type: "multiple", multiple: genderOptions, label: "جنسیت", Icon: FiUser, color: "#9333ea" },
    { name: "person.address", type: "text", label: "آدرس محل زندگی", Icon: FiMapPin, color: "#ea580c" },
    { name: "person.admin_note", type: "text", label: "توضیحات اختصاصی", Icon: FiClipboard, color: "#d97706" },
    { name: "person.bio", type: "text", label: "بیو", Icon: FiBookOpen, color: "#0891b2" },
    { name: "person.education_level", type: "multiple", multiple: educationLevelOptions, label: "مقطع تحصیلی", Icon: FiBook, color: "#4f46e5" },
    { name: "person.field_of_study", type: "text", label: "رشته تحصیلی", Icon: FiBookmark, color: "#0891b2" },
    { name: "person.referral_source", type: "multiple", multiple: referralSourceOptions, label: "طریقه آشنایی", Icon: FiShare2, color: "#d97706" },
    { name: "person.staff_profile.employment_type", type: "multiple", multiple: employmentTypeOptions, label: "نوع اشتغال", Icon: FiBriefcase, color: "#2563eb" },
    { name: "person.staff_profile.employment_status", type: "multiple", multiple: employmentStatusOptions, label: "وضعیت اشتغال", Icon: FiActivity, color: "#16a34a" },
    { name: "person.staff_profile.job_title", type: "text", label: "عنوان شغلی", Icon: FiUserCheck, color: "#9333ea" },
    { name: "person.staff_profile.card_number", type: "number", label: "شماره کارت", Icon: FiCreditCard, color: "#d97706" },
    { name: "person.staff_profile.sheba_number", type: "number", label: "شماره شبا", Icon: FiCreditCard, color: "#0891b2" },
    { name: "person.staff_profile.hire_date", type: "date", label: "تاریخ استخدام", Icon: FiCalendar, color: "#0d9488" },
    { name: "specialties", type: "list", displayKey: "name", label: "مهارت ها", Icon: FiTool, color: "#9333ea" },
    { name: "roles", type: "list", displayKey: "title", label: "نقش ها", Icon: FiShield, color: "#dc2626" },
];

const editTeacherFields = [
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
    { name: "admin_note", path: "person.admin_note", type: "text", label: "توضیحات اختصاصی", placeholder: "فقط برای شما قابل نمایش است", moreClasses: "" },
    { name: "bio", path: "person.bio", type: "text", label: "بیو", placeholder: "درباره شما", moreClasses: "" },
    { name: "field_of_study", path: "person.field_of_study", type: "text", label: "رشته تحصیلی", placeholder: "رشته آخرین سطح تحصیلی", moreClasses: "" },
    { name: "education_level", path: "person.education_level", type: "list", label: "مقطع تحصیلی", placeholder: "آخرین سطح تحصیلات", moreClasses: "", list: educationLevelOptions },
    { name: "referral_source", path: "person.referral_source", type: "list", label: "طریقه آشنایی", placeholder: "روش آشنا شدن با مجموعه فناوران فردا", moreClasses: "", list: referralSourceOptions },
    { name: "employment_type", path: "person.staff_profile.employment_type", type: "list", label: "نوع اشتغال", placeholder: "نوع همکاری", moreClasses: "", list: employmentTypeOptions },
    { name: "job_title", path: "person.staff_profile.job_title", type: "text", label: "عنوان شغلی", placeholder: "برنامه نویس", moreClasses: "" },
    { name: "card_number", path: "person.staff_profile.card_number", type: "text", label: "شماره کارت", placeholder: "0000000000000000", moreClasses: "" },
    { name: "sheba_number", path: "person.staff_profile.sheba_number", type: "text", label: "شماره شبا", placeholder: "000000000000000000000000", moreClasses: "" },
    { name: "hire_date", path: "person.staff_profile.hire_date", type: "date", label: "تاریخ شروع به همکاری", placeholder: "انتخاب تاریخ شروع همکاری", moreClasses: "" },
];

const createTeacherFields = [
    { name: "avatar", type: "file", label: "", placeholder: "", moreClasses: "" },
    { name: "username", type: "text", label: "نام کاربری", placeholder: "name1234", moreClasses: "direction-ltr" },
    { name: "national_code", type: "text", label: "کد ملی", placeholder: "3060000000", moreClasses: "direction-ltr letter-spacing-3" },
    { name: "phone", type: "text", label: "شماره تلفن", placeholder: "09000000000", moreClasses: "direction-ltr letter-spacing-3" },
    { name: "email", type: "email", label: "ایمیل", placeholder: "name@example.com", moreClasses: "direction-ltr" },
    { name: "password", type: "password", label: "رمز عبور", placeholder: "••••••••", moreClasses: "letter-spacing-3 direction-ltr" },
    { name: "first_name", type: "text", label: "نام کوچک", placeholder: "نام", moreClasses: "" },
    { name: "last_name", type: "text", label: "نام خانوادگی", placeholder: "نام خانوادگی", moreClasses: "" },
    { name: "father_name", type: "text", label: "نام پدر", placeholder: "نام پدر", moreClasses: "" },
    { name: "birth_date", type: "date", label: "تاریخ تولد", placeholder: "انتخاب تاریخ تولد", moreClasses: "" },
    { name: "gender", type: "list", label: "جنسیت", placeholder: "جنسیت", moreClasses: "", list: genderOptions },
    { name: "address", type: "text", label: "آدرس", placeholder: "کرمان، ...", moreClasses: "" },
    { name: "admin_note", type: "text", label: "توضیحات اختصاصی", placeholder: "فقط برای شما قابل نمایش است", moreClasses: "" },
    { name: "bio", type: "text", label: "بیو", placeholder: "درباره شما", moreClasses: "" },
    { name: "field_of_study", type: "text", label: "رشته تحصیلی", placeholder: "رشته آخرین سطح تحصیلی", moreClasses: "" },
    { name: "education_level", type: "list", label: "مقطع تحصیلی", placeholder: "آخرین سطح تحصیلات", moreClasses: "", list: educationLevelOptions },
    { name: "referral_source", type: "list", label: "طریقه آشنایی", placeholder: "روش آشنا شدن با مجموعه فناوران فردا", moreClasses: "", list: referralSourceOptions },
    { name: "employment_type", type: "list", label: "نوع اشتغال", placeholder: "نوع همکاری", moreClasses: "", list: employmentTypeOptions },
    { name: "job_title", type: "text", label: "عنوان شغلی", placeholder: "برنامه نویس", moreClasses: "" },
    { name: "card_number", type: "text", label: "شماره کارت", placeholder: "0000000000000000", moreClasses: "" },
    { name: "sheba_number", type: "text", label: "شماره شبا", placeholder: "000000000000000000000000", moreClasses: "" },
    { name: "hire_date", type: "date", label: "تاریخ شروع به همکاری", placeholder: "انتخاب تاریخ شروع همکاری", moreClasses: "" },
];

const statsOverviewItems = [
    { title: "کل هنرجویان", value: "10", unit: "نفر", Icon: FiUsers, color: "#3b82f6" },
    { title: "هنرجویان فعال", value: "8", unit: "نفر", Icon: FiUserCheck, color: "#10b981" },
    { title: "پرداخت‌های ناقص", value: "2", unit: "مورد", Icon: FiCreditCard, color: "#f59e0b" },
    { title: "دوره‌های در حال برگزاری", value: "4", unit: "دوره", Icon: FiBookOpen, color: "#8b5cf6" },
];

const teachersTableColumns = [
    { key: 'files.0.url', title: "عکس", type: 'image', order: 1, priority: 3, fallback: row => row.person?.first_name?.[0] || '؟', alt: row => row.person?.first_name?.[0] || '—' },
    { key: 'name', title: "نام", type: "text", order: 2, priority: 1, render: (_, row) => `${row.person?.first_name ?? ''} ${row.person?.last_name ?? ''}`.trim() || '—' },
    { key: "national_code", title: "کد ملی", type: "number", order: 3, priority: 2, format: value => formatNumber(value, { locale: "fa-IR" }) },
    { key: "phone", title: "شماره تلفن", type: "number", order: 4, priority: 1, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }), },
    { key: "created_at", title: "تاریخ ثبت نام", type: "date", order: 5, priority: 2, format: value => formatGregorianToJalaliDate(value, 'date') },
];

const tableFilters = [
    { name: "search", label: "جستجو", placeholder: "نام، کدملی، شماره تلفن، نام کاربری", type: "text" },
    { name: "sort", label: "مرتب سازی", type: "list", options: [{ value: "newest", label: "جدید ترین" }, { value: "oldest", label: "قدیمی ترین" }] },
    { name: "is_active", label: "وضعیت مسدودی", type: "list", options: [{ value: true, label: "حساب های فعال" }, { value: false, label: "حساب های مسدود" }] },
    { name: "is_deleted", label: "وضعیت حذفی", type: "list", options: [{ value: false, label: "حساب های حذف نشده" }, { value: true, label: "حساب های حذف شده" }] },
    { name: "page", label: "صفحه", placeholder: "1", type: "number" },
];

const initialFilterForm = { search: '', sort: 'newest', is_active: true, is_deleted: false, page: 1 };

function TeachersManagementPage() {
    const [filterForm, setFilterForm] = useState(initialFilterForm);
    const debouncedSearch = useDebounce(filterForm.search, 400);
    const queryClient = useQueryClient();

    const { data: teachersData, isFetching, isLoading } = useQuery({
        queryKey: ['getTeachers', {
            ...filterForm,
            search: debouncedSearch
        }],
        queryFn: getTeachers,
        placeholderData: previousData => previousData,
    });

    const { mutate: deleteUserMutate } = useMutation({
        mutationFn: deleteUser,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getTeachers'] })
    });

    const { mutate: editUserMutate } = useMutation({
        mutationFn: editUser,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getTeachers'] })
    });

    const { mutate: createTeacherMutate } = useMutation({
        mutationFn: createTeacher,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getTeachers'] })
    });

    return (
        <div className="admin-page-container mt-4 mb-5 px-0 px-md-3 px-xl-5">

            <HeadingSection
                title="مدیریت اساتید"
                subTitle="مشاهده، ویرایش اطلاعات، سوابق تدریس و وضعیت اساتید"
                Icon={FiUsers}
            />

            <StatsOverview items={statsOverviewItems} />

            <TableFilters
                filters={tableFilters}
                filterForm={filterForm}
                setFilterForm={setFilterForm}
                initialFilterForm={initialFilterForm}
            />

            <Table
                data={teachersData?.users}
                columns={teachersTableColumns}
                showActions={!filterForm.is_deleted}
                actions={['edit', 'delete']}
                emptyMessage="هیچ مدرسی با مشخصات وارد شده یافت نشد."
                primaryField="person.full_name"

                isFetching={isFetching}
                isLoading={isLoading}

                editList={editTeacherFields}
                onEdit={editUserMutate}

                detailsList={detailsInformation}
                onDelete={deleteUserMutate}

                createList={createTeacherFields}
                onCreate={createTeacherMutate}
            />

        </div>
    );
}

export default TeachersManagementPage