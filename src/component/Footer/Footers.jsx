import React from "react";
import 'font-awesome/css/font-awesome.css'
import {Link} from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footers =() =>{
    const { t, i18n } = useTranslation();
    return(
        <div className="">
            <footer className="text-center text-lg-start ">
                <section className="">
                    <div className="container text-center text-md-start ">
                        <div className="row mt-3">
                            <div className="col-md-8 col-lg-4 col-xl-3 mx-auto mb-4">
                                <h6 className="text-uppercase fw-bold fs-4 ">
                                    <i className="fa fa-gem me-3"></i>
                                  <Link to="/" className="text-reset">Shop Sneaker</Link>
                                    {/*<Link to="/home" Shop Shoes</Link>*/}
                            </h6>
                            <div className="">
                                    <p><i className="fa fa-clock-o me-3" aria-hidden="true"></i>8AM - 10PM</p>
                                    <p><i className="fa fa-location-arrow me-3"></i> {t('storeAddress')} </p>
                                    <p><i className="fa fa-envelope me-3"></i>shopShoes@gmail.com</p>
                                    <p><i className="fa fa-phone me-3" aria-hidden="true"></i> 0982.997.698</p>

                                </div>
                            </div>
                            <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                                <h6 className="text-uppercase fw-bold mb-4">
                                    {t('category')}
                                </h6>
                                <p>
                                    <a href="#" className="text-reset">Bitis</a>
                                </p>
                                <p>
                                    <a href="#" className="text-reset">Adidas</a>
                                </p>
                                <p>
                                <a href="#" className="text-reset">Puma</a>
                                </p>
                                <p>
                                    <a href="#" className="text-reset">Nike</a>
                                </p>
                            </div>

                            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                                <h6 className="text-uppercase fw-bold mb-4">{t('aboutUs')}</h6>
                                <p><Link to="/about"  onClick={() => window.scrollTo(0, 0)} className="text-reset">{t('introduction')}</Link></p>
                                <p>
                                    <a href="#" className="text-reset">{t('guild')}</a>
                                </p>
                                <p><Link to="/security"  onClick={() => window.scrollTo(0, 0)} className="text-reset">{t('privacyPolicy')}</Link></p>
                                <p>
                                    <Link to="/rules"  onClick={() => window.scrollTo(0, 0)} className="text-reset">{t('termsOfUse')}</Link>
                                </p>
                            </div>
                            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                                <h6 className="text-uppercase fw-bold mb-4">{t('customer')}</h6>
                                <p> <Link to="/warranty"  onClick={() => window.scrollTo(0, 0)} className="text-reset">{t('returnPolicy')}</Link></p>
                                <p> <Link to="/warranty"  onClick={() => window.scrollTo(0, 0)} className="text-reset">{t('warrantyPolicy')}</Link></p>
                                <p className="text-muted">{t('promotions')}</p>
                            </div>
                        </div>
                    </div>
                </section>
                <hr/>
                <div className="text-center pb-lg-2">
                    © 2025 Copyright:<a className="text-reset fw-bold" href="">ShopSneaker</a>
                </div>
            </footer>
        </div>
    );
}
export default Footers;