// controllers/showtime.controller.js
const Showtime = require('../models/showtime.model');

// Ví dụ: GET /api/showtimes?movieId=1&cinemaId=2&date=2025-10-06
exports.findShowtimes = (req, res) => {
  const filters = {
    movieId: req.query.movieId,
    cinemaId: req.query.cinemaId,
    date: req.query.date
  };

  Showtime.find(filters, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};


// --- THÊM HÀM MỚI VÀO ĐÂY ---
exports.getShowtimeDetails = (req, res) => {
    const showtimeId = req.params.id;
    Showtime.getDetailsById(showtimeId, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Showtime not found" });
        res.json(results[0]);
    });
};
// ----------------------------

exports.getSeatMap = (req, res) => {
  const showtimeId = req.params.id;
  Showtime.getSeatMap(showtimeId, (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    
    // Xử lý dữ liệu để client dễ dàng hiển thị
    const bookedSeatIds = new Set(data.bookedSeats.map(s => s.seat_id));
    const seatMap = data.allSeats.map(seat => ({
      ...seat,
      is_booked: bookedSeatIds.has(seat.id)
    }));
    
    res.json(seatMap);
  });
};

exports.createShowtime = (req, res) => {
    // Lấy dữ liệu từ body của request
    const { movie_id, theater_id, start_time, end_time } = req.body;

    // Kiểm tra dữ liệu đầu vào cơ bản
    if (!movie_id || !theater_id || !start_time || !end_time) {
        return res.status(400).json({ message: "Vui lòng cung cấp đầy đủ thông tin: movie_id, theater_id, start_time, end_time." });
    }
    
    // Tạo đối tượng suất chiếu mới
    const newShowtime = {
        movie_id,
        theater_id,
        start_time,
        end_time,
    };

    Showtime.create(newShowtime, (err, result) => {
        if (err) {
            // Đặc biệt bắt lỗi từ trigger trong CSDL
            if (err.sqlState === '45000') {
                 return res.status(400).json({ error: "Lỗi logic: " + err.message });
            }
            return res.status(500).json({ error: err.message });
        }
        // Trả về thông tin suất chiếu vừa được tạo
        res.status(201).json({ message: "Tạo suất chiếu thành công!", showtimeId: result.insertId, ...newShowtime });
    });
};
// ----------------------------

// PUT /api/showtimes/:id -> Cập nhật suất chiếu
exports.updateShowtime = (req, res) => {
    const showtimeId = req.params.id;
    const { movie_id, theater_id, start_time, end_time } = req.body;

    if (!movie_id || !theater_id || !start_time || !end_time) {
        return res.status(400).json({ message: "Vui lòng cung cấp đầy đủ thông tin cập nhật." });
    }

    const updatedShowtime = { movie_id, theater_id, start_time, end_time };

    Showtime.updateById(showtimeId, updatedShowtime, (err, result) => {
        if (err) {
            if (err.sqlState === '45000') {
                 return res.status(400).json({ error: "Lỗi logic: " + err.message });
            }
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Không tìm thấy suất chiếu để cập nhật." });
        }
        res.json({ message: "Cập nhật suất chiếu thành công!", id: showtimeId, ...updatedShowtime });
    });
};

// DELETE /api/showtimes/:id -> Xóa suất chiếu
exports.deleteShowtime = (req, res) => {
    const showtimeId = req.params.id;

    Showtime.deleteById(showtimeId, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Không tìm thấy suất chiếu để xóa." });
        }
        
        res.json({ message: "Xóa suất chiếu thành công!" });
    });
};