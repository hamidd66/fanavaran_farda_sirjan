import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FiUsers, FiUserCheck, FiBookOpen, FiTrash2, FiCalendar, FiCreditCard, FiPower, FiImage, FiFolder, FiLink, FiAlignRight, FiClock, FiList } from "react-icons/fi";
import { MdCategory } from 'react-icons/md';

import { createCourseCategory, deleteCourseCategory, editCourseCategory, getCourseCategory } from 'services/courseCategory';
import { formatGregorianToJalaliDate } from 'utils/date';
import { formatNumber } from 'utils/number';
import useDebounce from 'hooks/useDebounce';
import HeadingSection from 'components/common/panel/HeadingSection';
import StatsOverview from 'components/common/panel/StatsOverview';
import TableFilters from 'components/common/panel/TableFilters';
import Table from 'components/common/panel/Table';
import '../styles/panel.css';


const detailsInformation = [
    { name: "name", type: "text", label: "نام دسته‌بندی", Icon: FiFolder, color: "#4f46e5" },
    { name: "slug", type: "text", label: "نامک (Slug)", Icon: FiLink, color: "#0891b2" },
    { name: "description", type: "text", label: "توضیحات دسته‌بندی", Icon: FiAlignRight, color: "#7c3aed" },
    { name: "display_order", type: "number", label: "ترتیب نمایش", Icon: FiList, color: "#d97706" },
    { name: "is_active", type: "boolean", trueText: "فعال", falseText: "غیرفعال", label: "وضعیت دسته‌بندی", Icon: FiPower, color: "#16a34a" },
    { name: "courses_count", type: "number", label: "تعداد دوره‌ها", Icon: FiBookOpen, color: "#2563eb" },
    { name: "files.0.url", type: "mainImage", label: "تصویر دسته‌بندی", Icon: FiImage, color: "#db2777" },
    { name: "created_at", type: "date", label: "تاریخ ایجاد", Icon: FiCalendar, color: "#0d9488" },
    { name: "updated_at", type: "date", label: "آخرین ویرایش", Icon: FiClock, color: "#6366f1" },
    { name: "deleted_at", type: "date", label: "تاریخ حذف", Icon: FiTrash2, color: "#dc2626" }
];

const isActiveOptions = [
    { value: true, label: 'فعال' },
    { value: false, label: 'غیر فعال' }
]

const editCourseCategoryFields = [
    { name: "image", path: "files.0.url", type: "file", label: "تصویر دسته‌بندی", placeholder: "انتخاب تصویر دسته‌بندی", moreClasses: "" },
    { name: "name", path: "name", type: "text", label: "نام دسته‌بندی", placeholder: "بک‌اند", moreClasses: "" },
    { name: "slug", path: "slug", type: "text", label: "نامک دسته‌بندی (slug)", placeholder: "backend", moreClasses: "direction-ltr" },
    { name: "description", path: "description", type: "text", label: "توضیحات دسته‌بندی", placeholder: "توضیح مختصری درباره این دسته‌بندی بنویسید", moreClasses: "" },
    { name: "is_active", path: "is_active", type: "list", label: "وضعیت دسته‌بندی", placeholder: "", moreClasses: "", list: isActiveOptions }
];

const createCourseCategoryFields = [
    { name: "image", type: "file", label: "تصویر دسته‌بندی", placeholder: "انتخاب تصویر دسته‌بندی", moreClasses: "" },
    { name: "name", type: "text", label: "نام دسته‌بندی", placeholder: "بک‌اند", moreClasses: "" },
    { name: "slug", type: "text", label: "نامک دسته‌بندی", placeholder: "backend", moreClasses: "direction-ltr" },
    { name: "description", type: "text", label: "توضیحات دسته‌بندی", placeholder: "توضیح مختصری درباره این دسته‌بندی بنویسید", moreClasses: "" },
    { name: "is_active", type: "list", label: "وضعیت دسته‌بندی", placeholder: "", moreClasses: "", list: isActiveOptions }
];

