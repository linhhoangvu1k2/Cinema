import React, { useState } from 'react';
import styles from './ShowtimeManagement.module.scss'; // Import SCSS Module

const ShowtimeManagement = () => {
  // Dữ liệu mẫu cho lịch chiếu (trong thực tế sẽ lấy từ API)
  const [showtimes, setShowtimes] = useState([
    {
      id: 1,
      movieId: 1, // ID của phim
      movieTitle: 'MƯỢN HỒN ĐOẠT XÁC', // Tên phim hiển thị
      cinemaId: 101, // ID rạp
      cinemaName: 'VENUS CINEMA HẢI DƯƠNG', // Tên rạp hiển thị
      showDate: '15/06/2025', // Ngày chiếu
      showTime: '10:00', // Giờ chiếu
      room: 'Phòng 1', // Phòng chiếu
      ticketPrice: '70.000 VNĐ', // Giá vé cơ bản
    },
    {
      id: 2,
      movieId: 2,
      movieTitle: 'LILO & STITCH',
      cinemaId: 102,
      cinemaName: 'VENUS CINEMA HÒA BÌNH',
      showDate: '15/06/2025',
      showTime: '14:30',
      room: 'Phòng 3',
      ticketPrice: '60.000 VNĐ',
    },
    {
      id: 3,
      movieId: 1,
      movieTitle: 'MƯỢN HỒN ĐOẠT XÁC',
      cinemaId: 101,
      cinemaName: 'VENUS CINEMA HẢI DƯƠNG',
      showDate: '16/06/2025',
      showTime: '18:00',
      room: 'Phòng 2',
      ticketPrice: '80.000 VNĐ',
    },
  ]);

  // State để quản lý lịch chiếu đang được chỉnh sửa (nếu có)
  const [editingShowtime, setEditingShowtime] = useState(null);
  
  // State để quản lý dữ liệu trong form thêm/sửa
  const [formData, setFormData] = useState({
    id: '',
    movieId: '',
    movieTitle: '',
    cinemaId: '',
    cinemaName: '',
    showDate: '',
    showTime: '',
    room: '',
    ticketPrice: '',
  });

  // Xử lý thay đổi input trong form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Xử lý submit form (Thêm mới hoặc Cập nhật)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingShowtime) {
      // Cập nhật lịch chiếu hiện có
      setShowtimes(showtimes.map((st) => (st.id === editingShowtime.id ? formData : st)));
      setEditingShowtime(null); // Kết thúc chế độ chỉnh sửa
    } else {
      // Thêm lịch chiếu mới
      const newId = showtimes.length > 0 ? Math.max(...showtimes.map(st => st.id)) + 1 : 1;
      setShowtimes([...showtimes, { ...formData, id: newId }]);
    }
    // Reset form
    setFormData({
      id: '', movieId: '', movieTitle: '', cinemaId: '', cinemaName: '',
      showDate: '', showTime: '', room: '', ticketPrice: '',
    });
  };

  // Bắt đầu chỉnh sửa lịch chiếu
  const handleEdit = (showtime) => {
    setEditingShowtime(showtime);
    setFormData({ ...showtime }); // Điền dữ liệu lịch chiếu vào form
  };

  // Hủy chỉnh sửa
  const handleCancelEdit = () => {
    setEditingShowtime(null);
    setFormData({
      id: '', movieId: '', movieTitle: '', cinemaId: '', cinemaName: '',
      showDate: '', showTime: '', room: '', ticketPrice: '',
    });
  };

  // Xóa lịch chiếu
  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lịch chiếu này?')) {
      setShowtimes(showtimes.filter((showtime) => showtime.id !== id));
    }
  };

  return (
    <div className={styles.showtimeManagement}>
      <h2 className={styles.managementTitle}>Quản lý Lịch chiếu</h2>

      {/* Form Thêm/Sửa Lịch Chiếu */}
      <div className={styles.formSection}>
        <h3>{editingShowtime ? 'Chỉnh sửa Lịch chiếu' : 'Thêm Lịch chiếu Mới'}</h3>
        <form onSubmit={handleSubmit} className={styles.showtimeForm}>
          <div className={styles.formGroup}>
            <label htmlFor="movieTitle">Tên phim:</label>
            <input type="text" id="movieTitle" name="movieTitle" value={formData.movieTitle} onChange={handleInputChange} required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="cinemaName">Tên rạp:</label>
            <input type="text" id="cinemaName" name="cinemaName" value={formData.cinemaName} onChange={handleInputChange} required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="showDate">Ngày chiếu:</label>
            <input type="text" id="showDate" name="showDate" value={formData.showDate} onChange={handleInputChange} placeholder="VD: 15/06/2025" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="showTime">Giờ chiếu:</label>
            <input type="text" id="showTime" name="showTime" value={formData.showTime} onChange={handleInputChange} placeholder="VD: 10:00" required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="room">Phòng:</label>
            <input type="text" id="room" name="room" value={formData.room} onChange={handleInputChange} required />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="ticketPrice">Giá vé:</label>
            <input type="text" id="ticketPrice" name="ticketPrice" value={formData.ticketPrice} onChange={handleInputChange} placeholder="VD: 70.000 VNĐ" required />
          </div>
          {/* Các trường movieId và cinemaId sẽ được quản lý ẩn hoặc thông qua dropdown chọn phim/rạp */}
          {/* Ví dụ đơn giản, bạn có thể thêm input ẩn nếu cần lưu trữ ID */}
          {/* <input type="hidden" name="movieId" value={formData.movieId} onChange={handleInputChange} /> */}
          {/* <input type="hidden" name="cinemaId" value={formData.cinemaId} onChange={handleInputChange} /> */}

          <div className={styles.formActions}>
            <button type="submit" className={styles.submitBtn}>
              {editingShowtime ? 'Cập nhật Lịch chiếu' : 'Thêm Lịch chiếu'}
            </button>
            {editingShowtime && (
              <button type="button" onClick={handleCancelEdit} className={styles.cancelBtn}>
                Hủy
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Danh sách Lịch Chiếu */}
      <div className={styles.showtimeListSection}>
        <h3>Danh sách Lịch chiếu ({showtimes.length} lịch chiếu)</h3>
        {showtimes.length === 0 ? (
          <p>Chưa có lịch chiếu nào.</p>
        ) : (
          <table className={styles.showtimeTable}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Phim</th>
                <th>Rạp</th>
                <th>Ngày</th>
                <th>Giờ</th>
                <th>Phòng</th>
                <th>Giá vé</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {showtimes.map((showtime) => (
                <tr key={showtime.id}>
                  <td>{showtime.id}</td>
                  <td>{showtime.movieTitle}</td>
                  <td>{showtime.cinemaName}</td>
                  <td>{showtime.showDate}</td>
                  <td>{showtime.showTime}</td>
                  <td>{showtime.room}</td>
                  <td>{showtime.ticketPrice}</td>
                  <td>
                    <button onClick={() => handleEdit(showtime)} className={styles.actionBtn}>Sửa</button>
                    <button onClick={() => handleDelete(showtime.id)} className={`${styles.actionBtn} ${styles.deleteBtn}`}>Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ShowtimeManagement;