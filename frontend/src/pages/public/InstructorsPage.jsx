import { useLayoutEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { BsFillMortarboardFill, BsStars } from "react-icons/bs";

import { getPublicTeachers } from "services/user";
import "./instructorsPage.css"


function InstructorsPage() {
    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { data } = useQuery({
        queryKey: ['getPublicTeachers'],
        queryFn: getPublicTeachers,
    })

    return (
        <div dir="rtl">
            <section className="instructors-hero py-5">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-7">
                            <span className="hero-badge">
                                <BsFillMortarboardFill />
                                مدرسین فناوران فردا
                            </span>

                            <h1 className="mt-3">
                                با بهترین اساتید
                                <br />
                                در مسیر تخصصی فناوری همراه شوید
                            </h1>

                            <p className="text-muted mt-3">
                                با مدرسین حرفه‌ای در حوزه‌های فرانت‌اند، بک‌اند و هوش مصنوعی
                                آشنا شوید و مسیر یادگیری خود را با تجربه واقعی و آموزش کاربردی
                                پیش ببرید.
                            </p>

                            <div className="d-flex flex-wrap gap-2 mt-4">
                                <span className="tag tag-frontend">فرانت‌اند</span>
                                <span className="tag tag-backend">بک‌اند</span>
                                <span className="tag tag-ai">هوش مصنوعی</span>
                                <span className="tag tag-remote">پروژه محور</span>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="instructor-hero-card shadow-lg">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="hero-icon-box">
                                        <BsStars />
                                    </div>

                                    <div>
                                        <h5 className="mb-1">آموزش با کیفیت، نتیجه‌محور</h5>
                                        <small className="text-muted">
                                            انتخاب مدرس مناسب، شروع مسیر حرفه‌ای
                                        </small>
                                    </div>
                                </div>

                                <div className="hero-stat-grid">
                                    <div className="hero-stat">
                                        <strong>3+</strong>
                                        <span>حوزه تخصصی</span>
                                    </div>

                                    <div className="hero-stat">
                                        <strong>100%</strong>
                                        <span>کاربردی</span>
                                    </div>

                                    <div className="hero-stat">
                                        <strong>پروژه</strong>
                                        <span>محور</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        {data?.users?.map(instructor => {
                            const specialties = instructor.specialties?.map(item => item.name).join(' ، ');

                            return (
                                <div key={instructor.id} className="col-12 col-md-4 col-lg-3">
                                    <div className="instructor-card h-100">
                                        <div className="instructor-image-wrap">
                                            <img src={instructor.files?.[0]?.url} alt={instructor.alt} />
                                        </div>

                                        <div className="card-body">
                                            <h5>{instructor.person?.full_name}</h5>

                                            <div className="specialty">
                                                {instructor.person?.job_title}
                                            </div>

                                            <p>{instructor.person?.bio}</p>

                                            <div className="instructor-meta">
                                                <div className="meta-item">
                                                    <span>تخصص ها:</span>
                                                    <strong className="direction-rtl">{specialties}</strong>
                                                </div>
                                            </div>

                                            <Link to={`/user-details/${instructor.id}`} className="btn-profile mt-3">
                                                مشاهده جزئیات
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {data?.total === 0 && (
                        <div className="text-center py-5">
                            <p className="text-muted mb-0">
                                هیچ مدرسی برای این بخش یافت نشد.
                            </p>
                        </div>
                    )}
                </div>
            </section >
        </div >
    )
}

export default InstructorsPage