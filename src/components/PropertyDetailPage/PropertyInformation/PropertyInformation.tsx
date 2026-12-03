import type { Property } from '../../../modules/propertyType'
import PropertyContact from '../PropertyContact/PropertyContact'
import styles from './PropertyInformation.module.css'


function PropertyInformation ({propertyDetail}:{propertyDetail:Property}) {
    return (
        <section id={styles.propertyInformation}>
            <PropertyContact propertyDetail={propertyDetail}/>
            <div className={styles.propertyDescription}>
                <div className={styles.descriptionHeading}>
                    <small className={`pre-title ${styles.preTitle}`}>Property Description</small>
                    <h2>A closer look</h2>
                </div>
                <div className={styles.descriptionBody}>
                    <h3>A refined Sacramento home with room to settle in.</h3>
                    <p>{propertyDetail.description}</p>
                </div>
            </div>
        </section>
    )
}

export default PropertyInformation