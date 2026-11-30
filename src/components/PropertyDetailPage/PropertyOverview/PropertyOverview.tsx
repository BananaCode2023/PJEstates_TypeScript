import type { Property } from '../../../modules/propertyType'
import styles from './PropertyOverview.module.css'


function PropertyOverview ({propertyDetail}:{propertyDetail:Property}) {
    return (
        <section id={styles.propertyOverview}>
            <div className={`${styles.overviewContainer}`}>
                <div className={styles.propertyTitle}>
                    <small className={`pre-title ${styles.preTitle}`}>Sacramento Residence</small>
                    <h1>{propertyDetail.addressName}</h1>
                    <p>{propertyDetail.addressCity}</p>
                    <div className={styles.propertyTags}>
                        <div className={`${styles.tag} ${styles.status}`}>{propertyDetail.status}</div>
                        <div className={`${styles.tag} ${styles.type}`}>{propertyDetail.type}</div>
                    </div>
                </div>
                <div className={styles.propertyPrice}>
                    <span>Offered at</span>
                    <h2>${(propertyDetail.price).toLocaleString('en-US')}</h2>
                </div>
            </div>
        </section>
    )
}

export default PropertyOverview