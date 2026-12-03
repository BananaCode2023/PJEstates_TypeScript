import type { Property } from '../../../modules/propertyType'
import PropertyContact from '../PropertyContact/PropertyContact'
import PropertyDescription from '../PropertyDescription/PropertyDescription'
import styles from './PropertyInformation.module.css'


function PropertyInformation ({propertyDetail}:{propertyDetail:Property}) {
    return (
        <section id={styles.propertyInformation}>
            <PropertyContact propertyDetail={propertyDetail}/>
            <PropertyDescription propertyDetail={propertyDetail}/>

            
        </section>
    )
}

export default PropertyInformation