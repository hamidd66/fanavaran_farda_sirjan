import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FiUsers, FiUserCheck, FiBookOpen, FiTrash2, FiCalendar, FiCreditCard, FiPower, FiImage, FiAlignRight, FiClock, FiFileText, FiBook, FiLayers, FiHelpCircle, FiAward } from "react-icons/fi";
import { MdCategory } from 'react-icons/md';

import { createCourse, deleteCourse, editCourse, getCourses } from 'services/course';
import { getCourseCategory } from 'services/courseCategory';
import { formatGregorianToJalaliDate } from 'utils/date';
import { formatNumber } from 'utils/number';
import useDebounce from 'hooks/useDebounce';
import HeadingSection from 'components/common/panel/HeadingSection';
import StatsOverview from 'components/common/panel/StatsOverview';
import TableFilters from 'components/common/panel/TableFilters';
import Table from 'components/common/panel/Table';
import '../styles/panel.css';


const detailsInformation = [
	{ name: "title", type: "text", label: "عنوان دوره", Icon: FiBookOpen, color: "#4f46e5" },
	{ name: "short_description", type: "text", label: "توضیحات کوتاه", Icon: FiAlignRight, color: "#0891b2" },
	{ name: "long_description", type: "text", label: "توضیحات کامل", Icon: FiFileText, color: "#7c3aed" },
	{ name: "prerequisites", type: "text", label: "پیش‌نیازهای دوره", Icon: FiBook, color: "#d97706" },
	{ name: "terms_count", type: "number", label: "تعداد ترم‌ها", Icon: FiLayers, color: "#2563eb" },
	{ name: "questions_count", type: "number", label: "تعداد پرسش ها", Icon: FiHelpCircle, color: "#9333ea" },
	{ name: "has_certificate", type: "boolean", trueText: "دارای گواهینامه", falseText: "بدون گواهینامه", label: "گواهینامه دوره", Icon: FiAward, color: "#16a34a" },
	{ name: "is_active", type: "boolean", trueText: "فعال", falseText: "غیرفعال", label: "وضعیت دوره", Icon: FiPower, color: "#0d9488" },
	{ name: "files.0.url", type: "mainImage", label: "تصویر دوره", Icon: FiImage, color: "#db2777" },
	{ name: "created_at", type: "date", label: "تاریخ ایجاد", Icon: FiCalendar, color: "#0d9488" },
	{ name: "updated_at", type: "date", label: "آخرین ویرایش", Icon: FiClock, color: "#6366f1" },
	{ name: "deleted_at", type: "date", label: "تاریخ حذف", Icon: FiTrash2, color: "#dc2626" },
	{ name: "category.name", type: "text", label: "دسته بندی", Icon: MdCategory, color: "#4f46e5" },
];

const isActiveOptions = [
	{ value: true, label: 'فعال' },
	{ value: false, label: 'غیر فعال' }
]

const certificateOptions = [
	{ value: true, label: "دارای گواهینامه" },
	{ value: false, label: "بدون گواهینامه" }
]

const statsOverviewItems = [
	{ title: "کل هنرجویان", value: "10", unit: "نفر", Icon: FiUsers, color: "#3b82f6" },
	{ title: "هنرجویان فعال", value: "8", unit: "نفر", Icon: FiUserCheck, color: "#10b981" },
	{ title: "پرداخت‌های ناقص", value: "2", unit: "مورد", Icon: FiCreditCard, color: "#f59e0b" },
	{ title: "دوره‌های در حال برگزاری", value: "4", unit: "دوره", Icon: FiBookOpen, color: "#8b5cf6" },
];

