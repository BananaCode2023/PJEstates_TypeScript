import type { Property } from '../../../modules/propertyType'
import { DarkBtn } from '../../Buttons/DarkBtn'
import styles from './PropertyContact.module.css'
import { RiArrowRightLine } from "react-icons/ri";
import { MdLocalPhone } from "react-icons/md";
import { LuMail } from "react-icons/lu";
import { SiZillow } from "react-icons/si";

function PropertyContact ({propertyDetail}:{propertyDetail:Property}) {
    return (
        <section id={styles.propertyContact}>
            <div className={styles.contactContainer}>
                <div className={`${styles.contactCol} ${styles.contactAgent}`}>
                    <small className={`pre-title ${styles.preTitle}`}>Listing agent{propertyDetail.agents.length > 1 ? 's' : ''}</small>
                    
                    {propertyDetail.agents.map((agent, index) => {
                        return (
                        <div className={styles.agentCard} key={index}>
                            <div className={styles.cardHeader}>
                                <div className={styles.agentImg}>
                                    <img src="/PJEstatesLogo.png" alt="agent-image" />
                                </div>
                                <div className={styles.agentInfo}>
                                    <h2>{agent}</h2>
                                    <p>Real Estate Agent</p>
                                    <span>CA DRE# {propertyDetail.agentLicenses[index]}</span>
                                </div>
                            </div>
                            <div className={styles.cardFooter}>
                                <DarkBtn 
                                    path={``} 
                                    linkText={'Contact Agent'} 
                                    rightIcon={<RiArrowRightLine />}
                                />
                                <div className={styles.agentSocials}>
                                    <a href=''>
                                        <MdLocalPhone/>
                                    </a>
                                    <a href=''>
                                        <LuMail />
                                    </a>
                                    <a href=''>
                                        <SiZillow />
                                    </a>
                                </div>
                            </div>

                        </div> 
                        )
                    })}
                        
                </div>
                <div className={`${styles.contactCol} ${styles.contactForm}`}>
                    <small className={`pre-title ${styles.preTitle}`}>Request more info</small>
                    <h2>Interested in this property?</h2>
                    <form>
                        <input className={styles.name} type="text" placeholder='Your name' />
                        <input className={styles.email} type="text" placeholder='Email address' />
                        <input className={styles.phone} type="text" placeholder='Phone number' />
                        <textarea className={styles.message} placeholder={`I'm interested in ${propertyDetail.addressName}`} />
                        <button className={styles.submitBtn}>
                            Send request <RiArrowRightLine />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default PropertyContact