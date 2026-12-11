import { Link, useNavigate } from 'react-router';
import { FiHome, FiSearch, FiCompass, FiArrowLeft } from 'react-icons/fi';

import styles from './notFoundPage.module.css';

function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <main className={styles.notFoundPage} dir="rtl">
            <div className={`${styles.notFoundShape} ${styles.shapeTop}`} />
            <div className={`${styles.notFoundShape} ${styles.shapeBottom}`} />

            <div className="container">
                <div className="row align-items-center justify-content-center min-vh-100 py-5">

                    <div className="col-lg-6 order-2 order-lg-1">
                        <div className={styles.notFoundVisual}>

                            <div className={styles.notFoundOrbit}>
                                <span className={`${styles.orbitDot} ${styles.dotOne}`} />
                                <span className={`${styles.orbitDot} ${styles.dotTwo}`} />
                                <span className={`${styles.orbitDot} ${styles.dotThree}`} />
                            </div>

                            <div className={styles.notFoundNumber}>۴۰۴</div>

                            <div className={styles.notFoundGlass}>
                                <FiSearch />
                            </div>

                            <div className={styles.notFoundPlanet}>
                                <FiCompass />
                            </div>

                            <div className={styles.notFoundQuestion}>?</div>

                            <div className={styles.notFoundGround} />
                        </div>
                    </div>

                    <div className="col-lg-6 order-1 order-lg-2">
                        <div className={styles.notFoundContent}>

                            <span className={styles.notFoundLabel}>
                                <span />
                                خطای ۴۰۴
                            </span>

                            <h1 className={styles.notFoundTitle}>
                                صفحه پیدا نشد!
                            </h1>

                            <p className={styles.notFoundDescription}>
                                متأسفیم، صفحه‌ای که به دنبالش بودید
                                وجود ندارد یا ممکن است آدرس آن تغییر کرده باشد.
                            </p>

                            <div className={`d-flex flex-wrap gap-3 mt-4 ${styles.notFoundActions}`}>
                                <Link to="/" className={`btn ${styles.notFoundHomeBtn}`}>
                                    <FiHome />
                                    بازگشت به صفحه اصلی
                                </Link>

                                <button
                                    type="button"
                                    className={`btn ${styles.notFoundBackBtn}`}
                                    onClick={() => navigate(-1)}
                                >
                                    بازگشت به قبل
                                    <FiArrowLeft />
                                </button>
                            </div>

                            <div className={styles.notFoundHint}>
                                <span>!</span>
                                شاید بهتر باشد مسیر دیگری را امتحان کنید.
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}

export default NotFoundPage;