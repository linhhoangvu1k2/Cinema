import React, { useState } from 'react';
import styles from './MovieManagement.module.scss'; // Import SCSS Module

const MovieManagement = () => {
  // Danh sách phim mẫu
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'MƯỢN HỒN ĐOẠT XÁC',
      director: 'Danny Philippou',
      actors: 'Billy Barratt, Sally Hawkins',
      genre: 'Kinh Dị',
      releaseDate: '30/05/2025',
      duration: '103 phút',
      language: 'Phụ đề Tiếng Việt',
      rating: 'T18',
      imageUrl: 'https://www.venuscinema.vn/temp/-uploaded-phim_muon%20hon_cr_500x700.jpg',
    },
    {
      id: 2,
      title: 'LILO & STITCH',
      director: 'Chris Sanders',
      actors: 'Daveigh Chase, Chris Sanders',
      genre: 'Hoạt hình',
      releaseDate: '22/05/2025',
      duration: '85 phút',
      language: 'Lồng tiếng Việt',
      rating: 'P',
      imageUrl: 'https://www.venuscinema.vn/temp/-uploaded-phim_lilo%20poster_cr_250x350.jpg',
    },
  ]);

  // Trạng thái phim đang chỉnh sửa
  const [editingMovie, setEditingMovie] = useState(null);

  // Dữ liệu form thêm/sửa
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    director: '',
    actors: '',
    genre: '',
    releaseDate: '',
    duration: '',
    language: '',
    rating: '',
    imageUrl: '',
  });

  // Xử lý thay đổi input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Xử lý submit (thêm hoặc cập nhật)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingMovie) {
      // Cập nhật phim
      setMovies(movies.map((movie) => (movie.id === editingMovie.id ? formData : movie)));
      setEditingMovie(null);
    } else {
      // Thêm phim mới
      const newId = movies.length > 0 ? Math.max(...movies.map((m) => m.id)) + 1 : 1;
      setMovies([...movies, { ...formData, id: newId }]);
    }

    // Reset form
    setFormData({
      id: '',
      title: '',
      director: '',
      actors: '',
      genre: '',
      releaseDate: '',
      duration: '',
      language: '',
      rating: '',
      imageUrl: '',
    });
  };

  // Bắt đầu chỉnh sửa
  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setFormData({ ...movie });
  };

  // Hủy chỉnh sửa
  const handleCancelEdit = () => {
    setEditingMovie(null);
    setFormData({
      id: '',
      title: '',
      director: '',
      actors: '',
      genre: '',
      releaseDate: '',
      duration: '',
      language: '',
      rating: '',
      imageUrl: '',
    });
  };

  // Xóa phim
  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phim này?')) {
      setMovies(movies.filter((movie) => movie.id !== id));
    }
  };

  return (
    <div className={styles.movieManagement}>
      <h2 className={styles.managementTitle}>Quản lý Phim</h2>

      {/* Form thêm/sửa phim */}
      <div className={styles.formSection}>
        <h3>{editingMovie ? 'Chỉnh sửa Phim' : 'Thêm Phim Mới'}</h3>
        <form onSubmit={handleSubmit} className={styles.movieForm}>
          <div className={styles.formGroup}>
            <label htmlFor="title">Tên phim:</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="director">Đạo diễn:</label>
            <input
              type="text"
              id="director"
              name="director"
              value={formData.director}
              onChange={handleInputChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="actors">Diễn viên:</label>
            <input
              type="text"
              id="actors"
              name="actors"
              value={formData.actors}
              onChange={handleInputChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="genre">Thể loại:</label>
            <input
              type="text"
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleInputChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="releaseDate">Khởi chiếu:</label>
            <input
              type="text"
              id="releaseDate"
              name="releaseDate"
              value={formData.releaseDate}
              onChange={handleInputChange}
              placeholder="VD: 30/05/2025"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="duration">Thời lượng:</label>
            <input
              type="text"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              placeholder="VD: 103 phút"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="language">Ngôn ngữ:</label>
            <input
              type="text"
              id="language"
              name="language"
              value={formData.language}
              onChange={handleInputChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="rating">Phân loại:</label>
            <input
              type="text"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              placeholder="VD: T18, P"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="imageUrl">URL ảnh:</label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className={styles.formActions}>
            <button type="submit" className={styles.submitBtn}>
              {editingMovie ? 'Cập nhật' : 'Thêm mới'}
            </button>
            {editingMovie && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className={styles.cancelBtn}
              >
                Hủy
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Danh sách phim */}
      <div className={styles.movieListSection}>
        <h3>Danh sách Phim ({movies.length} phim)</h3>
        {movies.length === 0 ? (
          <p>Chưa có phim nào.</p>
        ) : (
          <table className={styles.movieTable}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Ảnh</th>
                <th>Tên phim</th>
                <th>Đạo diễn</th>
                <th>Thể loại</th>
                <th>Khởi chiếu</th>
                <th>Thời lượng</th>
                <th>Phân loại</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {movies.map((movie) => (
                <tr key={movie.id}>
                  <td>{movie.id}</td>
                  <td>
                    <img
                      src={movie.imageUrl}
                      alt={movie.title}
                      className={styles.movieTableImage}
                    />
                  </td>
                  <td>{movie.title}</td>
                  <td>{movie.director}</td>
                  <td>{movie.genre}</td>
                  <td>{movie.releaseDate}</td>
                  <td>{movie.duration}</td>
                  <td>{movie.rating}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(movie)}
                      className={styles.actionBtn}
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(movie.id)}
                      className={`${styles.actionBtn} ${styles.deleteBtn}`}
                    >
                      Xóa
                    </button>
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

export default MovieManagement;
