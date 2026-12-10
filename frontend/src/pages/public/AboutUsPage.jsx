import { useLayoutEffect } from "react";
import { BsCalendar2CheckFill, BsChatDotsFill, BsClockFill, BsEnvelopeFill, BsFillGeoAltFill, BsFillTelephoneFill, BsInstagram, BsMortarboardFill, BsPeopleFill, BsPersonBadgeFill, BsTelegram, BsTelephone, BsWhatsapp } from "react-icons/bs";
import "./aboutUsPage.css";

function AboutUsPage() {

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div>
            <section className="page-hero">
                <div className="container">
                    <h1>درباره ما</h1>
                    <p>آموزشگاه فناوران فردا؛ مسیر شغلی شما در دنیای فناوری از اینجا شروع می‌شود.</p>
                </div>
            </section>

            <section className="about-hero py-5">
                <div className="container">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-5">
                            <div className="row g-3">
                                <div className="col-6">
                                    <div className="about-stat-card">
                                        <div className="about-stat-icon">
                                            <BsMortarboardFill />
                                        </div>
                                        <h3>۳۰+</h3>
                                        <p>دوره تخصصی</p>
                                    </div>
                                </div>

                                <div className="col-6">
                                    <div className="about-stat-card">
                                        <div className="about-stat-icon">
                                            <BsPeopleFill />
                                        </div>
                                        <h3>۵۰۰+</h3>
                                        <p>دانش‌آموز فارغ‌التحصیل</p>
                                    </div>
                                </div>

                                <div className="col-6">
                                    <div className="about-stat-card">
                                        <div className="about-stat-icon">
                                            <BsCalendar2CheckFill />
                                        </div>
                                        <h3>۵+</h3>
                                        <p>سال تجربه آموزشی</p>
                                    </div>
                                </div>

                                <div className="col-6">
                                    <div className="about-stat-card">
                                        <div className="about-stat-icon">
                                            <BsPersonBadgeFill />
                                        </div>
                                        <h3>۱۰+</h3>
                                        <p>مدرس متخصص</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <p className="about-lead">
                                آموزشگاه فناوران فردا در سیرجان با هدف پرورش برنامه‌نویسان و
                                متخصصان فناوری اطلاعات فعالیت می‌کند. آموزش در این مجموعه به‌صورت
                                پروژه‌محور و توسط مدرسین مجرب، با برنامه درسی به‌روز از HTML تا
                                الگوریتم‌های یادگیری ماشین ارائه می‌شود. برگزاری مسابقات
                                برنامه‌نویسی و کارگاه‌های تخصصی، فضایی رقابتی و انگیزشی برای
                                دانش‌آموزان فراهم کرده است.
                            </p>

                            <div className="about-badges">
                                <span className="badge-track" style={{ '--c': '#4f46e5' }}>فرانت‌اند</span>
                                <span className="badge-track" style={{ '--c': '#06b6d4' }}>بک‌اند</span>
                                <span className="badge-track" style={{ '--c': '#f59e0b' }}>هوش مصنوعی</span>
                                <span className="badge-track" style={{ '--c': '#ef4444' }}>الگوریتم و مسابقات</span>
                                <span className="badge-track" style={{ '--c': '#10b981' }}>علم داده</span>
                            </div>
                        </div>
                    </div>

                    <div className="row justify-content-center mt-4">
                        <div className="col-lg-8">
                            <video controls style={{ width: '100%', borderRadius: '16px', boxShadow: '0 12px 40px -8px rgba(79,70,229,.3)', display: 'block' }}>
                                <source src="videos/promoSectionVideo.mp4" type="video/mp4" />
                                مرورگر شما از ویدئو پشتیبانی نمی‌کند.
                            </video>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-section" id="contact">
                <div className="container">
                    <div className="text-center mb-5">
                        <div className="section-title text-primary">تماس با ما</div>
                        <div className="section-sub">برای ثبت‌نام، مشاوره رایگان یا هر سؤالی با ما در ارتباط باشید.</div>
                    </div>

                    <div className="contact-info-card">
                        <h6 style={{ fontWeight: 800, color: '#1a1a2e', marginBottom: '20px' }}>اطلاعات تماس</h6>
                        <div className="row row-cols-1 row-cols-md-2">
                            <div className="contact-item">
                                <div className="icon">
                                    <BsFillTelephoneFill />
                                </div>
                                <div className="info">
                                    <strong>شماره تماس</strong>
                                    <a href="tel:09050958715">۰۹۰۵۰۹۵۸۷۱۵</a>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="icon">
                                    <BsFillGeoAltFill />
                                </div>
                                <div className="info">
                                    <strong>آدرس</strong>
                                    <span>
                                        سیرجان، بلوار سیدجمال، بعد از کلانتری ۱۳، جنب صدف مارکت
                                    </span>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="icon">
                                    <BsClockFill />
                                </div>
                                <div className="info">
                                    <strong>ساعات پاسخگویی</strong>
                                    <span>شنبه تا پنجشنبه، ۸ صبح تا ۹ شب</span>
                                </div>
                            </div>

                            <div className="contact-item">
                                <div className="icon">
                                    <BsEnvelopeFill />
                                </div>
                                <div className="info">
                                    <strong>ایمیل</strong>
                                    <a href="mailto:info@fanavaranfarda.ir">
                                        info@fanavaranfarda.ir
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <div style={{ fontSize: '.82rem', color: '#999', marginBottom: '8px' }}>شبکه‌های اجتماعی</div>

                            <div className="social-links">
                                <a href="https://instagram.com/Fanavaranfarda_sirjan1" target="_blank" rel="noopener noreferrer">
                                    <BsInstagram />
                                    اینستاگرام
                                </a>
                                <a href="https://t.me/Fanavaranfarda_sirjan1" target="_blank" rel="noopener noreferrer">
                                    <BsTelegram />
                                    تلگرام
                                </a>
                                <a href="https://rubika.ir/" target="_blank" rel="noopener noreferrer">
                                    <BsChatDotsFill />
                                    روبیکا
                                </a>
                                <a href="https://eitaa.com/" target="_blank" rel="noopener noreferrer">
                                    <BsChatDotsFill />
                                    ایتا
                                </a>
                                <a href="https://ble.ir/" target="_blank" rel="noopener noreferrer">
                                    <BsChatDotsFill />
                                    بله
                                </a>
                            </div>
                        </div>

                        <div className="row g-2 mt-4">
                            <div className="col-4">
                                <a href="https://wa.me/989050958715" target="_blank" rel="noopener noreferrer" className="text-decoration-none w-100">
                                    <div className="text-center p-3" style={{ background: '#f0f4ff', borderRadius: '12px' }}>
                                        <BsWhatsapp color="#25d366" fontSize="1.4rem" />
                                        <div style={{ fontSize: '.75rem', color: '#555', marginTop: '4px', fontWeight: 600 }}>
                                            واتساپ
                                        </div>
                                        <div style={{ fontSize: '.78rem', color: '#333' }}>
                                            ۰۹۰۵۰۹۵۸۷۱۵
                                        </div>
                                    </div>
                                </a>
                            </div>

                            <div className="col-4">
                                <a href="tel:09050958715" className="text-decoration-none w-100">
                                    <div className="text-center p-3" style={{ background: '#f0f4ff', borderRadius: '12px' }}>
                                        <BsTelephone color="#4f46e5" fontSize="1.4rem" />
                                        <div style={{ fontSize: '.75rem', color: '#555', marginTop: '4px', fontWeight: 600 }}>
                                            تماس مستقیم
                                        </div>
                                        <div style={{ fontSize: '.78rem', color: '#333' }}>
                                            ۰۹۰۵۰۹۵۸۷۱۵
                                        </div>
                                    </div>
                                </a>
                            </div>

                            <div className="col-4">
                                <a href="https://instagram.com/Fanavaranfarda_sirjan1" target="_blank" rel="noopener noreferrer" className="text-decoration-none w-100">
                                    <div className="text-center p-3" style={{ background: '#f0f4ff', borderRadius: '12px' }}>
                                        <BsInstagram color="#e1306c" fontSize="1.4rem" />
                                        <div style={{ fontSize: '.75rem', color: '#555', marginTop: '4px', fontWeight: 600 }}>
                                            اینستاگرام
                                        </div>
                                        <div style={{ fontSize: '.78rem', color: '#333' }}>
                                            Fanavaranfarda_sirjan1
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="map-wrap mt-4">
                        <iframe
                            title="موقعیت آموزشگاه فناوران فردا"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.0!2d55.68!3d29.46!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDI3JzM2LjAiTiA1NcKwNDAnNDguMCJF!5e0!3m2!1sfa!2sir!4v1690000000000"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default AboutUsPage