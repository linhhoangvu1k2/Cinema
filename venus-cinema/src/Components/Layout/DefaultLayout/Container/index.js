import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import './Container.scss';

// Import CSS gốc của react-slick (nếu chưa có ở global)
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import { getMovies, getPromotions, getNews } from '~/pages/services/api';

function Container() {
   const [allMovies, setAllMovies] = useState([]);
   const [loading, setLoading] = useState(true);
   const [activeTab, setActiveTab] = useState('showing');
   const sliderRef = useRef(null);

   // MỚI: Thêm state cho promotions
   const [promotions, setPromotions] = useState([]);
   const [promotionsLoading, setPromotionsLoading] = useState(true);

   // MỚI: Thêm state cho news/events ở body 4
   const [newsItems, setNewsItems] = useState([]);
   const [newsLoading, setNewsLoading] = useState(true);

   const [currentSlide, setCurrentSlide] = useState(0);
   const bannerImages = [
      'https://www.venuscinema.vn/uploaded/slideshow/banner-doi-san-quy.jpg',
      'https://www.venuscinema.vn/uploaded/slideshow/banner-doremon-rap-venus-cinema.jpg',
      'https://www.venuscinema.vn/uploaded/slideshow/banner-3-mat-lat-keo.jpg',
   ];

   // Banner tự đổi ảnh
   useEffect(() => {
      const interval = setInterval(() => {
         setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
      }, 5000);
      return () => clearInterval(interval);
   }, []);

   // MỚI: Thêm useEffect để lấy dữ liệu promotions từ API
   useEffect(() => {
      const fetchPromotions = async () => {
         setPromotionsLoading(true);
         try {
            const promotionsData = await getPromotions();
            console.log('Dữ liệu promotions từ API:', promotionsData);
            setPromotions(promotionsData.details || []);
         } catch (err) {
            console.error('Lỗi khi tải danh sách khuyến mại:', err);
            setPromotions([]);
         } finally {
            setPromotionsLoading(false);
         }
      };
      fetchPromotions();
   }, []);

   // MỚI: Thêm useEffect để lấy dữ liệu cho body 4
   useEffect(() => {
      const fetchNews = async () => {
         setNewsLoading(true);
         try {
            // Giả sử API trả về một object có chứa mảng 'details'
            const newsData = await getNews();
            setNewsItems(newsData.details || []);
         } catch (err) {
            console.error('Lỗi khi tải danh sách tin tức:', err);
            setNewsItems([]);
         } finally {
            setNewsLoading(false);
         }
      };
      fetchNews();
   }, []);

   // Gọi API lấy danh sách phim
   useEffect(() => {
      const fetchMovies = async () => {
         setLoading(true);
         try {
            const moviesData = await getMovies();
            setAllMovies(moviesData || []);
         } catch (err) {
            console.error('Lỗi khi tải danh sách phim:', err);
            setAllMovies([]);
         } finally {
            setLoading(false);
         }
      };
      fetchMovies();
   }, []);

   const handleTabChange = (tab) => {
      setActiveTab(tab);
   };

   const now = new Date();
   const nowPlayingMovies = allMovies.filter((movie) => {
      try {
         return new Date(movie.release_date) <= now;
      } catch {
         return true;
      }
   });
   const upcomingMovies = allMovies.filter((movie) => {
      try {
         return new Date(movie.release_date) > now;
      } catch {
         return false;
      }
   });

   const moviesToDisplay = activeTab === 'showing' ? nowPlayingMovies : upcomingMovies;

   const slidesToShow = Math.min(5, Math.max(1, moviesToDisplay.length));

   const promoSliderSettings = {
      dots: false,
      infinite: promotions.length > 3,
      speed: 500,
      slidesToShow: 3, // Hiển thị 3 mục
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 4000, // Chạy chậm hơn một chút
      arrows: false, // Ẩn mũi tên cho gọn
      responsive: [
         { breakpoint: 992, settings: { slidesToShow: 2 } },
         { breakpoint: 768, settings: { slidesToShow: 1 } },
      ],
   };

   const movieSliderSettings = {
      dots: true,
      infinite: moviesToDisplay.length > slidesToShow,
      speed: 500,
      slidesToShow,
      slidesToScroll: 1,
      autoplay: moviesToDisplay.length > 1,
      autoplaySpeed: 3000,
      adaptiveHeight: false,
      variableWidth: false,
      arrows: true,
      responsive: [
         { breakpoint: 1200, settings: { slidesToShow: Math.min(4, moviesToDisplay.length) } },
         { breakpoint: 992, settings: { slidesToShow: Math.min(3, moviesToDisplay.length) } },
         { breakpoint: 768, settings: { slidesToShow: Math.min(2, moviesToDisplay.length) } },
         { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
   };

   // Reset slider khi đổi tab
   useEffect(() => {
      if (sliderRef.current && sliderRef.current.slickGoTo) {
         sliderRef.current.slickGoTo(0);
      }
   }, [activeTab, moviesToDisplay.length]);

   const handleImgError = (e) => {
      e.currentTarget.onerror = null;
      e.currentTarget.src = '/default-poster.jpg';
   };

   return (
      <>
         {/* body1: Slideshow */}
         <div className="body_1">
            <div id="slideshow">
               {bannerImages.map((src, index) => (
                  <img key={index} src={src} className={index === currentSlide ? 'active' : ''} alt={`Slide ${index + 1}`} />
               ))}
            </div>
         </div>

         {/* body2: Phim Đang Chiếu / Phim Sắp Chiếu */}
         <div className="background_body2">
            <div className="container text-center text-white">
               <div className="button_click">
                  <button className={`button-custom m-3 ${activeTab === 'showing' ? 'active' : ''}`} onClick={() => handleTabChange('showing')}>
                     Phim Đang Chiếu
                  </button>
                  <button className={`button-custom m-3 ${activeTab === 'coming' ? 'active' : ''}`} onClick={() => handleTabChange('coming')}>
                     Phim Sắp Chiếu
                  </button>
               </div>

               <div className="movie-carousel-container">
                  {loading ? (
                     <p>Đang tải phim...</p>
                  ) : moviesToDisplay && moviesToDisplay.length > 0 ? (
                     <Slider ref={sliderRef} key={`${activeTab}-${moviesToDisplay.length}`} {...movieSliderSettings}>
                        {moviesToDisplay
                           .filter((movie) => !!movie.poster_url)
                           .map((movie) => (
                              <div key={movie.id ?? movie.slug ?? Math.random()} className="movie-card-slide">
                                 <Link to={`/movie/${movie.id}`} className="movie-card-link">
                                    <img src={movie.poster_url} onError={handleImgError} className="movie-img" alt={movie.title} />
                                    <p className="movie-title">{movie.title}</p>
                                 </Link>
                                 <Link to={`/movie/${movie.id}`} className="button-link">
                                    <button className="btn btn-book">
                                       <i className="fa-solid fa-ticket" /> Mua vé ngay
                                    </button>
                                 </Link>
                              </div>
                           ))}
                     </Slider>
                  ) : (
                     <p>Chưa có phim nào trong mục này.</p>
                  )}
               </div>
            </div>
         </div>

         {/* === PHẦN BODY_3 ĐƯỢC THAY THẾ HOÀN TOÀN === */}
         <div className="body_3">
            <section className="section">
               <h2>ƯU ĐÃI & SỰ KIỆN</h2>
               <p>Rất nhiều ưu đãi lớn đang đón chờ bạn tại hệ thống rạp Venus Cinema</p>

               {/* MỚI: Thêm slider cho promotions */}
               <div className="promo-carousel-container">
                  {promotionsLoading ? (
                     <p>Đang tải ưu đãi...</p>
                  ) : promotions && promotions.length > 0 ? (
                     <Slider {...promoSliderSettings}>
                        {promotions.map((promo) => (
                           <div key={promo.id} className="promo-card-slide">
                              <Link to={`/promotions/${promo.id}`}>
                                 <img src={promo.image_url} className="promo-img" alt={promo.title} />
                                 <div className="promo-caption">{promo.title_item}</div>
                              </Link>
                           </div>
                        ))}
                     </Slider>
                  ) : (
                     <p>Hiện chưa có ưu đãi nào.</p>
                  )}
               </div>
            </section>
         </div>
         {/* === KẾT THÚC PHẦN THAY THẾ BODY_3 === */}

         {/* === PHẦN BODY_4 ĐƯỢC THAY THẾ === */}
         <div className="background_body4">
            <div className="container">
               <h2 className="header-green">ƯU ĐÃI - KHUYẾN MẠI</h2>
               <p className="header-subtext">{/* ... nội dung tĩnh giữ nguyên ... */}</p>

               {/* MỚI: Thay thế phần nội dung tĩnh bằng JSX động */}
               <div id="promoCarousel" className="promo-carousel-container">
                  {newsLoading ? (
                     <p style={{ color: 'white', textAlign: 'center' }}>Đang tải tin tức...</p>
                  ) : newsItems && newsItems.length > 0 ? (
                     <div className="promo-items-wrapper">
                        {newsItems.map((item) => (
                           <div key={item.id} className="promo-item text-center">
                              <img src={item.image_url} alt={item.title_item} className="d-block mx-auto" />
                              <div className="carousel-caption">
                                 <h6>{item.title_item}</h6>
                                 <p>{item.content_item}</p>
                              </div>
                           </div>
                        ))}
                     </div>
                  ) : (
                     <p style={{ color: 'white', textAlign: 'center' }}>Hiện chưa có tin tức nào.</p>
                  )}
               </div>
            </div>
         </div>
         {/* === KẾT THÚC PHẦN THAY THẾ BODY_4 === */}
      </>
   );
}

export default Container;
