// import styles from './PropertyDetail.module.css'

import { useParams } from "react-router-dom"
import type { Property } from "../../modules/propertyType"
import FeaturedProperties from "../FeaturedProperties/FeaturedProperties"
import PropertyGallery from "./PropertyGallery/PropertyGallery"
import PropertyInformation from "./PropertyInformation/PropertyInformation"
import PropertyOverview from "./PropertyOverview/PropertyOverview"
import PropertyHighlights from "./PropertyHighlights/PropertyHighlights"

function PropertyDetail ({propertiesData}:{propertiesData: Property[]}) {

    const { id } = useParams();

    const propertyDetail = propertiesData.find(
        (property) => property.id === Number(id)
    )

    if (!propertyDetail) {
        return <h1>Property not found</h1>
    }

    return (
        <>
            <title>{`About ${propertyDetail.addressName}`}</title>

            <PropertyGallery propertyDetail={propertyDetail}/>
            <PropertyOverview propertyDetail={propertyDetail}/>
            <PropertyHighlights propertyDetail={propertyDetail}/>
            
            <PropertyInformation propertyDetail={propertyDetail}/>
            <FeaturedProperties propertiesData={propertiesData}/>
        </>
    )
}

export default PropertyDetail