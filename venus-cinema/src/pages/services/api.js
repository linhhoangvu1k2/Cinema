// Thay thế URL này bằng URL backend của bạn nếu khác
const API_BASE_URL = 'http://localhost:8001/api';

/**
 * Hàm gọi API để đăng nhập
 * @param {string} email
 * @param {string} password
 * @returns {Promise<any>}
 */
export const login = async (email, password) => {
   const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
   });

   const data = await response.json();

   if (!response.ok) {
      // Ném lỗi với thông báo từ server nếu có
      throw new Error(data.message || 'Đã có lỗi xảy ra.');
   }

   return data; // Trả về dữ liệu thành công (ví dụ: { token, role })
};

/**
 * Hàm gọi API để đăng ký người dùng mới.
 * @param {object} userData - Thông tin người dùng (name, email, password).
 * @returns {Promise<any>} Dữ liệu trả về từ server.
 */
export const register = async (userData) => {
   const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
   });

   const data = await response.json();

   if (!response.ok) {
      // Ném lỗi với thông báo từ server nếu có
      throw new Error(data.message || 'Đăng ký không thành công.');
   }

   return data; // Trả về dữ liệu thành công
};

/**
 * Lấy tất cả phim đang có
 */
export const getMovies = async () => {
   const response = await fetch(`${API_BASE_URL}/movies`);
   if (!response.ok) {
      throw new Error('Không thể tải danh sách phim.');
   }
   return response.json();
};

/**
 * Lấy lịch chiếu theo ngày VÀ RẠP
 * @param {string} date - Ngày theo định dạng 'YYYY-MM-DD'
 * @param {string} cinemaId - ID của rạp chiếu
 */
export const getShowtimes = async (date, cinemaId) => {
   // Xây dựng URL với các tham số query
   let url = `${API_BASE_URL}/showtimes?date=${date}`;

   // THÊM: Điều kiện lọc theo rạp
   if (cinemaId) {
      url += `&cinemaId=${cinemaId}`;
   }

   const response = await fetch(url);
   if (!response.ok) {
      throw new Error('Không thể tải lịch chiếu phim.');
   }
   return response.json();
};

/**
 * Lấy danh sách bảng giá vé
 */
export const getPriceLists = async () => {
   const response = await fetch(`${API_BASE_URL}/pricelist`);
   if (!response.ok) {
      throw new Error('Không thể tải danh sách bảng giá.');
   }
   return response.json();
};

/**
 * Lấy danh sách khuyến mãi
 */
export const getPromotions = async () => {
   const response = await fetch(`${API_BASE_URL}/promotions`);
   if (!response.ok) {
      throw new Error('Không thể tải danh sách khuyến mãi.');
   }
   return response.json();
};

/**
 * Lấy thông tin hệ thống rạp
 */
export const getCinemaSystem = async () => {
   const response = await fetch(`${API_BASE_URL}/cinema-system`);
   if (!response.ok) {
      throw new Error('Không thể tải thông tin hệ thống rạp.');
   }
   return response.json();
};

/**
 * Gửi thông tin liên hệ
 * @param {object} contactData - Dữ liệu từ form liên hệ
 */
export const sendContactForm = async (contactData) => {
   const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactData),
   });

   const data = await response.json();

   if (!response.ok) {
      throw new Error(data.message || 'Gửi liên hệ không thành công.');
   }

   return data;
};

/**
 * Lấy danh sách chương trình thành viên
 */
export const getMemberPrograms = async () => {
   // Giả sử endpoint là /member-programs
   const response = await fetch(`${API_BASE_URL}/member-programs`);
   if (!response.ok) {
      throw new Error('Không thể tải chương trình thành viên.');
   }
   return response.json();
};

/**
 * Lấy thông tin chi tiết của một phim theo ID
 * @param {string} movieId - ID của phim
 */
export const getMovieById = async (movieId) => {
   const response = await fetch(`${API_BASE_URL}/movies/${movieId}`);
   if (!response.ok) {
      throw new Error('Không thể tải thông tin chi tiết phim.');
   }
   return response.json();
};

/**
 * Lấy thông tin chi tiết của một suất chiếu theo ID
 * @param {string} showtimeId
 */
export const getShowtimeDetails = async (showtimeId) => {
   const response = await fetch(`${API_BASE_URL}/showtimes/${showtimeId}/details`);
   if (!response.ok) {
      throw new Error('Không thể tải thông tin suất chiếu.');
   }
   return response.json();
};

/**
 * Lấy sơ đồ ghế của một suất chiếu theo ID
 * @param {string} showtimeId
 */
export const getSeatMap = async (showtimeId) => {
   const response = await fetch(`${API_BASE_URL}/showtimes/${showtimeId}/seats`);
   if (!response.ok) {
      throw new Error('Không thể tải sơ đồ ghế.');
   }
   return response.json();
};

// ✅ HÀM MỚI ĐƯỢC THÊM VÀO
/**
 * Lấy danh sách các rạp phim cụ thể (từ bảng Cinemas)
 * @returns {Promise<any>} Mảng các đối tượng rạp
 */
