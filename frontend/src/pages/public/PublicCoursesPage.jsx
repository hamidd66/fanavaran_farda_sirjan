import { useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Ratio } from "react-bootstrap";
import { BsCollectionPlay, BsCollectionPlayFill, BsSearch } from "react-icons/bs";

import { getCourseCategory } from "services/courseCategory";
import { getCourses } from "services/course";
import { useLookupListQuery, useTableQuery } from "hooks/useAppQuery";
import { formatNumber } from "utils/number";
import FormInput from "components/forms/FormInput";
import "./publicCoursesPage.css"

function PublicCoursesPage() {
    const [courseFilters, setCourseFilters] = useState({ search: '', category_id: '' });

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { data: categoriesData } = useLookupListQuery(getCourseCategory, 'getCourseCategories', 'categories', 'name');
    const { data: coursesData } = useTableQuery(getCourses, 'getCourses', courseFilters);

    return (
        <section>
            <div className="courses-hero text-white py-2">
                <div className="container py-3">
                    <h1 className="fw-bold mb-3">
                        <BsCollectionPlayFill className="ms-3" />
                        دوره‌های آموزشی
                    </h1>
                    <p className="lead opacity-75">مسیر یادگیری حرفه‌ای خود را در آموزشگاه فناوران فردا سیرجان آغاز کنید.</p>
                </div>
            </div>

            <div className="container mt-4 mb-5">
                <div className="row g-4">
                    <aside className="col-lg-3">
                        <div className="parent-card">
                            <div className="sidebar-card mb-4">
                                <div className="search-box">
                                    <FormInput
                                        name='search'
                                        label={<p><BsSearch className="ms-2" />جستجوی دوره</p>}
                                        type='text'
                                        placeholder='نام دوره...'
                                        value={courseFilters.search}
                                        changeHandler={e => setCourseFilters(prev => ({ ...prev, search: e.target.value }))}
                                    />
                                </div>
                            </div>

                            <div className="sidebar-card mb-4">
                                <h6 className="fw-bold mb-3">دسته‌بندی</h6>

                                <div className="cat-list" id="catList">
                                    <button className={courseFilters.category_id === '' ? "active" : ""} onClick={() => setCourseFilters(prev => ({ ...prev, category_id: '' }))}>
                                        <span>همه</span>
                                    </button>
                                    {categoriesData?.map(category => (
                                        <button key={category.value} className={courseFilters.category_id === category.value ? "active" : ""} onClick={() => setCourseFilters(prev => ({ ...prev, category_id: category.value }))}>
                                            <span>{category.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="col-lg-9">
                        <div className="row g-3">
                            {coursesData?.courses?.map(course => (
                                <div className="col-md-4 col-lg-3" key={course.id}>
                                    <Link to="" className="course-card-pro h-100 d-flex flex-column">
                                        <div className="cover-wrap">
                                            <Ratio aspectRatio="16x9" className="w-100">
                                                <img src={course.files?.[0]?.url} alt={course.title} className="image-fit" />
                                            </Ratio>
                                            <span className="badge-status">{course.mode}</span>
                                        </div>

                                        <div className="p-3 d-flex flex-column flex-grow-1">
                                            <h6 className="fw-bold mb-1" data-course-title>
                                                {course.title}
                                            </h6>
                                            <p className="text-muted small mb-2">
                                                {course.short_description}
                                            </p>
                                            <div className="d-flex justify-content-between align-items-center mt-auto small text-muted mb-0">
                                                <span>
                                                    <BsCollectionPlay className="ms-2" />
                                                    {formatNumber(course.terms_count, { locale: 'fa-IR', preserveLeadingZeros: true })}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}

                            {coursesData?.total === 0 && (
                                <div className="col-12">
                                    <div className="alert alert-light border text-center py-4 rounded-4">
                                        دوره‌ای با این مشخصات پیدا نشد.
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PublicCoursesPage