import {useSelector} from "react-redux";
import React from "react";
import "../Styles/CartInfo.css";
import '../../i18n/i18n';
import {useTranslation} from "react-i18next";

const loadCart=()=>{
    return JSON.parse(sessionStorage.getItem('cart'))??[];
}

export function CartInfo() {
    const cart = useSelector(state => state.cart);
    const currentUser = useSelector(state => state.currentUser);
    const { t, i18n } = useTranslation();

    if(currentUser != null) {
        if(cart != null){
            const countItem = cart.products.length;
            return ( <p className="ms-2 ">{t('cart')}({countItem})</p>);
        }else {
            return ( <p className="ms-2">{t('cart')}(0)</p>);
        }
    }else {
        return ( <p className="ms-2">{t('cart')}</p>);
    }
}