export const getCinemasList = async () => {
   // Giả định endpoint của bạn là '/cinemas'
   const response = await fetch(`${API_BASE_URL}/cinemas`);
   if (!response.ok) {
      throw new Error('Không thể tải danh sách rạp phim.');
   }
   return response.json();
};

/**
 * Gửi thông tin đặt vé lên server
 * @param {object} bookingData - Dữ liệu đặt vé
 * @returns {Promise<any>}
 */
export const createBooking = async (bookingData) => {
   // Lấy token từ localStorage (hoặc nơi bạn lưu trữ)
   const token = localStorage.getItem('token');

   const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
         Authorization: `Bearer ${token}`, // Gửi token để xác thực người dùng
      },
      body: JSON.stringify(bookingData),
   });

   const data = await response.json();
   if (!response.ok) {
      throw new Error(data.message || 'Đặt vé không thành công.');
   }
   return data;
};

/**
 * Lấy thông tin chi tiết của một khuyến mãi theo ID
 * @param {string} id - ID của khuyến mãi
 */
export const getPromotionById = async (id) => {
   const response = await fetch(`${API_BASE_URL}/promotions/${id}`);
   if (!response.ok) {
      throw new Error('Không thể tải chi tiết khuyến mãi.');
   }
   return response.json();
};

/**
 * Lấy thông tin chi tiết của một bảng giá theo ID
 * @param {string} priceListId - ID của bảng giá
 */
export const getPriceListById = async (priceListId) => {
   const response = await fetch(`${API_BASE_URL}/pricelist/${priceListId}`);
   if (!response.ok) {
      throw new Error('Không thể tải chi tiết bảng giá.');
   }
   return response.json();
};

/**
 * Lấy thông tin chi tiết của một rạp trong hệ thống theo ID
 * @param {string} id - ID của rạp
 */
export const getCinemaSystemById = async (id) => {
   const response = await fetch(`${API_BASE_URL}/cinema-system/${id}`);
   if (!response.ok) {
      throw new Error('Không thể tải chi tiết rạp.');
   }
   return response.json();
};

// --- HÀM MỚI ĐƯỢC THÊM VÀO ---

/**
 * Lấy thông tin hồ sơ của người dùng đang đăng nhập.
 * Yêu cầu phải có token xác thực.
 * @returns {Promise<any>} Dữ liệu hồ sơ người dùng.
 */
export const getUserProfile = async () => {
   // 1. Lấy token từ localStorage (hoặc nơi bạn lưu trữ)
   const token = localStorage.getItem('token');

   // 2. Nếu không có token, không thể gọi API, ném ra lỗi
   if (!token) {
      throw new Error('Chưa đăng nhập hoặc không tìm thấy token.');
   }

   // 3. Gọi API với token trong header Authorization
   const response = await fetch(`${API_BASE_URL}/user/profile`, {
      method: 'GET',
      headers: {
         'Content-Type': 'application/json',
         Authorization: `Bearer ${token}`, // Gửi token để xác thực
      },
   });

   // 4. Xử lý kết quả trả về
   if (!response.ok) {
      // Nếu token không hợp lệ, server có thể trả về lỗi 401 hoặc 403
      const errorData = await response.json();
      throw new Error(errorData.message || 'Không thể tải thông tin người dùng.');
   }

   return response.json();
};

/**
 * Gửi yêu cầu đổi mật khẩu
 * @param {object} passwordData - Gồm { currentPassword, newPassword, confirmPassword }
 */
export const changePassword = async (passwordData) => {
   const token = localStorage.getItem('token');
   if (!token) throw new Error('Yêu cầu đăng nhập.');

   const response = await fetch(`${API_BASE_URL}/user/change-password`, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(passwordData),
   });

   const data = await response.json();
   if (!response.ok) {
      throw new Error(data.message || 'Đổi mật khẩu thất bại.');
   }
   return data;
};

/**
 * Cập nhật thông tin hồ sơ người dùng
 * @param {object} profileData - Dữ liệu mới của hồ sơ
 */
export const updateUserProfile = async (profileData) => {
   const token = localStorage.getItem('token');
   if (!token) throw new Error('Yêu cầu đăng nhập.');

   const response = await fetch(`${API_BASE_URL}/user/profile`, {
      method: 'PUT',
      headers: {
         'Content-Type': 'application/json',
         Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
   });

   const data = await response.json();
   if (!response.ok) {
      throw new Error(data.message || 'Cập nhật hồ sơ thất bại.');
   }
   return data;
};

/**
 * Lấy danh sách tin tức/sự kiện
 */
export const getNews = async () => {
   const response = await fetch(`${API_BASE_URL}/promotions`);
   if (!response.ok) {
      throw new Error('Không thể tải danh sách khuyến mãi.');
   }
   return response.json();
};

/**
 * Lấy thông tin chi tiết của một rạp theo ID
 * @param {string} cinemaId - ID của rạp
 */
export const getCinemaById = async (cinemaId) => {
   const response = await fetch(`${API_BASE_URL}/cinemas/${cinemaId}`);
   if (!response.ok) {
      throw new Error('Không thể tải thông tin rạp.');
   }
   return response.json(); // Giả sử trả về { id, name, address }
};
