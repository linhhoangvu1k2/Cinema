import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './BookTicket.module.scss';
import { getShowtimeDetails, getSeatMap } from '~/pages/services/api';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

const BookTicket = () => {
   const navigate = useNavigate();
   const { showtimeId } = useParams();

   const seatLayoutTemplate = useMemo(
      () => [
         { row: 'A', count: 12, aisles: [2, 9] },
         { row: 'B', count: 12, aisles: [2, 9] },
         { row: 'C', count: 12, aisles: [2, 9], isVip: true },
         { row: 'D', count: 12, aisles: [2, 9], isVip: true },
         { row: 'E', count: 12, aisles: [2, 9], isVip: true },
         { row: 'F', count: 12, aisles: [2, 9], isVip: true },
         { row: 'G', count: 12, aisles: [2, 9] },
         { row: 'H', count: 11, aisles: [2, 8] },
      ],
      [],
   );

   const PRICES = {
      Standard: 75000,
      VIP: 100000,
      Couple: 160000,
   };

   const [showtimeDetails, setShowtimeDetails] = useState(null);
   const [finalSeatMap, setFinalSeatMap] = useState([]);
   const [selectedSeats, setSelectedSeats] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      if (!showtimeId) return;

      const fetchDataAndMerge = async () => {
         try {
            setLoading(true);
            setError(null);
            const [details, apiSeats] = await Promise.all([getShowtimeDetails(showtimeId), getSeatMap(showtimeId)]);
            setShowtimeDetails(details);

            const apiSeatsMap = new Map(apiSeats.map((seat) => [`${seat.row_char}${seat.seat_number}`, seat]));
            const mergedSeatMap = seatLayoutTemplate.flatMap((rowData) =>
               Array.from({ length: rowData.count }, (_, i) => {
                  const seatNumber = i + 1;
                  const seatId = `${rowData.row}${seatNumber}`;
                  const apiSeat = apiSeatsMap.get(seatId);

                  if (apiSeat) {
                     return { ...apiSeat, id: apiSeat.id, isValid: true };
                  } else {
                     return {
                        id: seatId,
                        row_char: rowData.row,
                        seat_number: seatNumber,
                        type: rowData.isVip ? 'VIP' : 'Standard',
                        is_booked: true,
                        isValid: false,
                     };
                  }
               }),
            );
            setFinalSeatMap(mergedSeatMap);
         } catch (err) {
            setError('Không thể tải dữ liệu. Vui lòng thử lại.');
            console.error(err);
         } finally {
            setLoading(false);
         }
      };

      fetchDataAndMerge();
   }, [showtimeId, seatLayoutTemplate]);

   const seatsByRow = useMemo(() => {
      return finalSeatMap.reduce((acc, seat) => {
         const row = seat.row_char;
         if (!acc[row]) acc[row] = [];
         acc[row].push(seat);
         return acc;
      }, {});
   }, [finalSeatMap]);

   const handleSeatClick = (seat) => {
      if (!seat.isValid || seat.is_booked) return;
      const isSelected = selectedSeats.some((s) => s.id === seat.id);
      if (isSelected) {
         setSelectedSeats(selectedSeats.filter((s) => s.id !== seat.id));
      } else {
         const price = PRICES[seat.type] || PRICES['Standard'];
         setSelectedSeats([...selectedSeats, { ...seat, price }]);
      }
   };

   const totalPrice = selectedSeats.reduce((total, seat) => total + seat.price, 0);

   const handleConfirmation = () => {
      if (selectedSeats.length === 0) {
         alert('Vui lòng chọn ít nhất một ghế!');
         return;
      }

      const bookingDetails = {
         movieTitle: showtimeDetails.movie_title,
         cinema: `${showtimeDetails.cinema_name} - Phòng ${showtimeDetails.theater_id}`,
         date: new Date(showtimeDetails.start_time).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }),
         session: new Date(showtimeDetails.start_time).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
         seats: selectedSeats.map((s) => `${s.row_char}${s.seat_number}`).join(', '),
         totalAmount: totalPrice,
         priceBreakdown: [
            {
               type: `Vé (${selectedSeats.length})`,
               price: totalPrice > 0 ? totalPrice / selectedSeats.length : 0,
               quantity: selectedSeats.length,
               subtotal: totalPrice,
            },
         ],
         showtimeId: showtimeDetails.showtime_id,
         seatIds: selectedSeats.map((s) => s.id),
      };

      navigate('/confirmationpage', { state: { bookingDetails } });
   };

   return (
      <>
         <div className={styles.bookingContainer}>
            <div className={styles.progressBar}>
               <div className={`${styles.step} ${styles.active}`}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepLabel}>Chọn ghế</div>
               </div>
               <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepLabel}>Xác nhận</div>
               </div>
               <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepLabel}>Thành công</div>
               </div>
            </div>

            <div className={styles.mainContent}>
               <div className={styles.seatingChart}>
                  <h1 className={styles.title}>CHỌN GHẾ</h1>
                  <div className={styles.legend}>
                     <div className={styles.legendItem}>
                        <div className={`${styles.seat} ${styles.selected}`}></div>Ghế đang chọn
                     </div>
                     <div className={styles.legendItem}>
                        <div className={styles.seat}></div>Ghế có thể chọn
                     </div>
                     <div className={styles.legendItem}>
                        <div className={`${styles.seat} ${styles.vip}`}></div>Ghế VIP
                     </div>
                     <div className={styles.legendItem}>
                        <div className={`${styles.seat} ${styles.sold}`}></div>Ghế đã bán
                     </div>
                  </div>
                  <div className={styles.note}>Lưu ý: Để đặt vé online bạn có thể ngân hàng kích hoạt chức năng thanh toán qua internet</div>
                  <div className={styles.screenContainer}>
                     <div className={styles.screen}>SCREEN</div>
                  </div>

                  <div className={styles.seatsGrid}>
                     {loading && <div className={styles.statusMessage}>Đang tải sơ đồ ghế...</div>}
                     {error && <div className={`${styles.statusMessage} ${styles.error}`}>{error}</div>}
                     {!loading &&
                        !error &&
                        Object.keys(seatsByRow)
                           .sort()
                           .map((row) => (
                              <div key={row} className={styles.row}>
                                 <div className={styles.rowLabel}>{row}</div>
                                 {seatsByRow[row]
                                    .sort((a, b) => a.seat_number - b.seat_number)
                                    .map((seat) => {
                                       const aisleBefore = seatLayoutTemplate.find((r) => r.row === row)?.aisles.includes(seat.seat_number - 1);
                                       const isSelected = selectedSeats.some((s) => s.id === seat.id);
                                       const seatClassName = `
                                            ${styles.seat}
                                            ${seat.type === 'VIP' ? styles.vip : ''}
                                            ${seat.is_booked || !seat.isValid ? styles.sold : ''}
                                            ${isSelected ? styles.selected : ''}
                                        `;
                                       return (
                                          <React.Fragment key={seat.id}>
                                             {aisleBefore && <div className={styles.aisle}></div>}
                                             <div className={seatClassName} onClick={() => handleSeatClick(seat)}>
                                                {seat.seat_number}
                                             </div>
                                          </React.Fragment>
                                       );
                                    })}
                                 <div className={styles.rowLabel}>{row}</div>
                              </div>
                           ))}
                  </div>
               </div>

               <aside className={styles.sidebar}>
                  {showtimeDetails ? (
                     <div className={styles.movieInfo}>
                        <h2>{showtimeDetails.movie_title}</h2>
                        <p>
                           Chiếu lúc{' '}
                           <strong>
                              {new Date(showtimeDetails.start_time).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}{' '}
                              {new Date(showtimeDetails.start_time).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}
                           </strong>
                        </p>
                        <p>
                           Phòng {showtimeDetails.theater_id} - {showtimeDetails.cinema_name}
                        </p>
                     </div>
                  ) : (
                     <div className={styles.movieInfo}>
                        <h2>Đang tải...</h2>
                     </div>
                  )}
                  <div className={styles.orderSummary}>
                     <h3>ĐƠN HÀNG CỦA BẠN</h3>
                     <div className={styles.orderDetails}>
                        <div className={styles.selectedSeatsInfo}>
                           {selectedSeats.length === 0 ? (
                              <p>Vui lòng chọn ghế</p>
                           ) : (
                              <ul>
                                 {selectedSeats.map((seat) => (
                                    <li key={seat.id}>
                                       <span>
                                          Ghế {seat.row_char}
                                          {seat.seat_number} ({seat.type})
                                       </span>
                                       <span>{seat.price.toLocaleString('vi-VN')} VNĐ</span>
                                    </li>
                                 ))}
                              </ul>
                           )}
                        </div>
                        <div className={styles.total}>
                           <span>Tổng cộng:</span>
                           <span className={styles.totalPrice}>{totalPrice.toLocaleString('vi-VN')} VNĐ</span>
                        </div>
                     </div>
                     <button className={styles.confirmBtn} onClick={handleConfirmation}>
                        Xác nhận
                     </button>
                  </div>
               </aside>
            </div>
         </div>
      </>
   );
};

export default BookTicket;
