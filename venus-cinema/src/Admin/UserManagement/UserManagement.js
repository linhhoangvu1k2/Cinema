import React, { useState } from 'react';
import styles from './UserManagement.module.scss'; // Import SCSS Module

const UserManagement = () => {
   // Dữ liệu mẫu cho người dùng (trong thực tế sẽ lấy từ API)
   const [users, setUsers] = useState([
      {
         id: 1,
         username: 'admin',
         fullName: 'Nguyễn Văn A',
         email: 'admin@venuscinema.vn',
         phone: '0901234567',
         role: 'Admin',
         status: 'Active',
      },
      {
         id: 2,
         username: 'nguyenvana',
         fullName: 'Trần Thị B',
         email: 'thib@example.com',
         phone: '0912345678',
         role: 'User',
         status: 'Active',
      },
      {
         id: 3,
         username: 'lebich',
         fullName: 'Lê Văn C',
         email: 'levanc@example.com',
         phone: '0987654321',
         role: 'User',
         status: 'Inactive',
      },
   ]);

   // State để quản lý người dùng đang được chỉnh sửa (nếu có)
   const [editingUser, setEditingUser] = useState(null);

   // State để quản lý dữ liệu trong form thêm/sửa
   const [formData, setFormData] = useState({
      id: '',
      username: '',
      fullName: '',
      email: '',
      phone: '',
      role: 'User', // Mặc định là User
      status: 'Active', // Mặc định là Active
      password: '', // Thêm trường password cho thêm/sửa
   });

   // Xử lý thay đổi input trong form
   const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
   };

   // Xử lý submit form (Thêm mới hoặc Cập nhật)
   const handleSubmit = (e) => {
      e.preventDefault();
      if (editingUser) {
         // Cập nhật người dùng hiện có
         setUsers(users.map((user) => (user.id === editingUser.id ? { ...formData, password: '' } : user))); // Không lưu password khi update
         setEditingUser(null); // Kết thúc chế độ chỉnh sửa
      } else {
         // Thêm người dùng mới
         const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
         setUsers([...users, { ...formData, id: newId, password: '' }]); // Không lưu password khi thêm
      }
      // Reset form
      setFormData({
         id: '',
         username: '',
         fullName: '',
         email: '',
         phone: '',
         role: 'User',
         status: 'Active',
         password: '',
      });
   };

   // Bắt đầu chỉnh sửa người dùng
   const handleEdit = (user) => {
      setEditingUser(user);
      // Điền dữ liệu người dùng vào form, không điền password thực tế
      setFormData({ ...user, password: '' });
   };

   // Hủy chỉnh sửa
   const handleCancelEdit = () => {
      setEditingUser(null);
      setFormData({
         id: '',
         username: '',
         fullName: '',
         email: '',
         phone: '',
         role: 'User',
         status: 'Active',
         password: '',
      });
   };

   // Xóa người dùng
   const handleDelete = (id) => {
      if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
         setUsers(users.filter((user) => user.id !== id));
      }
   };

   return (
      <div className={styles.userManagement}>
         <h2 className={styles.managementTitle}>Quản lý Người dùng</h2>

         {/* Form Thêm/Sửa Người dùng */}
         <div className={styles.formSection}>
            <h3>{editingUser ? 'Chỉnh sửa Người dùng' : 'Thêm Người dùng Mới'}</h3>
            <form onSubmit={handleSubmit} className={styles.userForm}>
               <div className={styles.formGroup}>
                  <label htmlFor="username">Tên đăng nhập:</label>
                  <input type="text" id="username" name="username" value={formData.username} onChange={handleInputChange} required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="password">{editingUser ? 'Mật khẩu (để trống nếu không đổi):' : 'Mật khẩu:'}</label>
                  <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} required={!editingUser} />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="fullName">Họ và tên:</label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleInputChange} required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="email">Email:</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="phone">Số điện thoại:</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} />
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="role">Vai trò:</label>
                  <select id="role" name="role" value={formData.role} onChange={handleInputChange}>
                     <option value="User">User</option>
                     <option value="Admin">Admin</option>
                     <option value="Manager">Manager</option>
                  </select>
               </div>
               <div className={styles.formGroup}>
                  <label htmlFor="status">Trạng thái:</label>
                  <select id="status" name="status" value={formData.status} onChange={handleInputChange}>
                     <option value="Active">Active</option>
                     <option value="Inactive">Inactive</option>
                     <option value="Banned">Banned</option>
                  </select>
               </div>

               <div className={styles.formActions}>
                  <button type="submit" className={styles.submitBtn}>
                     {editingUser ? 'Cập nhật Người dùng' : 'Thêm Người dùng'}
                  </button>
                  {editingUser && (
                     <button type="button" onClick={handleCancelEdit} className={styles.cancelBtn}>
                        Hủy
                     </button>
                  )}
               </div>
            </form>
         </div>

         {/* Danh sách Người dùng */}
         <div className={styles.userListSection}>
            <h3>Danh sách Người dùng ({users.length} người dùng)</h3>
            {users.length === 0 ? (
               <p>Chưa có người dùng nào.</p>
            ) : (
               <table className={styles.userTable}>
                  <thead>
                     <tr>
                        <th>ID</th>
                        <th>Tên đăng nhập</th>
                        <th>Họ và tên</th>
                        <th>Email</th>
                        <th>Số điện thoại</th>
                        <th>Vai trò</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                     </tr>
                  </thead>
                  <tbody>
                     {users.map((user) => (
                        <tr key={user.id}>
                           <td>{user.id}</td>
                           <td>{user.username}</td>
                           <td>{user.fullName}</td>
                           <td>{user.email}</td>
                           <td>{user.phone}</td>
                           <td>{user.role}</td>
                           <td>{user.status}</td>
                           <td>
                              <button onClick={() => handleEdit(user)} className={styles.actionBtn}>
                                 Sửa
                              </button>
                              <button onClick={() => handleDelete(user.id)} className={`${styles.actionBtn} ${styles.deleteBtn}`}>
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

export default UserManagement;