const tableColumns = [
	{ key: 'files.0.url', title: "عکس", type: 'image', order: 1, priority: 3, fallback: row => row.title?.[0] || '؟', alt: row => row.title?.[0] || '—' },
	{ key: 'title', title: "نام", type: "text", order: 2, priority: 1 },
	{ key: "terms_count", title: "تعداد دوره ها", type: 'number', order: 3, priority: 2, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
	{ key: "questions_count", title: "تعداد پرسش ها", type: "number", order: 4, priority: 4, format: value => formatNumber(value, { locale: "fa-IR", preserveLeadingZeros: true }) },
	{ key: "is_active", title: "وضعیت نمایش", type: "boolean", order: 5, priority: 1, trueText: 'فعال', falseText: 'غیر فعال' },
	{ key: "has_certificate", title: "مدرک پایانی", type: "boolean", order: 5, priority: 3, trueText: 'دارد', falseText: 'ندارد' },
	{ key: "created_at", title: "تاریخ ایجاد", type: "date", order: 7, priority: 2, format: value => formatGregorianToJalaliDate(value, 'date') },
];

const initialFilterForm = { search: '', sort: 'newest', is_active: true, page: 1, category_id: '' };

function CoursesPage() {
	const [filterForm, setFilterForm] = useState(initialFilterForm);
	const debouncedSearch = useDebounce(filterForm.search, 400);
	const queryClient = useQueryClient();

	const { data: coursesData, isLoading, isFetching } = useQuery({
		queryKey: ['getCourses', {
			...filterForm,
			search: debouncedSearch
		}],
		queryFn: getCourses,
		placeholderData: previousData => previousData,
	});

	const { data: courseCategoriesData } = useQuery({
		queryKey: ['getCourseCategories'],
		queryFn: getCourseCategory,
		select: data => data.data.categories.map(item => ({
			value: item.id,
			label: item.name
		}))
	});

	const tableFilters = [
		{ name: "search", label: "جستجو", placeholder: "نام، کدملی، شماره تلفن، نام کاربری", type: "text" },
		{ name: "sort", label: "مرتب سازی", type: "list", options: [{ value: "newest", label: "جدید ترین" }, { value: "oldest", label: "قدیمی ترین" }] },
		{ name: "is_active", label: "وضعیت نمایش", type: "list", options: [{ value: false, label: "غیر قابل نمایش" }, { value: true, label: "قابل نمایش" }] },
		{ name: "category_id", label: "دسته بندی", type: "list", options: courseCategoriesData && [{ value: "", label: "همه" }, ...courseCategoriesData] },
		{ name: "page", label: "صفحه", placeholder: "1", type: "number" },
	];

	const createCourseFields = [
		{ name: "images", type: "file", label: "تصویر دوره", isMultipleImage: true, placeholder: "انتخاب تصویر دوره", moreClasses: "" },
		{ name: "title", type: "text", label: "عنوان دوره", placeholder: "آموزش برنامه‌نویسی", moreClasses: "" },
		{ name: "short_description", type: "text", label: "توضیحات کوتاه", placeholder: "توضیح مختصری درباره دوره", moreClasses: "" },
		{ name: "long_description", type: "textarea", label: "توضیحات کامل", placeholder: "توضیحات کامل دوره را وارد کنید", moreClasses: "" },
		{ name: "prerequisites", type: "text", label: "پیش‌نیازهای دوره", placeholder: "آشنایی با مبانی برنامه‌نویسی", moreClasses: "" },
		{ name: "has_certificate", type: "list", label: "گواهینامه دوره", placeholder: "وضعیت مدرک داشتن", moreClasses: "", list: certificateOptions },
		{ name: "is_active", type: "list", label: "وضعیت دوره", placeholder: "وضعیت نشان داده شدن", moreClasses: "", list: isActiveOptions },
		{ name: "category_id", type: "list", label: "دسته بندی", placeholder: "انتخاب دسته بندی", moreClasses: "", list: courseCategoriesData },
	];

	const editCourseFields = [
		{ name: "images", path: "files.0.url", type: "file", isMultipleImage: true, label: "تصویر دوره", placeholder: "انتخاب تصویر دوره", moreClasses: "" },
		{ name: "title", path: "title", type: "text", label: "عنوان دوره", placeholder: "آموزش برنامه‌نویسی", moreClasses: "" },
		{ name: "short_description", path: "short_description", type: "text", label: "توضیحات کوتاه", placeholder: "توضیح مختصری درباره دوره", moreClasses: "" },
		{ name: "long_description", path: "long_description", type: "textarea", label: "توضیحات کامل", placeholder: "توضیحات کامل دوره را وارد کنید", moreClasses: "" },
		{ name: "prerequisites", path: "prerequisites", type: "text", label: "پیش‌نیازهای دوره", placeholder: "آشنایی با مبانی برنامه‌نویسی", moreClasses: "" },
		{ name: "has_certificate", path: "has_certificate", type: "list", label: "گواهینامه دوره", placeholder: "وضعیت مدرک داشتن", moreClasses: "", list: certificateOptions },
		{ name: "is_active", path: "is_active", type: "list", label: "وضعیت دوره", placeholder: "وضعیت نشان داده شدن", moreClasses: "", list: isActiveOptions },
		{ name: "category_id", path: "category.id", type: "list", label: "دسته بندی", placeholder: "انتخاب دسته بندی", moreClasses: "", list: courseCategoriesData },
	];

	const { mutate: deleteCourseMutate } = useMutation({
		mutationFn: deleteCourse,
		onSuccess: () => queryClient.refetchQueries({ queryKey: ['getCourses'] })
	});

	const { mutate: editCourseMutate } = useMutation({
		mutationFn: editCourse,
		onSuccess: () => queryClient.refetchQueries({ queryKey: ['getCourses'] })
	});

	const { mutate: createCourseMutate } = useMutation({
		mutationFn: createCourse,
		onSuccess: () => queryClient.refetchQueries({ queryKey: ['getCourses'] })
	});

	return (
		<div className="admin-page-container mt-4 mb-5 px-0 px-md-3 px-xl-5 px-0 px-md-3 px-xl-5">

			<HeadingSection
				title="مدیریت دوره ها"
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
				data={coursesData?.courses}
				columns={tableColumns}
				showActions={true}
				actions={['edit', 'delete']}
				emptyMessage="هیچ دوره ای با مشخصات وارد شده یافت نشد."
				primaryField="title"

				isLoading={isLoading}
				isFetching={isFetching}

				editList={editCourseFields}
				onEdit={editCourseMutate}

				detailsList={detailsInformation}
				onDelete={deleteCourseMutate}

				createList={createCourseFields}
				onCreate={createCourseMutate}
			/>

		</div>
	)
}

export default CoursesPage