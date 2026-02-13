import React, { useState } from 'react';
import styles from './PromotionManagement.module.scss'; // Import SCSS Module

const PromotionManagement = () => {
   // Dữ liệu mẫu cho khuyến mãi (trong thực tế sẽ lấy từ API)
   const [promotions, setPromotions] = useState([
      {
         id: 1,
         title: 'Ưu đãi combo 1 tại Venus Cinema Hòa Bình',
         description: 'Ưu đãi đã khi xem phim dài, combo 1 với giá chỉ 70K gồm 1 nước lớn + 1 bắp lớn (chỉ áp dụng với nước uống , Pepsi, 7UP, Mirinda)',
         startDate: '01/06/2025',
         endDate: '30/06/2025',
         imageUrl: 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_uu%20dai%20com%20bo%201%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg',
         status: 'Đang diễn ra',
      },
      {
         id: 2,
         title: 'Happy Day Thứ 2 - Venuscinema Hải Dương',
         description: 'Tại Venus Cinema Hải Dương vào thứ 2 Bạn xem phim 2D chỉ với giá 45K, phim 3D chỉ với giá 65K.',
         startDate: '01/01/2025',
         endDate: '31/12/2025',
         imageUrl: 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_T2_cr_320x230.jpg',
         status: 'Đang diễn ra',
      },
      {
         id: 3,
         title: 'Thẻ thành viên tích điểm đổi quà',
         description: 'Đăng ký thành viên, tích càng nhiều điểm đổi quà càng Khủng.',
         startDate: '01/01/2024',
         endDate: '31/12/2030',
         imageUrl: 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_THANH-VIEN-web_cr_320x230.jpg',
         status: 'Dài hạn',
      },
   ]);

   // State để quản lý khuyến mãi đang được chỉnh sửa (nếu có)
   const [editingPromotion, setEditingPromotion] = useState(null);

   // State để quản lý dữ liệu trong form thêm/sửa
   const [formData, setFormData] = useState({
      id: '',
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      imageUrl: '',
      status: 'Đang diễn ra', // Mặc định
   });

   // Xử lý thay đổi input trong form
   const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
   };

   // Xử lý submit form (Thêm mới hoặc Cập nhật)
   const handleSubmit = (e) => {
      e.preventDefault();
      if (editingPromotion) {
         // Cập nhật khuyến mãi hiện có
         setPromotions(promotions.map((promo) => (promo.id === editingPromotion.id ? formData : promo)));
         setEditingPromotion(null); // Kết thúc chế độ chỉnh sửa
      } else {
         // Thêm khuyến mãi mới
         const newId = promotions.length > 0 ? Math.max(...promotions.map((p) => p.id)) + 1 : 1;
         setPromotions([...promotions, { ...formData, id: newId }]);
      }
      // Reset form
      setFormData({
         id: '',
         title: '',
         description: '',
         startDate: '',
         endDate: '',
         imageUrl: '',
         status: 'Đang diễn ra',
      });
   };

   // Bắt đầu chỉnh sửa khuyến mãi
   const handleEdit = (promotion) => {
      setEditingPromotion(promotion);
      setFormData({ ...promotion }); // Điền dữ liệu khuyến mãi vào form
   };

   // Hủy chỉnh sửa
   const handleCancelEdit = () => {
      setEditingPromotion(null);
      setFormData({
         id: '',
         title: '',
         description: '',
         startDate: '',
         endDate: '',
         imageUrl: '',
         status: 'Đang diễn ra',
      });
   };

   // Xóa khuyến mãi
   const handleDelete = (id) => {
      if (window.confirm('Bạn có chắc chắn muốn xóa khuyến mãi này?')) {
         setPromotions(promotions.filter((promotion) => promotion.id !== id));
      }
   };

   return (
      <div className={styles.promotionManagement}>
         <h2 className={styles.managementTitle}>Quản lý Khuyến mãi</h2>

         {/* Form Thêm/Sửa Khuyến mãi */}
         <div className={styles.formSection}>
            <h3>{editingPromotion ? 'Chỉnh sửa Khuyến mãi' : 'Thêm Khuyến mãi Mới'}</h3>
            <form onSubmit={handleSubmit} className={styles.promotionForm}>
               <div className={styles.formGroup}>
                  <label htmlFor="title">Tiêu đề:</label>
                  <input type="text" id="title" name="title" value={formData.title} onChange={handleInputChange} required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="description">Mô tả:</label>
                  <textarea id="description" name="description" value={formData.description} onChange={handleInputChange} rows="3"></textarea>
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="startDate">Ngày bắt đầu:</label>
                  <input type="text" id="startDate" name="startDate" value={formData.startDate} onChange={handleInputChange} placeholder="VD: 01/01/2025" required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="endDate">Ngày kết thúc:</label>
                  <input type="text" id="endDate" name="endDate" value={formData.endDate} onChange={handleInputChange} placeholder="VD: 31/12/2025" required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="imageUrl">URL ảnh:</label>
                  <input type="text" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="status">Trạng thái:</label>
                  <select id="status" name="status" value={formData.status} onChange={handleInputChange}>
                     <option value="Đang diễn ra">Đang diễn ra</option>
                     <option value="Sắp diễn ra">Sắp diễn ra</option>
                     <option value="Đã kết thúc">Đã kết thúc</option>
                     <option value="Dài hạn">Dài hạn</option>
                  </select>
               </div>

               <div className={styles.formActions}>
                  <button type="submit" className={styles.submitBtn}>
                     {editingPromotion ? 'Cập nhật Khuyến mãi' : 'Thêm Khuyến mãi'}
                  </button>
                  {editingPromotion && (
                     <button type="button" onClick={handleCancelEdit} className={styles.cancelBtn}>
                        Hủy
                     </button>
                  )}
               </div>
            </form>
         </div>

         {/* Danh sách Khuyến mãi */}
         <div className={styles.promotionListSection}>
            <h3>Danh sách Khuyến mãi ({promotions.length} khuyến mãi)</h3>
            {promotions.length === 0 ? (
               <p>Chưa có khuyến mãi nào.</p>
            ) : (
               <table className={styles.promotionTable}>
                  <thead>
                     <tr>
                        <th>ID</th>
                        <th>Ảnh</th>
                        <th>Tiêu đề</th>
                        <th>Mô tả</th>
                        <th>Ngày bắt đầu</th>
                        <th>Ngày kết thúc</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                     </tr>
                  </thead>
                  <tbody>
                     {promotions.map((promo) => (
                        <tr key={promo.id}>
                           <td>{promo.id}</td>
                           <td>
                              <img src={promo.imageUrl} alt={promo.title} className={styles.promotionTableImage} />
                           </td>
                           <td>{promo.title}</td>
                           <td>{promo.description}</td>
                           <td>{promo.startDate}</td>
                           <td>{promo.endDate}</td>
                           <td>{promo.status}</td>
                           <td>
                              <button onClick={() => handleEdit(promo)} className={styles.actionBtn}>
                                 Sửa
                              </button>
                              <button onClick={() => handleDelete(promo.id)} className={`${styles.actionBtn} ${styles.deleteBtn}`}>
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

export default PromotionManagement;
