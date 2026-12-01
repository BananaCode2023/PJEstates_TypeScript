import type { Property } from '../../../modules/propertyType'
import styles from './PropertyHighlights.module.css'
import { TbBed } from "react-icons/tb";
import { TbBath } from "react-icons/tb";
import { TbRulerMeasure2 } from "react-icons/tb";
import { TbCalendarTime } from "react-icons/tb";

function PropertyHighlights ({propertyDetail}:{propertyDetail: Property}) {
    return (
        <section id={styles.propertyHighlights}>
            <div className={styles.highlightsContainer}>
                <small className={`pre-title ${styles.preTitle}`}>Property highlights</small>
                <div className={styles.highlightGrid}>
                    <div className={styles.gridCol}>
                        <TbBed/>
                        <div className={styles.gridText}>
                            <strong>{propertyDetail.beds}</strong>
                            <span>Bedrooms</span>
                        </div>
                    </div>
                    <div className={styles.gridCol}>
                        <TbBath/>
                        <div className={styles.gridText}>
                            <strong>{propertyDetail.baths}</strong>
                            <span>Bathrooms</span>
                        </div>
                    </div>
                    <div className={styles.gridCol}>
                        <TbRulerMeasure2/>
                        <div className={styles.gridText}>
                            <strong>{(propertyDetail.sqft).toLocaleString('en-US')}</strong>
                            <span>Square feet</span>
                        </div>
                    </div>
                    <div className={styles.gridCol}>
                        <TbCalendarTime/>
                        <div className={styles.gridText}>
                            <strong>{propertyDetail.yearBuilt}</strong>
                            <span>Year built</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PropertyHighlights