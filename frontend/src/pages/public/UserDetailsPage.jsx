import { useLayoutEffect } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Ratio } from "react-bootstrap";
import { BsAwardFill, BsChatLeftDots, BsChatSquareQuote, BsCheck, BsFillPatchCheckFill, BsFillPersonLinesFill, BsStars } from "react-icons/bs";

import { getUserById } from "services/user";
import { userInformation } from "constants/ui/home";
import { genders } from "constants/enums";
import PageLoader from "components/common/loaders/PageLoader";
import "./userDetailsPage.css";


export default function UserDetailsPage() {
    const params = useParams();

    const { data: userData, isPending } = useQuery({
        queryKey: ["getUser", params.id],
        queryFn: getUserById,
        meta: { skipGlobalError: true },
    })

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (isPending) return <PageLoader />
    if (!userData) return <p className="fs-2 text-center mt-5 pt-5 fw-bolder text-body-tertiary">کاربر مورد نظر پیدا نشد !</p>
    return (
        <div className="user-details-wrapper">
            <section className="user-details-page-content py-4 py-lg-5">
                <div className="container">

                    <section className="user-hero-card mb-4">
                        <div className="user-hero-cover">
                            <div className="hero-pattern-overlay"></div>
                        </div>

                        <div className="user-hero-body">
                            <div className="row align-items-end g-4">
                                <div className="col-lg-7">
                                    <div className="d-flex flex-column flex-sm-row align-items-center align-items-sm-end text-center text-sm-start gap-3 gap-sm-4">

                                        <div className="user-avatar-frame position-relative">
                                            <img src={userData.files?.[0].url} alt={userData.person.first_name} className="user-avatar-image" />
                                            <span className="user-status-indicator online" title="کاربر تایید شده و فعال">
                                                <BsCheck />
                                            </span>
                                        </div>

                                        <div className="user-hero-info">
                                            <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-sm-start gap-2 mb-2">
                                                <h1 className="user-full-name m-0">{userData.person.first_name + " " + userData.person.last_name}</h1>
                                                <span className="user-verified-badge" title="حساب کاربری رسمی و تاییدشده">
                                                    <BsFillPatchCheckFill />
                                                </span>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="row g-4">
                        <div className="col-lg-4 col-xl-4">
                            <div className="user-sidebar-card mb-4">
                                <div className="sidebar-card-header d-flex justify-content-between align-items-center">
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="header-icon-box">
                                            <BsFillPersonLinesFill />
                                        </div>
                                        <h2 className="sidebar-card-title m-0">اطلاعات هویتی و پرسنلی</h2>
                                    </div>
                                </div>


                                <div className="user-info-list">
                                    {userInformation.map((item, index) => {
                                        const value = userData.person?.[item.name] ?? userData[item.name];
                                        if (!value) return null;

                                        return (
                                            <div key={index} className="user-info-item">
                                                <span className="info-label">
                                                    {<item.icon className="ms-2" />}
                                                    {item.title}
                                                </span>
                                                <strong className="info-value">
                                                    {item.name === "gender" ? genders[value] : value}
                                                </strong>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-8 col-xl-8">
                            <div className="user-content-card mb-4">
                                <div className="content-card-header d-flex align-items-center justify-content-between">
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="header-icon-box bg-purple-soft">
                                            <BsChatSquareQuote />
                                        </div>
                                        <h2 className="content-card-title m-0">درباره کاربر و بیوگرافی</h2>
                                    </div>
                                </div>

                                <div className="content-card-body">
                                    {userData?.person?.bio ? (
                                        <div className="user-bio-content">
                                            <p className="user-bio-text">{userData.person.bio}</p>
                                        </div>
                                    ) : (
                                        <div className="user-empty-bio-box">
                                            <div className="empty-bio-icon">
                                                <BsChatLeftDots />
                                            </div>
                                            <div className="empty-bio-texts">
                                                <p className="empty-bio-title">بیوگرافی ثبت نشده است</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="user-content-card">
                                <div className="content-card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="header-icon-box bg-emerald-soft">
                                            <BsStars fontSize="20px" />
                                        </div>
                                        <div>
                                            <h2 className="content-card-title m-0 mb-1">تخصص‌ها و حوزه‌های فعالیت</h2>
                                            <p className="content-card-subtitle m-0 text-muted small">
                                                مهارت‌ها و سرفصل‌های تخصصی تایید شده در فناوران فردا
                                            </p>
                                        </div>
                                    </div>

                                    <span className="badge bg-primary text-white rounded-pill px-3 py-2">
                                        {userData?.specialties?.length || 0} مهارت
                                    </span>
                                </div>

                                <div className="content-card-body">
                                    {userData?.specialties && userData.specialties.length > 0 ? (
                                        <div className="specialties-grid">
                                            {userData.specialties.map(specialty => (
                                                <div key={specialty.user_specialty_id} className="specialty-card">
                                                    <div className="specialty-card-top">
                                                        <div className="specialty-thumb-wrapper">
                                                            <Ratio prefix="1x1" className="w-100">
                                                                {specialty.files[0] ? (
                                                                    <img src={specialty.files[0].url} alt={specialty.name} className="specialty-thumb-img image-fit" />
                                                                ) : (
                                                                    <div className="specialty-thumb-fallback">
                                                                        <BsAwardFill />
                                                                    </div>
                                                                )}
                                                            </Ratio>
                                                        </div>
                                                    </div>

                                                    <div className="specialty-card-content">
                                                        <h3 className="specialty-name">{specialty.name}</h3>

                                                        {specialty.description ? (
                                                            <p className="specialty-description">
                                                                {specialty.description}
                                                            </p>
                                                        ) : (
                                                            <div className="specialty-empty-desc">
                                                                <i className="bi bi-info-circle me-1"></i>
                                                                <span>توضیحاتی برای این تخصص ثبت نشده است.</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="user-empty-state text-center py-5">
                                            <div className="empty-icon-circle mx-auto mb-3">
                                                <i className="bi bi-mortarboard fs-2 text-muted"></i>
                                            </div>
                                            <h4 className="fw-bold text-dark mb-1">هیچ تخصصی ثبت نشده است</h4>
                                            <p className="text-muted small mb-0">
                                                برای این کاربر تا کنون تخصص یا مهارتی در سامانه افزوده نشده است.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}
