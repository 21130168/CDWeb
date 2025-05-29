import React from 'react';
import {Link} from "react-router-dom";
import SidebarAdmin from "./SidebarAdmin";
import RealTimeClock from "../RealTimeClock/RealTimeClock";
const HomeAdmin = () => {
    return (
        <div className="d-flex">
            <SidebarAdmin/>
            <div className="flex-grow-1 p-4 bg-light w-100" style={{minHeight: '100vh'}}>
                <p className="text-center fs-1 text-uppercase mt-5">Chào mừng quản trị viên</p>
                <div className="text-center fs-3">
                    <RealTimeClock></RealTimeClock>
                </div>

            </div>

        </div>


    )

}
export default HomeAdmin;