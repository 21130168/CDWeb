import React, { useState, useEffect } from 'react';

const RealTimeClock = () => {
    // Khởi tạo state để lưu thời gian
    const [time, setTime] = useState(getCurrentTime());

    // Hàm lấy thời gian hiện tại
    function getCurrentTime() {
        const now = new Date();
        const daysOfWeek = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
        const day = daysOfWeek[now.getDay()]; // Lấy thứ trong tuần
        const date = now.getDate(); // Ngày trong tháng
        const month = now.getMonth() + 1; // Tháng (0-11, nên cần +1)
        const year = now.getFullYear(); // Năm
        const hours = now.getHours().toString().padStart(2, '0'); // Giờ (thêm 0 nếu cần)
        const minutes = now.getMinutes().toString().padStart(2, '0'); // Phút (thêm 0 nếu cần)
        const seconds = now.getSeconds().toString().padStart(2, '0'); // Giây (thêm 0 nếu cần)

        return `${day}, ${date}/${month}/${year} ${hours}:${minutes}:${seconds}`;
    }

    useEffect(() => {
        // Hàm cập nhật thời gian mỗi giây
        const timer = setInterval(() => {
            setTime(getCurrentTime());
        }, 1000);

        // Dọn dẹp bộ đếm thời gian khi component bị unmount
        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <p>{time}</p>
        </div>
    );
};

export default RealTimeClock;
