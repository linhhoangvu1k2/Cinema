import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Image } from 'antd';
import api from '../api';
import dayjs from 'dayjs';

const PromotionManagement = () => {
    const [promotions, setPromotions] = useState([]);
    const [pageTitle, setPageTitle] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPromotion, setEditingPromotion] = useState(null);
    const [form] = Form.useForm();

    const fetchPromotions = async () => {
        try {
            const response = await api.get('/promotions');
            if (response.data && response.data.details) {
                setPromotions(response.data.details);
                setPageTitle(response.data.title_content || 'Quản lý khuyến mãi');
            } else {
                setPromotions([]);
            }
        } catch (error) {
            message.error("Không thể tải danh sách khuyến mãi!");
        }
    };

    useEffect(() => {
        fetchPromotions();
    }, []);

    const handleFinish = async (values) => {
        try {
            if (editingPromotion) {
                await api.put(`/promotions/${editingPromotion.id}`, values);
                message.success("Cập nhật khuyến mãi thành công!");
            } else {
                await api.post('/promotions', values);
                message.success("Thêm khuyến mãi thành công!");
            }
            setIsModalOpen(false);
            setEditingPromotion(null);
            fetchPromotions();
        } catch (error) {
            message.error("Thao tác thất bại! Vui lòng thử lại.");
        }
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Bạn có chắc chắn muốn xóa mục này?',
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    await api.delete(`/promotions/${id}`);
                    message.success("Xóa khuyến mãi thành công!");
                    fetchPromotions();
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
            render: (url) => <Image width={80} src={url || 'https://placehold.co/150x100'} />,
        },
        {
            title: 'Tiêu đề',
            dataIndex: 'title_item',
            key: 'title_item',
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'created_at',
            key: 'created_at',
            render: (text) => text ? dayjs(text).format('DD/MM/YYYY HH:mm') : '',
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => {
                        setEditingPromotion(record);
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
            <h2>{pageTitle}</h2>
            <Button
                type="primary"
                onClick={() => {
                    setEditingPromotion(null);
                    form.resetFields();
                    setIsModalOpen(true);
                }}
                style={{ marginBottom: 16 }}
            >
                Thêm khuyến mãi
            </Button>
            <Table columns={columns} dataSource={promotions} rowKey="id" />

            <Modal
                title={editingPromotion ? "Sửa khuyến mãi" : "Thêm khuyến mãi"}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                destroyOnClose
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <Form.Item name="title_item" label="Tiêu đề" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="content_item" label="Nội dung chi tiết">
                        <Input.TextArea rows={4} />
                    </Form.Item>
                    <Form.Item name="image_url" label="Link hình ảnh" rules={[{ required: true, type: 'url' }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            {editingPromotion ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default PromotionManagement;
