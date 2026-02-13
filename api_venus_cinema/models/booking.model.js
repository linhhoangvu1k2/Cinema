const db = require("../config/db");

const Booking = {
    create: (bookingData, callback) => {
        const { userId, showtimeId, totalAmount, seatIds } = bookingData;

        // Bắt đầu một transaction
        db.beginTransaction(err => {
            if (err) {
                return callback(err);
            }

            // 1. Chèn dữ liệu vào bảng `Bookings`
            const bookingQuery = 'INSERT INTO Bookings (user_id, showtime_id, total_amount, status) VALUES (?, ?, ?, ?)';
            // Mặc định status là 'Chờ xử lý'
            db.query(bookingQuery, [userId, showtimeId, totalAmount, 'Chờ xử lý'], (err, bookingResult) => {
                if (err) {
                    // Nếu lỗi, rollback (hủy bỏ) transaction
                    return db.rollback(() => callback(err));
                }

                const bookingId = bookingResult.insertId;
                const pricePerTicket = totalAmount / seatIds.length;

                // 2. Chuẩn bị dữ liệu để chèn vào bảng `Tickets` (bulk insert)
                const ticketValues = seatIds.map(seatId => [bookingId, seatId, pricePerTicket]);
                
                const ticketsQuery = 'INSERT INTO Tickets (booking_id, seat_id, price) VALUES ?';
                db.query(ticketsQuery, [ticketValues], (err, ticketsResult) => {
                    if (err) {
                        return db.rollback(() => callback(err));
                    }

                    // 3. Nếu tất cả thành công, commit transaction
                    db.commit(err => {
                        if (err) {
                            return db.rollback(() => callback(err));
                        }
                        
                        // Gửi lại bookingId cho controller
                        callback(null, { bookingId: bookingId });
                    });
                });
            });
        });
    }
};

module.exports = Booking;