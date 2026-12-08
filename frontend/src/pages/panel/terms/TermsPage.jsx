import { useState } from 'react';
import { FiUsers, FiUserCheck, FiBookOpen, FiTrash2, FiCalendar, FiCreditCard, FiPower, FiImage, FiAlignRight, FiClock, FiFileText, FiBook, FiLayers, FiHelpCircle, FiDollarSign, FiEdit3 } from "react-icons/fi";
import { MdCategory } from 'react-icons/md';

import { getCourses } from 'services/course';
import { createTerm, deleteTerm, editTerm, getTerms } from 'services/term';
import { useLookupListQuery, useTableMutation, useTableQuery } from 'hooks/useAppQuery';
import { formatGregorianToJalaliDate } from 'utils/date';
import { formatNumber } from 'utils/number';
import HeadingSection from 'components/common/panel/HeadingSection';
import StatsOverview from 'components/common/panel/StatsOverview';
import TableFilters from 'components/common/panel/TableFilters';
import Table from 'components/common/panel/Table';
import '../styles/panel.css';


const detailsInformation = [
    { name: "title", type: "text", label: "عنوان ترم", Icon: FiBookOpen, color: "#4f46e5" },
    { name: "term_number", type: "number", label: "شماره ترم", Icon: FiLayers, color: "#2563eb" },
    { name: "short_description", type: "text", label: "توضیحات کوتاه", Icon: FiAlignRight, color: "#0891b2" },
    { name: "long_description", type: "text", label: "توضیحات کامل", Icon: FiFileText, color: "#7c3aed" },
    { name: "prerequisites", type: "text", label: "پیش‌نیازهای ترم", Icon: FiBook, color: "#d97706" },
    { name: "duration_hours", type: "number", label: "مدت زمان (ساعت)", Icon: FiClock, color: "#0284c7" },
    { name: "sessions_count", type: "number", label: "تعداد جلسات", Icon: FiCalendar, color: "#0d9488" },
    { name: "questions_count", type: "number", label: "تعداد پرسش‌ها", Icon: FiHelpCircle, color: "#9333ea" },
    { name: "tuition", type: "number", label: "شهریه ترم", Icon: FiDollarSign, color: "#16a34a" },
    { name: "is_active", type: "boolean", trueText: "فعال", falseText: "غیرفعال", label: "وضعیت ترم", Icon: FiPower, color: "#0d9488" },
    { name: "files.0.url", type: "mainImage", label: "تصویر ترم", Icon: FiImage, color: "#db2777" },
    { name: "created_at", type: "date", label: "تاریخ ایجاد", Icon: FiCalendar, color: "#64748b" },
    { name: "updated_at", type: "date", label: "آخرین ویرایش", Icon: FiEdit3, color: "#6366f1" },
    { name: "deleted_at", type: "date", label: "تاریخ حذف", Icon: FiTrash2, color: "#dc2626" },
];

const isActiveOptions = [
    { value: true, label: "فعال" },
    { value: false, label: "غیرفعال" }
];

const editTermFields = [
    { name: "images", path: "files.0.url", type: "file", isMultipleImage: true, label: "تصویر ترم", placeholder: "انتخاب تصویر ترم", moreClasses: "" },
    { name: "title", path: "title", type: "text", label: "عنوان ترم", placeholder: "مثلاً ترم مقدماتی", moreClasses: "" },
    { name: "short_description", path: "short_description", type: "text", label: "توضیحات کوتاه", placeholder: "توضیح مختصری درباره ترم", moreClasses: "" },
    { name: "long_description", path: "long_description", type: "textarea", label: "توضیحات کامل", placeholder: "توضیحات کامل ترم را وارد کنید", moreClasses: "" },
    { name: "prerequisites", path: "prerequisites", type: "text", label: "پیش‌نیازهای ترم", placeholder: "پیش‌نیازهای مورد نیاز برای این ترم", moreClasses: "" },
    { name: "tuition", path: "tuition", type: "text", label: "شهریه ترم", placeholder: "مبلغ شهریه را وارد کنید", moreClasses: "" },
    { name: "is_active", path: "is_active", type: "list", label: "وضعیت ترم", placeholder: "انتخاب وضعیت ترم", moreClasses: "", list: isActiveOptions },
];

const statsOverviewItems = [
    { title: "کل هنرجویان", value: "10", unit: "نفر", Icon: FiUsers, color: "#3b82f6" },
    { title: "هنرجویان فعال", value: "8", unit: "نفر", Icon: FiUserCheck, color: "#10b981" },
    { title: "پرداخت‌های ناقص", value: "2", unit: "مورد", Icon: FiCreditCard, color: "#f59e0b" },
    { title: "دوره‌های در حال برگزاری", value: "4", unit: "دوره", Icon: FiBookOpen, color: "#8b5cf6" },
];

