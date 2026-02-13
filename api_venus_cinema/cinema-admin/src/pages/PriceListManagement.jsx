import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Image } from 'antd';
import api from '../api';

const PriceListManagement = () => {
    const [priceLists, setPriceLists] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPriceList, setEditingPriceList] = useState(null);
    const [form] = Form.useForm();

    const fetchPriceLists = async () => {
        try {
            const response = await api.get('/pricelist');
            setPriceLists(response.data);
        } catch (error) {
            message.error("Không thể tải danh sách bảng giá!");
        }
    };

    useEffect(() => {
        fetchPriceLists();
    }, []);

    const handleFinish = async (values) => {
        try {
            if (editingPriceList) {
                await api.put(`/pricelist/${editingPriceList.id}`, values);
                message.success("Cập nhật bảng giá thành công!");
            } else {
                await api.post('/pricelist', values);
                message.success("Thêm bảng giá thành công!");
            }
            setIsModalOpen(false);
            setEditingPriceList(null);
            fetchPriceLists();
        } catch (error) {
            message.error("Thao tác thất bại! Vui lòng thử lại.");
        }
    };

    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Bạn có chắc chắn muốn xóa bảng giá này?',
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    await api.delete(`/pricelist/${id}`);
                    message.success("Xóa bảng giá thành công!");
                    fetchPriceLists();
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
            title: 'Địa điểm',
            dataIndex: 'location',
            key: 'location',
        },
        {
            title: 'Ngày hiệu lực',
            dataIndex: 'effective_date',
            key: 'effective_date',
        },
        {
            title: 'Hành động',
            key: 'action',
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => {
                        setEditingPriceList(record);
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
                    setEditingPriceList(null);
                    form.resetFields();
                    setIsModalOpen(true);
                }}
                style={{ marginBottom: 16 }}
            >
                Thêm Bảng giá
            </Button>
            <Table columns={columns} dataSource={priceLists} rowKey="id" />

            <Modal
                title={editingPriceList ? "Sửa Bảng giá" : "Thêm Bảng giá mới"}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                destroyOnClose
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <Form.Item name="location" label="Địa điểm" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="effective_date" label="Ngày hiệu lực">
                        <Input />
                    </Form.Item>
                    <Form.Item name="image_url" label="Link hình ảnh">
                        <Input />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            {editingPriceList ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default PriceListManagement;
