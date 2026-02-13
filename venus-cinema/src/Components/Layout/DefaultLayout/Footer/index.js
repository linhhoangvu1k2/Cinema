// frontend/src/components/Footer.js

import React from 'react';
import { Link } from 'react-router-dom'; // Import Link nếu bạn muốn các liên kết điều hướng trong app
import './Footer.Module.scss'; // File CSS riêng cho Footer

function Footer() {
   return (
      <footer className="footer pt-5">
         <div className="container">
            <div className="logo_footer">
               {/* Sử dụng đường dẫn trực tiếp cho logo, hoặc bạn có thể đặt trong public/ */}
               <img src="https://www.venuscinema.vn/uploaded/logo/logo-footer.png" alt="Venus Cinema" />
               {/* Bạn thay link ảnh logo ở đây */}
            </div>
            <div className="d-flex justify-content-center m-4 footer-main-content">
               {' '}
               {/* Thêm class để dễ dàng tùy chỉnh flexbox */}
               {/* Cột 1: Thông tin rạp */}
               <div className="col-md-4 footer-col">
                  <h5>VENUS CINEMA HẢI DƯƠNG</h5>
                  <p>
                     <i className="fas fa-map-marker-alt"></i>Địa chỉ: 363 Nguyễn Văn Linh, P. Phạm Ngũ Lão, TP Hải Dương
                  </p>
                  <p>
                     <i className="fas fa-phone-alt"></i>Số điện thoại: 0904425435
                  </p>
                  <p>
                     Website:{' www.venuscinema.vn '}
                     {/* <a href="https://www.venuscinema.vn" target="_blank" rel="noopener noreferrer">
                        www.venuscinema.vn
                     </a> */}
                  </p>{' '}
                  {/* Sử dụng <a> cho link ngoài */}
                  <h5 className="mt-4">VENUS CINEMA HÒA BÌNH</h5>
                  <p>
                     <i className="fas fa-map-marker-alt"></i>Địa chỉ: Tầng 4, TTTM Vincom, P. Đồng Tiến, TP Hòa Bình
                  </p>
                  <p>
                     <i className="fas fa-phone-alt"></i>Số điện thoại: 0788425435
                  </p>
                  <p>
                     Website:{' www.venuscinema.vn '}
                     {/* <a href="https://www.venuscinema.vn" target="_blank" rel="noopener noreferrer">
                        www.venuscinema.vn
                     </a> */}
                  </p>{' '}
                  <h5 className="mt-4">VENUS CINEMA HÀ GIANG</h5>
                  <p>
                     <i className="fas fa-map-marker-alt"></i>Địa chỉ: Tầng 4, TTTM Vincom Hà Giang
                  </p>
                  <p>
                     <i className="fas fa-phone-alt"></i>Số điện thoại: 0867425435
                  </p>
                  <p>
                     Website:{' www.venuscinema.vn '}
                     {/* <a href="https://www.venuscinema.vn" target="_blank" rel="noopener noreferrer">
                        www.venuscinema.vn
                     </a> */}
                  </p>{' '}
               </div>
               {/* Cột 2: Về Venus */}
               <div className="col-md-2 footer-col">
                  <h5>VỀ VENUS CINEMA</h5>
                  {/* Sử dụng Link của React Router cho các link nội bộ */}
                  <Link to="/about/cinemas">› Hệ thống Rạp</Link>
                  <Link to="/about/cooperation">› Hợp tác triển khai hệ thống</Link>
                  <a href="https://www.youtube.com/@venuscinemaofficial" target="_blank" rel="noopener noreferrer">
                     › Youtube Channel
                  </a>
                  <Link to="/careers">› Tuyển dụng</Link>
               </div>
               {/* Cột 3: Quy định và Cột 4: Chính sách bảo mật */}
               <div className="col-md-3 footer-col">
                  <div className="policy-section">
                     <h5>QUY ĐỊNH CHÍNH SÁCH</h5>
                     <Link to="/policy/member-rules">› Quy định thành viên</Link>
                     <Link to="/policy/terms">› Điều khoản</Link>
                     <Link to="/policy/theater-rules">› Nội quy rạp</Link>
                  </div>
                  <div className="mt-4 policy-section">
                     <h5>CHÍNH SÁCH BẢO MẬT</h5>
                     <Link to="/privacy/general-terms">› Điều khoản chung</Link>
                     <Link to="/privacy/policy">› Chính sách bảo mật</Link>
                     <Link to="/privacy/return-policy">› Chính sách kiểm hàng, đổi trả/hoàn tiền</Link>
                     <Link to="/privacy/delivery-policy">› Chính sách giao nhận</Link>
                     <Link to="/privacy/payment-policy">› Chính sách thanh toán</Link>
                  </div>
               </div>
               {/* Cột 5: Fanpage */}
               <div className="cot5">
                  <h5>FACEBOOK</h5>
                  <a href="https://www.facebook.com/VenusCinemaHaiDuong" target="_blank" rel="noopener noreferrer">
                     <i className="fab fa-facebook"></i> FANPAGE VENUS HẢI DƯƠNG
                  </a>
                  <a href="https://www.facebook.com/VenusCinemaHoaBinh" target="_blank" rel="noopener noreferrer">
                     <i className="fab fa-facebook"></i> FANPAGE VENUS HÒA BÌNH
                  </a>
                  <a href="https://www.facebook.com/VenusCinemaHaGiang" target="_blank" rel="noopener noreferrer">
                     <i className="fab fa-facebook"></i> FANPAGE VENUS HÀ GIANG
                  </a>
                  <a href="https://www.facebook.com/VenusCinemaChiLinh" target="_blank" rel="noopener noreferrer">
                     <i className="fab fa-facebook"></i> FANPAGE VENUS CHÍ LINH
                  </a>
                  <img
                     src="https://www.venuscinema.vn/images/tbbct200.png"
                     alt="Đã thông báo Bộ Công Thương"
                     // className="cert-img mt-3"
                  />
               </div>
            </div>
         </div>

         {/* Dưới cùng */}
         <div className="bottom-bar mt-4">
            <div className="company-info-text">
               {' '}
               {/* Đổi style inline thành class */}
               <p>
                  <strong>CÔNG TY TNHH THƯƠNG MẠI VÀ DỊCH VỤ GIẢI TRÍ SAO KIM</strong>
               </p>
               <p>Mã số thuế: 0801136845, ngày cấp 2/4/2015, Nơi cấp Sở KH&ĐT tỉnh Hải Dương</p>
            </div>
         </div>
         <div className="bottom-footer d-flex justify-content-around">
            <div className="copyright-text">
               {' '}
               {/* Đổi style inline thành class */}
               <p className="d-flex justify-content-start">© {new Date().getFullYear()}, ALL RIGHTS RESERVED.</p>
            </div>
            <div className="social-icons mt-2 d-flex justify-content-end">
               {/* Đảm bảo các icon Font Awesome đã được import hoặc CDN đã thêm vào index.html */}
               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook-f"></i>
               </a>
               <a href="https://plus.google.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-google-plus-g"></i>
               </a>
               <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-youtube"></i>
               </a>
               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin-in"></i>
               </a>
            </div>
         </div>
      </footer>
   );
}

export default Footer;