const tableColumns = [
    { key: 'files.0.url', title: "عکس", type: 'image', order: 1, priority: 3, fallback: row => row.title?.[0] || '؟', alt: row => row.title?.[0] || '—' },
    { key: 'title', title: "نام", type: "text", order: 2, priority: 1 },
    { key: "term_number", title: "شماره ترم", type: 'number', order: 3, priority: 2, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
    { key: "sessions_count", title: "تعداد جلسات", type: "number", order: 4, priority: 4, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
    { key: "duration_hours", title: "مجموع ساعات", type: "number", order: 5, priority: 4, format: value => formatNumber(value, { locale: "fa-IR", useGrouping: true }) },
    { key: "tuition", title: "شهریه", type: "number", order: 6, priority: 3, format: value => formatNumber(value, { locale: "fa-IR", useGrouping: true }) },
    { key: "questions_count", title: "تعداد پرسش ها", type: "number", order: 7, priority: 5, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
    { key: "is_active", title: "وضعیت ترم", type: "boolean", order: 8, priority: 1, trueText: 'فعال', falseText: 'غیر فعال' },
    { key: "created_at", title: "تاریخ ایجاد", type: "date", order: 9, priority: 2, format: value => formatGregorianToJalaliDate(value, 'date') },
];

function TermsPage() {
    const { data: coursesData } = useLookupListQuery(getCourses, 'getCourses', 'courses', 'title');

    const initialFilterForm = { search: '', sort: 'newest', is_active: true, page: 1, course_id: coursesData?.[0]?.value ?? '' };
    const [filterForm, setFilterForm] = useState(initialFilterForm);

    const { course_id, ...filters } = filterForm;
    const courseId = course_id || coursesData?.[0]?.value;

    const { data: TermsData, isLoading, isFetching } = useTableQuery(getTerms, 'getTerms', filters, { course_id: courseId }, { enabled: !!courseId });
    const { mutate: deleteTermMutate } = useTableMutation(deleteTerm, 'getTerms');
    const { mutate: editTermMutate } = useTableMutation(editTerm, 'getTerms');
    const { mutate: createTermMutate } = useTableMutation(createTerm, 'getTerms');

    const createTermFields = [
        { name: "images", type: "file", label: "تصویر ترم", isMultipleImage: true, placeholder: "انتخاب تصویر ترم", moreClasses: "" },
        { name: "title", type: "text", label: "عنوان ترم", placeholder: "مثلاً ترم مقدماتی", moreClasses: "" },
        { name: "short_description", type: "text", label: "توضیحات کوتاه", placeholder: "توضیح مختصری درباره ترم", moreClasses: "" },
        { name: "long_description", type: "textarea", label: "توضیحات کامل", placeholder: "توضیحات کامل ترم را وارد کنید", moreClasses: "" },
        { name: "prerequisites", type: "text", label: "پیش‌نیازهای ترم", placeholder: "پیش‌نیازهای مورد نیاز برای این ترم", moreClasses: "" },
        { name: "tuition", type: "text", label: "شهریه ترم", placeholder: "مبلغ شهریه را وارد کنید", moreClasses: "" },
        { name: "is_active", type: "list", label: "وضعیت ترم", placeholder: "انتخاب وضعیت ترم", moreClasses: "", list: isActiveOptions },
        { name: "course_id", type: "list", isUrlParam: true, label: "دوره", placeholder: "انتخاب دوره", moreClasses: "", list: coursesData },
    ];

    const tableFilters = [
        { name: "search", label: "جستجو", placeholder: "نام، کدملی، شماره تلفن، نام کاربری", type: "text" },
        { name: "sort", label: "مرتب سازی", type: "list", options: [{ value: "newest", label: "جدید ترین" }, { value: "oldest", label: "قدیمی ترین" }] },
        { name: "is_active", label: "وضعیت ترم", type: "list", options: [{ value: false, label: "غیر فعال" }, { value: true, label: "فعال" }] },
        { name: "course_id", label: "دوره", type: "list", options: coursesData },
        { name: "page", label: "صفحه", placeholder: "1", type: "number" },
    ];

    return (
        <div className="admin-page-container mt-4 mb-5 px-0 px-md-3 px-xl-5 px-0 px-md-3 px-xl-5">

            <HeadingSection
                title="مدیریت ترم ها"
                subTitle="مشاهده و ویرایش اطلاعات ترم ها"
                Icon={MdCategory}
            />

            <StatsOverview items={statsOverviewItems} />

            <TableFilters
                filters={tableFilters}
                filterForm={filterForm}
                setFilterForm={setFilterForm}
                initialFilterForm={initialFilterForm}
            />

            <Table
                data={TermsData?.terms}
                columns={tableColumns}
                showActions={true}
                actions={['edit', 'delete']}
                emptyMessage="هیچ ترمی با مشخصات وارد شده یافت نشد."
                primaryField="title"

                isLoading={isLoading}
                isFetching={isFetching}

                editList={editTermFields}
                onEdit={editTermMutate}

                detailsList={detailsInformation}
                onDelete={deleteTermMutate}

                createList={createTermFields}
                onCreate={createTermMutate}
            />

        </div>
    )
}

export default TermsPage