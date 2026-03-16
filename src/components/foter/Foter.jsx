import React from 'react'
import "./footer.css"
import { FaPhoneVolume } from 'react-icons/fa';
import { MdOutlineMail } from 'react-icons/md';
import { IoLocationSharp } from 'react-icons/io5';
function Footer() {
    return (
        <>
        

            <footer className="footer">
                <div className="footer-top">
                    <div className="container">
                        <div className="footer-contact">
                            <div className="contact-item">
                               
                                <img src="/public/imgs/hero1.png" alt="" />
                            </div>
                            <div className="contact-item">
                                <IoLocationSharp />
                                <p>70 West Buckingham Ave. Farmingdale, NY 11735</p>
                            </div>
                            <div className="contact-item">
                                <MdOutlineMail />
                                <p>contact@greenshop.com</p>
                            </div>
                            <div className="contact-item">
                                <FaPhoneVolume />
                                <p>+88 01911 717 490</p>
                            </div>
                        </div>
                    </div>
                </div>

        




            </footer>
        </>
    )
}

export default Footer;