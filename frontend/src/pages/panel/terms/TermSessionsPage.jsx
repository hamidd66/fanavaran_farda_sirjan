import { useState } from 'react';
import { FiUsers, FiUserCheck, FiBookOpen, FiTrash2, FiCalendar, FiCreditCard, FiPower, FiAlignRight, FiClock, FiLayers, FiEdit3, FiClipboard, FiEye, FiFolder } from "react-icons/fi";
import { MdCategory } from 'react-icons/md';

import { getTerms } from 'services/term';
import { getCourses } from 'services/course';
import { createTermSession, deleteTermSession, editTermSession, getTermSessions } from 'services/termSession';
import { sessionType, sessionTypeOptions } from 'constants/enums';
import { useLookupListQuery, useTableMutation, useTableQuery } from 'hooks/useAppQuery';
import { formatGregorianToJalaliDate } from 'utils/date';
import { formatDuration, formatNumber } from 'utils/number';
import HeadingSection from 'components/common/panel/HeadingSection';
import StatsOverview from 'components/common/panel/StatsOverview';
import TableFilters from 'components/common/panel/TableFilters';
import Table from 'components/common/panel/Table';
import '../styles/panel.css';


const detailsInformation = [
    { name: "title", type: "text", label: "عنوان جلسه", Icon: FiBookOpen, color: "#4f46e5" },
    { name: "session_number", type: "number", label: "شماره جلسه", Icon: FiLayers, color: "#2563eb" },
    { name: "session_type", type: "multiple", multiple: sessionTypeOptions, label: "نوع جلسه", Icon: FiClipboard, color: "#0891b2" },
    { name: "description", type: "text", label: "توضیحات جلسه", Icon: FiAlignRight, color: "#7c3aed" },
    { name: "estimated_duration", type: "number", label: "مدت زمان تقریبی", render: value => formatDuration(value), Icon: FiClock, color: "#0284c7" },
    { name: "contents_count", type: "number", label: "تعداد محتوای جلسه", Icon: FiFolder, color: "#9333ea" },
    { name: "is_free_preview", type: "boolean", trueText: "رایگان", falseText: "غیررایگان", label: "پیش‌نمایش رایگان", Icon: FiEye, color: "#16a34a" },
    { name: "is_active", type: "boolean", trueText: "فعال", falseText: "غیرفعال", label: "وضعیت جلسه", Icon: FiPower, color: "#0d9488" },
    { name: "created_at", type: "date", label: "تاریخ ایجاد", Icon: FiCalendar, color: "#64748b" },
    { name: "updated_at", type: "date", label: "آخرین ویرایش", Icon: FiEdit3, color: "#6366f1" },
    { name: "deleted_at", type: "date", label: "تاریخ حذف", Icon: FiTrash2, color: "#dc2626" },
];

const isActiveOptions = [
    { value: true, label: "فعال" },
    { value: false, label: "غیرفعال" }
];
const isFreePreviewOptions = [
    { value: true, label: "رایگان" },
    { value: false, label: "غیررایگان" }
];

const editSessionFields = [
    { name: "title", path: "title", type: "text", label: "عنوان جلسه", placeholder: "جلسه اول: آشنایی با مبانی", moreClasses: "" },
    { name: "session_type", path: "session_type", type: "list", label: "نوع جلسه", placeholder: "انتخاب نوع جلسه", moreClasses: "", list: sessionTypeOptions },
    { name: "description", path: "description", type: "textarea", label: "توضیحات جلسه", placeholder: "توضیحات مربوط به این جلسه را وارد کنید", moreClasses: "" },
    { name: "estimated_duration", path: "estimated_duration", type: "text", label: "مدت زمان تقریبی (دقیقه)", placeholder: "مدت زمان جلسه را وارد کنید", moreClasses: "" },
    { name: "is_free_preview", path: "is_free_preview", type: "list", label: "پیش‌نمایش رایگان", placeholder: "انتخاب وضعیت پیش‌نمایش", moreClasses: "", list: isFreePreviewOptions },
    { name: "is_active", path: "is_active", type: "list", label: "وضعیت جلسه", placeholder: "انتخاب وضعیت جلسه", moreClasses: "", list: isActiveOptions },
];

const statsOverviewItems = [
    { title: "کل هنرجویان", value: "10", unit: "نفر", Icon: FiUsers, color: "#3b82f6" },
    { title: "هنرجویان فعال", value: "8", unit: "نفر", Icon: FiUserCheck, color: "#10b981" },
    { title: "پرداخت‌های ناقص", value: "2", unit: "مورد", Icon: FiCreditCard, color: "#f59e0b" },
    { title: "دوره‌های در حال برگزاری", value: "4", unit: "دوره", Icon: FiBookOpen, color: "#8b5cf6" },
];

