import React from 'react';
import Footers from "../Footer/Footers";
import Navbar from "../Navigation/navbar";

const About = () => {
    return (
        <><Navbar></Navbar>
            <div className="container mt-5">
                <h1 style={{marginTop: '100px', textAlign: 'center'}}>Giới Thiệu</h1>
                <p style={{fontSize: '18px', lineHeight: '1.6'}}>
                    Chào mừng bạn đến với <strong>Shop Sneaker</strong> – điểm đến lý tưởng dành cho những ai đam mê thời
                    trang và phong cách!
                    <br/><br/>
                    Tại Shop Sneaker, chúng tôi chuyên cung cấp các mẫu giày thời trang chất lượng cao dành cho cả nam và
                    nữ. Từ giày thể thao năng động, sneaker cá tính, đến giày da sang trọng và giày cao gót thanh lịch –
                    tất cả đều được chọn lọc kỹ lưỡng từ các thương hiệu uy tín trong và ngoài nước.
                    <br/><br/>
                    Với phương châm <em>"Chất lượng là ưu tiên hàng đầu – Khách hàng là trung tâm"</em>, chúng tôi luôn
                    nỗ lực mang đến sản phẩm tốt nhất cùng dịch vụ chăm sóc khách hàng tận tâm.
                    <br/><br/>
                    ✅ Sản phẩm chính hãng 100%
                    <br/>
                    ✅ Giá cả hợp lý – nhiều chương trình ưu đãi
                    <br/>
                    ✅ Đổi trả linh hoạt – giao hàng toàn quốc
                    <br/><br/>
                    Cảm ơn bạn đã tin tưởng và lựa chọn Shop Sneaker. Chúc bạn có những trải nghiệm mua sắm tuyệt vời
                    cùng chúng tôi!
                </p>

            </div>
            <hr/>
            <Footers></Footers>
        </>
    );
};

export default About;
