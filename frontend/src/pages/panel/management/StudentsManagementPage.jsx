import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FiUsers, FiUser, FiUserCheck, FiBookOpen, FiTrash2, FiCalendar, FiPhone, FiMail, FiMapPin, FiCreditCard, FiLogIn, FiPower, FiImage, FiClipboard, FiBook, FiBookmark, FiShare2, FiActivity, FiPhoneCall, FiHeart, FiTool, FiShield } from "react-icons/fi";

import { formatGregorianToJalaliDate } from 'utils/date';
import { formatNumber } from 'utils/number';
import { deleteUser, getStudents, editUser, createStudent } from 'services/user';
import { educationLevelOptions, genderOptions, referralSourceOptions } from 'constants/enums';
import useDebounce from 'hooks/useDebounce';
import HeadingSection from 'components/common/panel/HeadingSection';
import StatsOverview from 'components/common/panel/StatsOverview';
import TableFilters from 'components/common/panel/TableFilters';
import Table from 'components/common/panel/Table';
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
    { name: "person.student_profile.educational_status", type: "text", label: "وضعیت تحصیلی", Icon: FiActivity, color: "#16a34a" },
    { name: "person.student_profile.parent_phone", type: "number", label: "شماره والدین", Icon: FiPhoneCall, color: "#0d9488" },
    { name: "specialties", type: "list", displayKey: "name", label: "مهارت ها", Icon: FiTool, color: "#9333ea" },
    { name: "roles", type: "list", displayKey: "title", label: "نقش ها", Icon: FiShield, color: "#dc2626" },
];

const editStudentFields = [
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
    { name: "parent_phone", path: "person.student_profile.parent_phone", type: "text", label: "شماره تلفن پدر", placeholder: "09000000000", moreClasses: "direction-ltr letter-spacing-3" },
];

const CreateStudentFields = [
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
    { name: "admin_note", type: "text", label: "توضیحات اختصاصی", placeholder: "فقط برای شما قابل نمایش است", moreClasses: "" },
    { name: "father_name", type: "text", label: "نام پدر", placeholder: "نام پدر", moreClasses: "" },
    { name: "parent_phone", type: "text", label: "شماره تلفن پدر", placeholder: "09000000000", moreClasses: "letter-spacing-3 direction-ltr" },
    { name: "address", type: "text", label: "آدرس محل زندگی", placeholder: "کرمان، ...", moreClasses: "" },
    { name: "bio", type: "text", label: "بیو", placeholder: "درباره شما", moreClasses: "" },
    { name: "field_of_study", type: "text", label: "رشته تحصیلی", placeholder: "رشته آخرین سطح تحصیلی", moreClasses: "" },
    { name: "education_level", type: "list", label: "آخرین سطح تحصیلات", placeholder: "آخرین سطح تحصیلات", moreClasses: "", list: educationLevelOptions },
    { name: "referral_source", type: "list", label: "روش آشنا شدن با مجموعه فناوران فردا", placeholder: "روش آشنا شدن", moreClasses: "", list: referralSourceOptions },
];

const statsOverviewItems = [
    { title: "کل هنرجویان", value: "10", unit: "نفر", Icon: FiUsers, color: "#3b82f6" },
    { title: "هنرجویان فعال", value: "8", unit: "نفر", Icon: FiUserCheck, color: "#10b981" },
    { title: "پرداخت‌های ناقص", value: "2", unit: "مورد", Icon: FiCreditCard, color: "#f59e0b" },
    { title: "دوره‌های در حال برگزاری", value: "4", unit: "دوره", Icon: FiBookOpen, color: "#8b5cf6" },
];

const studentTableColumns = [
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

function StudentManagementPage() {
    const [filterForm, setFilterForm] = useState(initialFilterForm);
    const debouncedSearch = useDebounce(filterForm.search, 400);
    const queryClient = useQueryClient();

    const { data: studentsData, isFetching, isLoading } = useQuery({
        queryKey: ['getStudents', {
            ...filterForm,
            search: debouncedSearch
        }],
        queryFn: getStudents,
        placeholderData: previousData => previousData,
    });

    const { mutate: deleteUserMutate } = useMutation({
        mutationFn: deleteUser,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getStudents'] })
    });

    const { mutate: editUserMutate } = useMutation({
        mutationFn: editUser,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getStudents'] })
    });

    const { mutate: createStudentMutate } = useMutation({
        mutationFn: createStudent,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getStudents'] })
    });

    return (
        <div className="admin-page-container mt-4 mb-5 px-0 px-md-3 px-xl-5">

            <HeadingSection
                title="مدیریت هنرجویان"
                subTitle="مشاهده، ویرایش اطلاعات، سوابق آموزشی و وضعیت ثبت‌نام هنرجویان"
                Icon={FiUsers}
                // buttons={[{ text: "افزودن هنرجو", Icon: FiUserPlus, isActive: true, onClick: () => setIsAddModalOpen(true) }]}
            />

            <StatsOverview items={statsOverviewItems} />

            <TableFilters
                filters={tableFilters}
                filterForm={filterForm}
                setFilterForm={setFilterForm}
                initialFilterForm={initialFilterForm}
            />

            <Table
                data={studentsData?.users}
                columns={studentTableColumns}
                showActions={!filterForm.is_deleted}
                actions={['edit', 'delete']}
                emptyMessage="هیچ هنرجویی با مشخصات وارد شده یافت نشد."
                primaryField="person.full_name"
                // rowStyle={student => ({ opacity: student.is_active ? 1 : 0.7 })}

                isFetching={isFetching}
                isLoading={isLoading}

                editList={editStudentFields}
                onEdit={editUserMutate}

                detailsList={detailsInformation}
                onDelete={deleteUserMutate}

                createList={CreateStudentFields}
                onCreate={createStudentMutate}
            />

        </div>
    );
}

export default StudentManagementPage