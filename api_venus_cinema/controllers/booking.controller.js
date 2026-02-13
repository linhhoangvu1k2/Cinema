const Booking = require('../models/booking.model');

exports.createBooking = (req, res) => {
    // Lấy userId từ token đã được giải mã (thông qua middleware authenticateToken)
    const userId = req.user.id;

    // Lấy thông tin từ body của request
    const { showtimeId, seatIds, totalAmount, userInfo } = req.body;

    // --- Validation cơ bản ---
    if (!showtimeId || !seatIds || !Array.isArray(seatIds) || seatIds.length === 0 || !totalAmount) {
        return res.status(400).json({ message: "Dữ liệu không hợp lệ. Vui lòng cung cấp đủ showtimeId, seatIds (dạng mảng), và totalAmount." });
    }

    const bookingData = {
        userId,
        showtimeId,
        seatIds,
        totalAmount
    };

    Booking.create(bookingData, (err, result) => {
        if (err) {
            // Log lỗi ra console của server để debug
            console.error("Lỗi khi tạo booking:", err);
            return res.status(500).json({ message: "Đã có lỗi xảy ra phía máy chủ.", error: err.message });
        }
        
        // Trả về thông báo thành công và bookingId
        res.status(201).json({ 
            message: "Đặt vé thành công!", 
            bookingId: result.bookingId 
        });
    });
};