const tableColumns = [
    { key: 'title', title: "عنوان", type: "text", order: 1, priority: 1 },
    { key: "session_number", title: "شماره جلسه", type: 'number', order: 2, priority: 2, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
    { key: "session_type", title: "نوع جلسه", type: "number", order: 3, priority: 3, render: value => sessionType[value] },
    { key: "estimated_duration", title: "زمان جلسه", type: 'number', order: 4, priority: 3, format: value => formatDuration(value) },
    { key: "contents_count", title: "تعداد محتوا", type: "number", order: 5, priority: 4, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
    { key: "is_active", title: "وضعیت ترم", type: "boolean", order: 6, priority: 1, trueText: 'فعال', falseText: 'غیر فعال' },
    { key: "is_free_preview", title: "وضعیت نمایش", type: "boolean", order: 7, priority: 1, trueText: 'آزاد', falseText: 'محدود' },
    { key: "created_at", title: "تاریخ ایجاد", type: "date", order: 8, priority: 2, format: value => formatGregorianToJalaliDate(value, 'date') },
];

function TermSessionsPage() {
    const [createCourseId, setCreateCourseId] = useState();

    const initialFilterForm = { search: '', sort: 'newest', is_active: true, is_free_preview: false, page: 1, course_id: '', term_id: '' };
    const [filterForm, setFilterForm] = useState(initialFilterForm);
    const { course_id, term_id, ...filters } = filterForm;

    const { data: coursesData } = useLookupListQuery(getCourses, 'getCourses', 'courses', 'title');
    const courseId = course_id || coursesData?.[0]?.value;

    const { data: createTermsData } = useLookupListQuery(getTerms, 'getTerms', 'terms', 'title', { course_id: createCourseId }, { enabled: !!createCourseId });
    const { data: termsData } = useLookupListQuery(getTerms, 'getTerms', 'terms', 'title', { course_id: courseId }, { enabled: !!courseId });
    const termId = term_id || termsData?.[0]?.value;

    const { data: sessionsData, isLoading, isFetching } = useTableQuery(getTermSessions, 'getTermSessions', filters, { term_id: termId }, { enabled: !!termId });
    const { mutate: deleteSessionMutate } = useTableMutation(deleteTermSession, 'getTermSessions');
    const { mutate: editSessionMutate } = useTableMutation(editTermSession, 'getTermSessions');
    const { mutate: createSessionMutate } = useTableMutation(createTermSession, 'getTermSessions');

    const createSessionFields = [
        { name: "title", type: "text", label: "عنوان جلسه", placeholder: "جلسه اول: آشنایی با مبانی", moreClasses: "" },
        { name: "session_type", type: "list", label: "نوع جلسه", placeholder: "انتخاب نوع جلسه", moreClasses: "", list: sessionTypeOptions },
        { name: "description", type: "textarea", label: "توضیحات جلسه", placeholder: "توضیحات مربوط به این جلسه را وارد کنید", moreClasses: "" },
        { name: "estimated_duration", type: "text", label: "مدت زمان تقریبی (دقیقه)", placeholder: "مدت زمان جلسه را وارد کنید", moreClasses: "" },
        { name: "is_free_preview", type: "list", label: "پیش‌نمایش رایگان", placeholder: "انتخاب وضعیت پیش‌نمایش", moreClasses: "", list: isFreePreviewOptions },
        { name: "is_active", type: "list", label: "وضعیت جلسه", placeholder: "انتخاب وضعیت جلسه", moreClasses: "", list: isActiveOptions },
        { name: "course_id", type: "list", label: "دوره", placeholder: "انتخاب دوره", moreClasses: "", list: coursesData, changeHandler: (key, value) => setCreateCourseId(value) },
        { name: "term_id", type: "list", isUrlParam: true, label: "ترم", placeholder: "انتخاب ترم", moreClasses: "", list: createTermsData },
    ];

    const tableFilters = [
        { name: "search", label: "جستجو", placeholder: "عنوان یا توضیحات", type: "text" },
        { name: "sort", label: "مرتب سازی", type: "list", options: [{ value: "newest", label: "جدید ترین" }, { value: "oldest", label: "قدیمی ترین" }, { value: "session_number_asc", label: "ترتیب نزولی" }, { value: "session_number_desc", label: "ترتیب صعودی" }] },
        { name: "is_active", label: "وضعیت جلسه", type: "list", options: [{ value: false, label: "غیر فعال" }, { value: true, label: "فعال" }] },
        { name: "is_free_preview", label: "وضعیت نمایش", type: "list", options: [{ value: false, label: "محدود" }, { value: true, label: "آزاد" }] },
        { name: "course_id", label: "دوره", type: "list", options: coursesData },
        { name: "term_id", label: "ترم", type: "list", options: termsData },
        { name: "page", label: "صفحه", placeholder: "1", type: "number" },
    ];

    return (
        <div className="admin-page-container mt-4 mb-5 px-0 px-md-3 px-xl-5 px-0 px-md-3 px-xl-5">

            <HeadingSection
                title="مدیریت جلسات ترم"
                subTitle="مشاهده و ویرایش اطلاعات جلسات"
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
                data={sessionsData?.sessions}
                columns={tableColumns}
                showActions={true}
                actions={['edit', 'delete']}
                emptyMessage="هیچ جلسه ای با مشخصات وارد شده یافت نشد."
                primaryField="title"

                isLoading={isLoading}
                isFetching={isFetching}

                editList={editSessionFields}
                onEdit={editSessionMutate}

                detailsList={detailsInformation}
                onDelete={deleteSessionMutate}

                createList={createSessionFields}
                onCreate={createSessionMutate}
            />

        </div>
    )
}

export default TermSessionsPage