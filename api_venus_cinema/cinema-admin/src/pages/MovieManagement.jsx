import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, InputNumber, message, Image, Select } from 'antd';
import api from '../api';
import dayjs from 'dayjs';

const { Option } = Select;

const MovieManagement = () => {
    const [movies, setMovies] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState(null);
    const [form] = Form.useForm();

    const fetchMovies = async () => {
        try {
            // Sử dụng GET request public
            const response = await api.get('/movies');
            setMovies(response.data);
        } catch (error) {
            message.error("Không thể tải danh sách phim!");
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    const handleFinish = async (values) => {
        // Định dạng lại ngày và đảm bảo các giá trị là đúng
        const movieData = {
            ...editingMovie, // Lấy lại các giá trị cũ không có trong form
            ...values,
            release_date: values.release_date.format('YYYY-MM-DD'),
        };

        try {
            if (editingMovie) {
                // Sử dụng PUT request cho admin
                await api.put(`/movies/${editingMovie.id}`, movieData);
                message.success("Cập nhật phim thành công!");
            } else {
                // Sử dụng POST request cho admin
                await api.post('/movies', movieData);
                message.success("Thêm phim thành công!");
            }
            setIsModalOpen(false);
            setEditingMovie(null);
            fetchMovies(); // Tải lại danh sách phim
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Thao tác thất bại! Vui lòng thử lại.";
            message.error(errorMessage);
            console.error("API Error:", error.response?.data || error.message);
        }
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Bạn có chắc chắn muốn xóa phim này?',
            content: 'Hành động này không thể hoàn tác.',
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    // Sử dụng DELETE request cho admin
                    await api.delete(`/movies/${id}`);
                    message.success("Xóa phim thành công!");
                    fetchMovies(); // Tải lại danh sách phim
                } catch (error) {
                    const errorMessage = error.response?.data?.message || "Xóa phim thất bại!";
                    message.error(errorMessage);
                }
            },
        });
    };

    const columns = [
        {
            title: 'Poster',
            dataIndex: 'poster_url',
            key: 'poster_url',
            render: (url) => <Image width={60} src={url || 'https://via.placeholder.com/150'} />,
            width: 100,
            fixed: 'left',
        },
        {
            title: 'Tên phim',
            dataIndex: 'title',
            key: 'title',
            width: 250,
        },
        // --- CỘT MỚI ---
        {
            title: 'Phân loại',
            dataIndex: 'classification',
            key: 'classification',
            width: 120,
            align: 'center',
        },
        {
            title: 'Thể loại',
            dataIndex: 'genre',
            key: 'genre',
            width: 150,
        },
        {
            title: 'Diễn viên',
            dataIndex: 'cast',
            key: 'cast',
            width: 200,
        },
        {
            title: 'Đạo diễn',
            dataIndex: 'director',
            key: 'director',
            width: 150,
        },
        {
            title: 'Thời lượng (phút)',
            dataIndex: 'duration_minutes',
            key: 'duration_minutes',
            width: 100,
            align: 'center',
        },
        {
            title: 'Ngôn ngữ',
            dataIndex: 'language',
            key: 'language',
            width: 120,
        },
        {
            title: 'Ngày phát hành',
            dataIndex: 'release_date',
            key: 'release_date',
            render: (text) => text ? dayjs(text).format('DD/MM/YYYY') : '',
            width: 150,
        },
        {
            title: 'Hành động',
            key: 'action',
            fixed: 'right',
            width: 120,
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => {
                        setEditingMovie(record);
                        form.setFieldsValue({
                            ...record,
                            release_date: record.release_date ? dayjs(record.release_date) : null
                        });
                        setIsModalOpen(true);
                    }}>Sửa</Button>
                    <Button type="link" danger onClick={() => handleDelete(record.id)}>Xóa</Button>
                </span>
            ),
        },
    ];

    return (
        <div>
            <Button
                type="primary"
                onClick={() => {
                    setEditingMovie(null);
                    form.resetFields();
                    setIsModalOpen(true);
                }}
                style={{ marginBottom: 16 }}
            >
                Thêm phim mới
            </Button>
            <Table
                columns={columns}
                dataSource={movies}
                rowKey="id"
                scroll={{ x: 1500 }}
            />

            <Modal
                title={editingMovie ? "Sửa thông tin phim" : "Thêm phim mới"}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                destroyOnClose
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish} initialValues={{ classification: 'P' }}>
                    <Form.Item name="title" label="Tên phim" rules={[{ required: true, message: 'Vui lòng nhập tên phim!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="description" label="Mô tả">
                        <Input.TextArea rows={4} />
                    </Form.Item>
                    
                    {/* --- TRƯỜNG MỚI TRONG FORM --- */}
                    <Form.Item name="classification" label="Phân loại" rules={[{ required: true, message: 'Vui lòng chọn phân loại!' }]}>
                        <Select placeholder="Chọn phân loại phim">
                            <Option value="P">P - Mọi lứa tuổi</Option>
                            <Option value="C13">C13 - Cấm trẻ em dưới 13 tuổi</Option>
                            <Option value="C16">C16 - Cấm khán giả dưới 16 tuổi</Option>
                            <Option value="C18">C18 - Cấm khán giả dưới 18 tuổi</Option>
                        </Select>
                    </Form.Item>
                    
                    <Form.Item name="cast" label="Diễn viên">
                        <Input />
                    </Form.Item>
                    <Form.Item name="director" label="Đạo diễn" rules={[{ required: true, message: 'Vui lòng nhập tên đạo diễn!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="genre" label="Thể loại" rules={[{ required: true, message: 'Vui lòng nhập thể loại!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="duration_minutes" label="Thời lượng (phút)" rules={[{ required: true, message: 'Vui lòng nhập thời lượng!' }]}>
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="release_date" label="Ngày phát hành" rules={[{ required: true, message: 'Vui lòng chọn ngày phát hành!' }]}>
                        <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                    </Form.Item>
                    <Form.Item name="poster_url" label="Link Poster phim">
                        <Input />
                    </Form.Item>
                    <Form.Item name="trailer_url" label="Link Trailer phim">
                        <Input />
                    </Form.Item>
                    <Form.Item name="language" label="Ngôn ngữ">
                        <Input />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            {editingMovie ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default MovieManagement;