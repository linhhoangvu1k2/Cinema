// models/showtime.model.js
const db = require("../config/db");

const Showtime = {
  // Tìm kiếm suất chiếu theo nhiều tiêu chí
  find: ({ movieId, cinemaId, date }, callback) => {
    // Bắt đầu câu query
    let query = `
      SELECT 
                s.id as showtime_id, 
                s.start_time, 
                s.end_time, 
                m.id as movie_id,
                m.title as movie_title, 
                m.poster_url,
                m.classification,
                t.id as theater_id,
                m.duration_minutes,
                t.name as theater_name,
                c.id as cinema_id, 
                c.name as cinema_name
            FROM Showtimes s
            JOIN Movies m ON s.movie_id = m.id
            JOIN Theaters t ON s.theater_id = t.id
            JOIN Cinemas c ON t.cinema_id = c.id
            WHERE 1=1
    `;
    const params = [];

    // Thêm điều kiện lọc nếu có
    if (movieId) {
      query += " AND s.movie_id = ?";
      params.push(movieId);
    }
    if (cinemaId) {
      query += " AND c.id = ?";
      params.push(cinemaId);
    }
    if (date) {
      query += " AND DATE(s.start_time) = ?";
      params.push(date);
    }

    query += " ORDER BY s.start_time ASC";

    db.query(query, params, callback);
  },

  // --- THÊM HÀM MỚI VÀO ĐÂY ---
  getDetailsById: (id, callback) => {
    const query = `
            SELECT 
                s.id as showtime_id,
                s.start_time,
                m.title as movie_title,
                m.classification,
                t.id as theater_id,
                c.name as cinema_name,
                c.id as cinema_id
            FROM Showtimes s
            JOIN Movies m ON s.movie_id = m.id
            JOIN Theaters t ON s.theater_id = t.id
            JOIN Cinemas c ON t.cinema_id = c.id
            WHERE s.id = ?
        `;
    db.query(query, [id], callback);
  },
  // ----------------------------

  // --- THÊM HÀM MỚI VÀO ĐÂY ---
  create: (newShowtime, callback) => {
    const query = `
        INSERT INTO Showtimes (movie_id, theater_id, start_time, end_time) 
        VALUES (?, ?, ?, ?)
    `;
    const params = [
      newShowtime.movie_id,
      newShowtime.theater_id,
      newShowtime.start_time,
      newShowtime.end_time,
    ];
    db.query(query, params, callback);
  },
  // ----------------------------

  // --- THÊM CÁC HÀM SỬA VÀ XÓA ---
  updateById: (id, showtime, callback) => {
    const query = `
        UPDATE Showtimes 
        SET movie_id = ?, theater_id = ?, start_time = ?, end_time = ?
        WHERE id = ?
    `;
    const params = [
      showtime.movie_id,
      showtime.theater_id,
      showtime.start_time,
      showtime.end_time,
      id,
    ];
    db.query(query, params, callback);
  },

  // Xóa suất chiếu theo ID
  deleteById: (id, callback) => {
    const query = "DELETE FROM Showtimes WHERE id = ?";
    db.query(query, [id], callback);
  },

  // Lấy toàn bộ ghế của phòng chiếu và các ghế đã được đặt của suất chiếu đó
  getSeatMap: (showtimeId, callback) => {
    // Query 1: Lấy tất cả các ghế trong phòng chiếu của suất chiếu này
    const allSeatsQuery = `
      SELECT id, row_char, seat_number, type 
      FROM Seats 
      WHERE theater_id = (SELECT theater_id FROM Showtimes WHERE id = ?)
    `;

    // Query 2: Lấy các ID ghế đã được đặt trong suất chiếu này
    const bookedSeatsQuery = `
      SELECT seat_id 
      FROM Tickets t
      JOIN Bookings b ON t.booking_id = b.id
      WHERE b.showtime_id = ? AND b.status = 'Confirmed'
    `;

    db.query(allSeatsQuery, [showtimeId], (err, allSeats) => {
      if (err) return callback(err);
      db.query(bookedSeatsQuery, [showtimeId], (err, bookedSeats) => {
        if (err) return callback(err);
        callback(null, { allSeats, bookedSeats });
      });
    });
  },
};

module.exports = Showtime;
