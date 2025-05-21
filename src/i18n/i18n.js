import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {
                home: 'Home',
                product: 'Products',
                promotion: 'Promotions',
                cart: 'Cart',
                login: 'Login',
                register: 'Register',
                logout: 'Logout',
                myAccount: 'My Account',
                changePassword: 'Change Password',
                searchPlaceholder: 'Search...',
                deliveryNationwide: "Nationwide Delivery",
                freeShipping: "Free shipping for orders over 1,000,000 VND",
                warranty: "6-Month Warranty",
                genuine: "Genuine Products Guaranteed",
                gift: "Attractive Gifts",
                newProducts: "NEW PRODUCTS",
                latestNews: "Latest News",
                brandTitle: "Famous Brands",
                brandDesc: "We always bring customers the world's top brands",
                customerCare: 'Dedicated Customer Service',
                authenticityCommitment: 'Committed to genuine products from Europe, America...',
                monthlyPromotion: 'Huge and attractive monthly promotions',
                fashionTrends: 'Your source for the latest fashion trends',
                shoeSizeChart: 'Shoe Size Chart',
                note: 'Note',
                footLength: 'Actual foot length (Centimeters)',
                bestTimeToMeasure: '- The best time to measure your shoe size is at the end of the day,' +
                    ' when your feet are fully relaxed.',
                sizeDifferenceAdvice: '- If there is a size difference between your feet, choose shoes that fit the larger foot.',
                discount50For3: 'Get 50% off when you buy 3 items',
                adidasMidYearSale: 'Adidas Mid-Year Sale',
                explosiveDeals: 'Explosive Deals',
                endOfMonthSale: 'End-of-Month 50% Sale'

            },
        },
        vi: {
            translation: {
                home: 'Trang chủ',
                product: 'Sản phẩm',
                promotion: 'Khuyến mãi',
                cart: 'Giỏ hàng',
                login: 'Đăng nhập',
                register: 'Đăng ký',
                logout: 'Đăng xuất',
                myAccount: 'Tài khoản của tôi',
                changePassword: 'Đổi mật khẩu',
                searchPlaceholder: 'Tìm kiếm...',
                deliveryNationwide: "Giao hàng toàn quốc",
                freeShipping: "Miễn phí vận chuyển với các đơn hàng trị giá trên 1.000.000Đ",
                warranty: "Bảo hành 6 tháng",
                genuine: "Cam kết chính hãng",
                gift: "Quà tặng hấp dẫn",
                newProducts: "SẢN PHẨM MỚI",
                latestNews: "Tin mới nhất",
                brandTitle: "Thương hiệu nổi tiếng",
                brandDesc: "Chúng tôi luôn đem đến khách hàng những thương hiệu hàng đầu thế giới",
                customerCare: 'Dịch vụ chăm sóc khách hàng tận tâm',
                authenticityCommitment: 'Cam kết sản phẩm chính hãng từ Châu Âu, Châu Mỹ...',
                monthlyPromotion: 'Chương trình khuyến mãi cực lớn và hấp dẫn hàng tháng',
                fashionTrends: 'Nơi cập nhật những xu hướng thời trang mới nhất cho bạn',
                shoeSizeChart: 'Bảng đo size giày',
                note: 'Lưu ý',
                footLength: 'Chiều dài thực của bàn chân (Centimet)',
                bestTimeToMeasure: '- Thời gian tốt nhất để đo cỡ giày của bạn là vào lúc cuối ngày, ' +
                    'khi đôi chân của bạn được thư giãn hoàn toàn.',
                sizeDifferenceAdvice: '- Nếu có sai số giữa hai bàn chân, bạn hãy chọn đôi giày có cỡ bằng với chân lớn hơn của bạn.',
                discount50For3: 'Giảm 50% khi mua 3 sản phẩm',
                adidasMidYearSale: 'Adidas sale giữa năm',
                explosiveDeals: 'Bùng nổ ưu đãi',
                endOfMonthSale: 'Sale 50% cuối tháng',

            },
        },
    },
    lng: 'vi', // ngôn ngữ mặc định
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
