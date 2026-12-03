import type { Property } from '../../../modules/propertyType'
import AdditionalDetails from '../AdditionalDetails/AdditionalDetails'
import InteriorDetails from '../InteriorDetails/InteriorDetails'
import PropertyContact from '../PropertyContact/PropertyContact'
import PropertyDescription from '../PropertyDescription/PropertyDescription'
import styles from './PropertyInformation.module.css'


function PropertyInformation ({propertyDetail}:{propertyDetail:Property}) {
    return (
        <section id={styles.propertyInformation}>
            <PropertyContact propertyDetail={propertyDetail}/>
            <PropertyDescription propertyDetail={propertyDetail}/>
            <InteriorDetails propertyDetail={propertyDetail}/>
            <AdditionalDetails propertyDetail={propertyDetail}/>

            {/* <div className={styles.interiorDetails}>
                <div className={styles.interiorHeading}>
                    <small className={`pre-title ${styles.preTitle}`}>Property information</small>
                    <h2>Interior details</h2>
                </div>
                <div className={styles.interiorGrid}>
                    {propertyDetail.bedroomsBathroomsInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Bedrooms & Bathrooms</h3>
                            <p>{propertyDetail.bedroomsBathroomsInterior}</p>
                        </div>
                    )}

                    {propertyDetail.roomsInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Rooms</h3>
                            <p>{propertyDetail.roomsInterior}</p>
                        </div>
                    )}
                    
                    {propertyDetail.bedroomInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Bedroom</h3>
                            <p>{propertyDetail.bedroomInterior}</p>
                        </div>
                    )}

                    {propertyDetail.bathroomInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Bathroom</h3>
                            <p>{propertyDetail.bathroomInterior}</p>
                        </div>
                    )}

                    {propertyDetail.diningRoomInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Dining Room</h3>
                            <p>{propertyDetail.diningRoomInterior}</p>
                        </div>
                    )}
                    
                    {propertyDetail.kitchenInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Kitchen</h3>
                            <p>{propertyDetail.kitchenInterior}</p>
                        </div>
                    )}
                    
                    {propertyDetail.heatingInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Heating</h3>
                            <p>{propertyDetail.heatingInterior}</p>
                        </div>
                    )}
                    
                    {propertyDetail.coolingInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Cooling</h3>
                            <p>{propertyDetail.coolingInterior}</p>
                        </div>
                    )}

                    {propertyDetail.appliancesInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Appliances</h3>
                            <p>{propertyDetail.appliancesInterior}</p>
                        </div>
                    )}

                    {propertyDetail.featuresInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Features</h3>
                            <p>{propertyDetail.featuresInterior}</p>
                        </div>
                    )}

                    {propertyDetail.interiorAreaInterior === '-' ?
                    ''
                    :
                    (
                        <div className={styles.interiorDetail}>
                            <h3>Interior Area</h3>
                            <p>{propertyDetail.interiorAreaInterior}</p>
                        </div>
                    )}
                </div>
            </div> */}
        </section>
    )
}

export default PropertyInformation