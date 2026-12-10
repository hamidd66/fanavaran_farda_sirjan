import styles from "./sectionLoader.module.css"

function SectionLoader({ size, thickness }) {
    return (
        <div className={styles.loaderParent}>
            <div className={styles.initialLoader}>
                <div className={styles.quarterRing} style={{ width: size ?? '40px', height: size ?? '40px', borderWidth: thickness ?? '3px' }}></div>
            </div>
        </div>
    )
}

export default SectionLoader