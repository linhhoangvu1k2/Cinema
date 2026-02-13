import React, { useState, useEffect } from 'react';
import { Card, Col, Row, Statistic, message, Select, DatePicker, Spin, Space } from 'antd';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../api';
import dayjs from 'dayjs';

const { Option } = Select;

const Dashboard = () => {
    // State cho các chỉ số
    const [stats, setStats] = useState({ totalRevenue: 0, ticketsSold: 0 });
    // State cho dữ liệu biểu đồ
    const [chartData, setChartData] = useState([]);
    // State cho bộ lọc
    const [filterType, setFilterType] = useState('monthly'); // 'daily', 'monthly', 'yearly'
    const [selectedDate, setSelectedDate] = useState(dayjs()); // Mặc định là ngày/tháng/năm hiện tại
    // State tải dữ liệu
    const [loading, setLoading] = useState(false);

    // Tự động gọi API khi bộ lọc thay đổi
    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!selectedDate) return;

            setLoading(true);
            try {
                // Format ngày tháng gửi đi (ví dụ: '2025-10-25')
                const formattedDate = selectedDate.format('YYYY-MM-DD');
                
                // Gọi API với params
                const response = await api.get('/admin/dashboard-stats', {
                    params: {
                        filterType: filterType,
                        date: formattedDate
                    }
                });
                
                // Cập nhật state với dữ liệu thật
                setStats(response.data.stats);
                setChartData(response.data.chartData);

            } catch (error) {
                const errorMsg = error.response?.data?.message || "Không thể tải dữ liệu dashboard!";
                message.error(errorMsg);
                // Nếu lỗi thì reset dữ liệu
                setStats({ totalRevenue: 0, ticketsSold: 0 });
                setChartData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [filterType, selectedDate]); // Phụ thuộc: chạy lại khi 1 trong 2 giá trị này thay đổi

    // Helper_Function: Lấy kiểu DatePicker (ngày, tháng, năm)
    const getPickerType = () => {
        if (filterType === 'daily') return 'date';
        if (filterType === 'monthly') return 'month';
        if (filterType === 'yearly') return 'year';
        return 'date';
    };

    // Helper_Function: Lấy định dạng ngày tháng
     const getDateFormat = () => {
        if (filterType === 'daily') return 'DD/MM/YYYY';
        if (filterType === 'monthly') return 'MM/YYYY';
        if (filterType === 'yearly') return 'YYYY';
        return 'DD/MM/YYYY';
    };

    // Helper_Function: Lấy tiêu đề biểu đồ
    const getChartTitle = () => {
        const dateStr = selectedDate.format(getDateFormat());
         if (filterType === 'daily') return `Thống kê doanh thu trong ngày ${dateStr}`;
        if (filterType === 'monthly') return `Thống kê doanh thu trong tháng ${dateStr}`;
        if (filterType === 'yearly') return `Thống kê doanh thu trong năm ${dateStr}`;
        return 'Thống kê doanh thu';
    };


    return (
        <div>
            {/* BỘ LỌC */}
            <Space style={{ marginBottom: 16 }}>
                <Select value={filterType} onChange={setFilterType} style={{ width: 120 }}>
                    <Option value="daily">Theo Ngày</Option>
                    <Option value="monthly">Theo Tháng</Option>
                    <Option value="yearly">Theo Năm</Option>
                </Select>
                <DatePicker 
                    value={selectedDate} 
                    onChange={setSelectedDate} 
                    picker={getPickerType()} // 'date', 'month', 'year'
                    format={getDateFormat()}
                    allowClear={false} // Không cho phép xóa rỗng
                />
            </Space>

            {/* NỘI DUNG THỐNG KÊ */}
            <Spin spinning={loading}>
                {/* Các chỉ số */}
                <Row gutter={16}>
                    <Col span={12}>
                        <Card>
                            <Statistic 
                                title="Tổng doanh thu" 
                                value={stats.totalRevenue || 0} 
                                suffix="VND" 
                                valueStyle={{ color: '#3f8600' }}
                            />
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card>
                            <Statistic 
                                title="Tổng vé đã bán" 
                                value={stats.ticketsSold || 0} 
                                valueStyle={{ color: '#1890ff' }}
                            />
                        </Card>
                    </Col>
                </Row>

                {/* Biểu đồ */}
                <Card title={getChartTitle()} style={{ marginTop: 24 }}>
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip formatter={(value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)} />
                                <Legend />
                                <Bar dataKey="DoanhThu" fill="#8884d8" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '50px 0', color: '#888' }}>
                            {loading ? "Đang tải dữ liệu..." : "Không có dữ liệu cho thời gian này."}
                        </div>
                    )}
                </Card>
            </Spin>
        </div>
    );
};

export default Dashboard;

