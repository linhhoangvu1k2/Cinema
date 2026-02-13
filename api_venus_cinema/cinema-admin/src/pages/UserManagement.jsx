import React, { useState, useEffect } from "react";
// --- BỔ SUNG: Thêm DatePicker, Radio để hiển thị đầy đủ form ---
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  message,
  Tag,
  DatePicker,
  Radio,
} from "antd";
import api from "../api";
import dayjs from "dayjs"; // Cần cho DatePicker

const { Option } = Select;

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // --- CẬP NHẬT: editingUser = null nghĩa là "Thêm mới" ---
  const [editingUser, setEditingUser] = useState(null); // null = Thêm mới, object = Sửa
  const [form] = Form.useForm();

  const fetchUsers = async () => {
    try {
      const response = await api.get("/admin/users");
      setUsers(response.data);
    } catch (error) {
      message.error("Không thể tải danh sách người dùng!");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- CẬP NHẬT: Thêm logic cho "Thêm mới" (else) và sửa logic "Cập nhật" ---
  const handleFinish = async (values) => {
    const userData = {
      ...values,
      date_of_birth: values.date_of_birth
        ? values.date_of_birth.format("YYYY-MM-DD")
        : null,
    };

    console.log("Dữ liệu chuẩn bị gửi lên server:", userData);

    try {
      if (editingUser) {
        // Sửa lỗi: Gửi `userData` đã được format, không phải `values`
        await api.put(`/admin/users/${editingUser.id}`, userData);
        message.success("Cập nhật người dùng thành công!");
      } else {
        // BỔ SUNG: Chế độ Thêm mới
        await api.post("/admin/users", userData);
        message.success("Thêm người dùng mới thành công!");
      }
      setIsModalOpen(false);
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      const msg = error.response?.data?.message || "Thao tác thất bại!";
      message.error(msg);
    }
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: "Bạn có chắc chắn muốn xóa người dùng này?",
      content: "Hành động này sẽ xóa vĩnh viễn và không thể hoàn tác.",
      okText: "Xóa",
      okType: "danger",
      cancelText: "Hủy",
      onOk: async () => {
        try {
          await api.delete(`/admin/users/${id}`);
          message.success("Xóa người dùng thành công!");
          fetchUsers();
        } catch (error) {
          message.error("Xóa thất bại!");
        }
      },
    });
  };

  // --- BỔ SUNG: Hàm handleEdit để lấy đúng `role_id` khi sửa ---
  // Code cũ của bạn (form.setFieldsValue(record)) bị lỗi vì record chỉ có 'role_name'
  const handleEdit = async (record) => {
    try {
      // Phải gọi API chi tiết để lấy role_id
      const response = await api.get(`/admin/users/${record.id}`);
      const userDetails = response.data;

      setEditingUser(userDetails);
      form.setFieldsValue({
        ...userDetails,
        // Chuyển đổi ngày tháng để Form hiển thị
        date_of_birth: userDetails.date_of_birth
          ? dayjs(userDetails.date_of_birth)
          : null,
      });
      setIsModalOpen(true);
    } catch (error) {
      message.error("Không thể tải chi tiết người dùng!");
    }
  };

  // --- BỔ SUNG: Hàm xử lý mở modal "Thêm mới" ---
  const handleAddNew = () => {
    setEditingUser(null); // Đặt editingUser = null để biết là đang "Thêm mới"
    form.resetFields(); // Xóa dữ liệu form cũ
    // Đặt giá trị mặc định cho form thêm mới
    form.setFieldsValue({ role_id: 2, gender: "Other" });
    setIsModalOpen(true);
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Họ và tên", dataIndex: "full_name", key: "full_name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Số điện thoại", dataIndex: "phone_number", key: "phone_number" },
    {
      title: "Vai trò",
      dataIndex: "role_name",
      key: "role_name",
      render: (role) => (
        <Tag color={role === "Admin" ? "volcano" : "geekblue"}>
          {role ? role.toUpperCase() : "CUSTOMER"}
        </Tag>
      ),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <span>
          {/* --- CẬP NHẬT: Gọi hàm handleEdit thay vì onClick nội tuyến --- */}
          <Button type="link" onClick={() => handleEdit(record)}>
            Sửa
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </span>
      ),
    },
  ];

  return (
    <div>
      {/* --- BỔ SUNG: Nút "Thêm người dùng mới" --- */}
      <Button
        type="primary"
        onClick={handleAddNew}
        style={{ marginBottom: 16 }}
      >
        Thêm người dùng mới
      </Button>
      <Table columns={columns} dataSource={users} rowKey="id" />

      <Modal
        // --- CẬP NHẬT: Tiêu đề động ---
        title={editingUser ? "Sửa thông tin người dùng" : "Thêm người dùng mới"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        destroyOnClose
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="full_name"
            label="Họ và tên"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            {/* --- CẬP NHẬT: Không cho sửa email khi edit --- */}
            <Input disabled={!!editingUser} />
          </Form.Item>

          {/* --- BỔ SUNG: Trường Mật khẩu (chỉ hiển thị khi thêm mới) --- */}
          {!editingUser && (
            <Form.Item
              name="password"
              label="Mật khẩu"
              rules={[
                { required: true, message: "Vui lòng nhập mật khẩu!", min: 6 },
              ]}
            >
              <Input.Password placeholder="Ít nhất 6 ký tự" />
            </Form.Item>
          )}

          <Form.Item name="phone_number" label="Số điện thoại">
            <Input />
          </Form.Item>

          {/* --- BỔ SUNG: Các trường còn thiếu trong form của bạn --- */}
          <Form.Item name="address" label="Địa chỉ">
            <Input />
          </Form.Item>
          <Form.Item name="date_of_birth" label="Ngày sinh">
            <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="gender" label="Giới tính">
            <Radio.Group>
              <Radio value="Male">Nam</Radio>
              <Radio value="Female">Nữ</Radio>
              <Radio value="Other">Khác</Radio>
            </Radio.Group>
          </Form.Item>
          {/* --------------------------------------------------- */}

          <Form.Item
            name="role_id"
            label="Vai trò"
            rules={[{ required: true, message: "Vui lòng chọn vai trò!" }]}
          >
            <Select placeholder="Chọn vai trò">
              <Option value={1}>Admin</Option>
              <Option value={2}>Customer</Option>
            </Select>
          </Form.Item>
          <Form.Item>
            {/* --- CẬP NHẬT: Tên nút động --- */}
            <Button type="primary" htmlType="submit" block>
              {editingUser ? "Cập nhật" : "Thêm mới"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManagement;

