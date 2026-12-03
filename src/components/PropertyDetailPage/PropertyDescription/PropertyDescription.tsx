import type { Property } from '../../../modules/propertyType'
import PropertyContact from '../PropertyContact/PropertyContact'
import styles from './PropertyDescription.module.css'


function PropertyDescription ({propertyDetail}:{propertyDetail:Property}) {
    return (
        <div className={styles.propertyDescription}>
                <div className={styles.descriptionHeading}>
                    <small className={`pre-title ${styles.preTitle}`}>Property Description</small>
                </div>
                <div className={styles.descriptionBody}>
                    <h2>A refined Sacramento home with room to settle in.</h2>
                    <p>{propertyDetail.description}</p>
                </div>
        </div>
    )
}

export default PropertyDescription