import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Image } from 'antd';
import api from '../api';

const CinemaSystemManagement = () => {
    const [cinemas, setCinemas] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCinema, setEditingCinema] = useState(null);
    const [form] = Form.useForm();

    const fetchCinemas = async () => {
        try {
            const response = await api.get('/cinema-system');
            setCinemas(response.data);
        } catch (error) {
            message.error("Không thể tải danh sách hệ thống rạp!");
        }
    };

    useEffect(() => {
        fetchCinemas();
    }, []);

    const handleFinish = async (values) => {
        try {
            if (editingCinema) {
                await api.put(`/cinema-system/${editingCinema.id}`, values);
                message.success("Cập nhật rạp thành công!");
            } else {
                await api.post('/cinema-system', values);
                message.success("Thêm rạp thành công!");
            }
            setIsModalOpen(false);
            setEditingCinema(null);
            fetchCinemas();
        } catch (error) {
            message.error("Thao tác thất bại! Vui lòng thử lại.");
        }
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Bạn có chắc chắn muốn xóa rạp này?',
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    await api.delete(`/cinema-system/${id}`);
                    message.success("Xóa rạp thành công!");
                    fetchCinemas();
                } catch (error) {
                    message.error("Xóa thất bại!");
                }
            },
        });
    };

    const columns = [
        {
            title: 'Hình ảnh',
            dataIndex: 'image_url',
            key: 'image_url',
            render: (url) => <Image width={100} src={url || 'https://placehold.co/320x230/EEE/31343C?text=No+Image'} />,
        },
        {
            title: 'Tên rạp',
            dataIndex: 'title_item',
            key: 'title_item',
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: 'Số điện thoại',
            dataIndex: 'phone_number',
            key: 'phone_number',
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => {
                        setEditingCinema(record);
                        form.setFieldsValue(record);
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
                    setEditingCinema(null);
                    form.resetFields();
                    setIsModalOpen(true);
                }}
                style={{ marginBottom: 16 }}
            >
                Thêm Rạp Mới
            </Button>
            <Table columns={columns} dataSource={cinemas} rowKey="id" />

            <Modal
                title={editingCinema ? "Sửa thông tin rạp" : "Thêm rạp mới"}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                destroyOnClose
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <Form.Item name="title_item" label="Tên rạp" rules={[{ required: true, message: 'Vui lòng nhập tên rạp!' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="address" label="Địa chỉ">
                        <Input />
                    </Form.Item>
                    <Form.Item name="phone_number" label="Số điện thoại">
                        <Input />
                    </Form.Item>
                    <Form.Item name="content_item" label="Mô tả chi tiết">
                        <Input.TextArea rows={4} />
                    </Form.Item>
                    <Form.Item name="image_url" label="Link hình ảnh">
                        <Input />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            {editingCinema ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default CinemaSystemManagement;
