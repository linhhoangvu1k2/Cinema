const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Import routers
const authRouter = require('./routes/auth.router');
const movieRouter = require('./routes/movie.router');
const userRouter = require('./routes/user.router');
const cinemaRouter = require('./routes/cinema.router');
const showtimeRouter = require('./routes/showtime.router');
const theaterRouter = require('./routes/theater.router'); // <-- THÊM DÒNG NÀY
const bookingRouter = require('./routes/booking.router');
const priceListRouter = require('./routes/priceList.router');
const promotionRouter = require('./routes/promotion.router');
const cinemaSystemRouter = require('./routes/cinemaSystem.router');
const contactRouter = require('./routes/contact.router');
const adminRouter = require('./routes/admin.router');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8001;

// Các Middlewares chung phải được đặt ở trên cùng
app.use(cors());
app.use(express.json()); // Middleware để đọc body JSON

// === PHẦN QUAN TRỌNG NHẤT ===
// Các route công khai, không cần token, phải được định nghĩa TRƯỚC các route cần token
app.use('/api/auth', authRouter);
app.use('/api/movies', movieRouter);
app.use('/api/cinemas', cinemaRouter);
app.use('/api/showtimes', showtimeRouter);
app.use('/api/theaters', theaterRouter); // <-- VÀ THÊM DÒNG NÀY
app.use('/api/pricelist' , priceListRouter);
app.use('/api/promotions', promotionRouter);
app.use('/api/cinema-system', cinemaSystemRouter);
app.use('/api/contacts', contactRouter);



// Các route cần token, định nghĩa sau
app.use('/api/user', userRouter);
app.use('/api/bookings', bookingRouter);


// --- 2. SỬ DỤNG ADMIN ROUTER ---
// Chỉ dành cho Admin
app.use('/api/admin', adminRouter);


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

