const Dashboard = require('../models/dashboard.model');
const dayjs = require('dayjs'); // Cần thư viện dayjs để xử lý ngày tháng

/**
 * Helper function để định dạng lại dữ liệu cho biểu đồ
 */
const formatChartData = (data, filterType) => {
    try {
        if (filterType === 'yearly') {
            // Dữ liệu trả về là số (1, 2, 3...). Cần đổi thành "Tháng 1", "Tháng 2"...
            return data.map(item => ({
                ...item,
                name: `Tháng ${item.name}` 
            }));
        }
        if (filterType === 'daily') {
            // Dữ liệu trả về là số (0, 1, ... 23). Cần đổi thành "0h", "1h"...
             return data.map(item => ({
                ...item,
                name: `${item.name}h` 
            }));
        }
        if (filterType === 'monthly') {
            // Dữ liệu trả về là ngày (YYYY-MM-DD). Cần đổi thành "Ngày DD/MM"
            return data.map(item => ({
                ...item,
                name: dayjs(item.name).format('DD/MM')
            }));
        }
    } catch (e) {
        console.error("Lỗi format biểu đồ:", e);
    }
    // Mặc định trả về dữ liệu gốc nếu có lỗi hoặc filterType không khớp
    return data; 
};

exports.getDashboardStats = (req, res) => {
    const { filterType, date } = req.query; // Ví dụ: filterType='monthly', date='2025-10-23'

    if (!filterType || !date) {
        return res.status(400).json({ message: "Vui lòng cung cấp 'filterType' (daily, monthly, yearly) và 'date'." });
    }

    let startDate, endDate, selectClause;
    const selectedDate = dayjs(date);

    try {
        switch (filterType) {
            case 'daily':
                startDate = selectedDate.startOf('day').format('YYYY-MM-DD HH:mm:ss');
                endDate = selectedDate.endOf('day').format('YYYY-MM-DD HH:mm:ss');
                selectClause = "HOUR(booking_time)"; // Truy vấn model để nhóm theo GIỜ
                break;
            case 'monthly':
                startDate = selectedDate.startOf('month').format('YYYY-MM-DD HH:mm:ss');
                endDate = selectedDate.endOf('month').format('YYYY-MM-DD HH:mm:ss');
                selectClause = "DATE(booking_time)"; // Truy vấn model để nhóm theo NGÀY
                break;
            case 'yearly':
                startDate = selectedDate.startOf('year').format('YYYY-MM-DD HH:mm:ss');
                endDate = selectedDate.endOf('year').format('YYYY-MM-DD HH:mm:ss');
                selectClause = "MONTH(booking_time)"; // Truy vấn model để nhóm theo THÁNG
                break;
            default:
                return res.status(400).json({ message: "filterType không hợp lệ. Chỉ chấp nhận 'daily', 'monthly', 'yearly'." });
        }
    } catch (e) {
         return res.status(400).json({ message: "Định dạng 'date' không hợp lệ." });
    }

    // 1. Gọi hàm lấy các chỉ số (Tổng doanh thu, Tổng vé)
    Dashboard.getStats(startDate, endDate, (err, stats) => {
        if (err) {
            return res.status(500).json({ message: "Lỗi máy chủ khi lấy chỉ số thống kê.", error: err.message });
        }

        // 2. Gọi hàm lấy dữ liệu cho biểu đồ
        Dashboard.getRevenueChartData(selectClause, startDate, endDate, (err, chartData) => {
            if (err) {
                return res.status(500).json({ message: "Lỗi máy chủ khi lấy dữ liệu biểu đồ.", error: err.message });
            }

            // 3. Format lại dữ liệu biểu đồ cho dễ đọc (ví dụ: "Tháng 1" thay vì "1")
            const formattedChartData = formatChartData(chartData, filterType);

            // 4. Trả về kết quả
            res.json({
                stats: stats,
                chartData: formattedChartData
            });
        });
    });
};