const statsOverviewItems = [
    { title: "کل هنرجویان", value: "10", unit: "نفر", Icon: FiUsers, color: "#3b82f6" },
    { title: "هنرجویان فعال", value: "8", unit: "نفر", Icon: FiUserCheck, color: "#10b981" },
    { title: "پرداخت‌های ناقص", value: "2", unit: "مورد", Icon: FiCreditCard, color: "#f59e0b" },
    { title: "دوره‌های در حال برگزاری", value: "4", unit: "دوره", Icon: FiBookOpen, color: "#8b5cf6" },
];

const tableColumns = [
    { key: 'files.0.url', title: "عکس", type: 'image', order: 1, priority: 3, fallback: row => row.name?.[0] || '؟', alt: row => row.name?.[0] || '—' },
    { key: 'display_order', title: "ترتیب", type: 'number', order: 2, priority: 3, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }), },
    { key: 'name', title: "نام", type: "text", order: 3, priority: 1 },
    { key: "slug", title: "slug", type: "text", order: 4, priority: 2 },
    { key: "is_active", title: "وضعیت نمایش", type: "boolean", order: 5, priority: 1, trueText: 'فعال', falseText: 'غیر فعال' },
    { key: "created_at", title: "تاریخ ایجاد", type: "date", order: 6, priority: 2, format: value => formatGregorianToJalaliDate(value, 'date') },
];

const tableFilters = [
    { name: "search", label: "جستجو", placeholder: "نام، کدملی، شماره تلفن، نام کاربری", type: "text" },
    { name: "sort", label: "مرتب سازی", type: "list", options: [{ value: "newest", label: "جدید ترین" }, { value: "oldest", label: "قدیمی ترین" }, { value: "order_asc", label: "ترتیب صعودی" }, { value: "order_desc", label: "ترتیب نزولی" }] },
    { name: "is_active", label: "وضعیت نمایش", type: "list", options: [{ value: false, label: "غیر قابل نمایش" }, { value: true, label: "قابل نمایش" }] },
    { name: "page", label: "صفحه", placeholder: "1", type: "number" },
];

const initialFilterForm = { search: '', sort: 'newest', is_active: true, page: 1 };

function CourseCategoriesPage() {
    const [filterForm, setFilterForm] = useState(initialFilterForm);
    const debouncedSearch = useDebounce(filterForm.search, 400);
    const queryClient = useQueryClient();

    const { data: courseCategoriesData, isLoading, isFetching } = useQuery({
        queryKey: ['getCourseCategories', {
            ...filterForm,
            search: debouncedSearch
        }],
        queryFn: getCourseCategory,
        placeholderData: previousData => previousData,
    });

    const { mutate: deleteCategoryMutate } = useMutation({
        mutationFn: deleteCourseCategory,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getCourseCategories'] })
    });

    const { mutate: editCategoryMutate } = useMutation({
        mutationFn: editCourseCategory,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getCourseCategories'] })
    });

    const { mutate: createCategoryMutate } = useMutation({
        mutationFn: createCourseCategory,
        onSuccess: () => queryClient.refetchQueries({ queryKey: ['getCourseCategories'] })
    });

    return (
        <div className="admin-page-container mt-4 mb-5 px-0 px-md-3 px-xl-5">

            <HeadingSection
                title="مدیریت دسته بندی دوره ها"
                subTitle="مشاهده، ویرایش اطلاعات وضعیت دسته بندی دوره ها"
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
                data={courseCategoriesData?.categories}
                columns={tableColumns}
                showActions={true}
                actions={['edit', 'delete']}
                emptyMessage="هیچ دسته بندی با مشخصات وارد شده یافت نشد."
                primaryField="name"

                isLoading={isLoading}
                isFetching={isFetching}

                editList={editCourseCategoryFields}
                onEdit={editCategoryMutate}

                detailsList={detailsInformation}
                onDelete={deleteCategoryMutate}

                createList={createCourseCategoryFields}
                onCreate={createCategoryMutate}
            />

        </div>
    )
}

export default CourseCategoriesPage