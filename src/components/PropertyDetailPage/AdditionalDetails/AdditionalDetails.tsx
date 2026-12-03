import type { Property } from '../../../modules/propertyType'
import styles from './AdditionalDetails.module.css'


function AdditionalDetails ({propertyDetail}:{propertyDetail:Property}) {
    return (
            <div className={styles.additionalDetails}>
                <div className={styles.additionalHeading}>
                    <small className={`pre-title ${styles.preTitle}`}>Property information</small>
                    <h2>Additional details</h2>
                </div>
                <div className={styles.additionalGrid}>
                    {propertyDetail.parkingAdditional === '-' ?
                    ''
                    :
                    (
                        <div className={styles.additionalDetail}>
                            <h3>Parking</h3>
                            <p>{propertyDetail.parkingAdditional}</p>
                        </div>
                    )}

                    {propertyDetail.accessibilityAdditional === '-' ?
                    ''
                    :
                    (
                        <div className={styles.additionalDetail}>
                            <h3>Rooms</h3>
                            <p>{propertyDetail.accessibilityAdditional}</p>
                        </div>
                    )}
                    
                    {propertyDetail.featuresAdditional === '-' ?
                    ''
                    :
                    (
                        <div className={styles.additionalDetail}>
                            <h3>Bedroom</h3>
                            <p>{propertyDetail.featuresAdditional}</p>
                        </div>
                    )}

                    {propertyDetail.lotAdditional === '-' ?
                    ''
                    :
                    (
                        <div className={styles.additionalDetail}>
                            <h3>Bathroom</h3>
                            <p>{propertyDetail.lotAdditional}</p>
                        </div>
                    )}

                    {propertyDetail.detailsAdditional === '-' ?
                    ''
                    :
                    (
                        <div className={styles.additionalDetail}>
                            <h3>Dining Room</h3>
                            <p>{propertyDetail.detailsAdditional}</p>
                        </div>
                    )}
                </div>
            </div>
    )
}

export default AdditionalDetails