const db = require('../config/db');

const Dashboard = {};

/**
 * Lấy các chỉ số thống kê (Tổng doanh thu, Tổng vé)
 * @param {string} startDate - Định dạng 'YYYY-MM-DD 00:00:00'
 * @param {string} endDate - Định dạng 'YYYY-MM-DD 23:59:59'
 * @param {function} callback - Callback function
 */
Dashboard.getStats = (startDate, endDate, callback) => {
    // Tối ưu: Chạy 2 truy vấn con (subquery) trong 1 truy vấn duy nhất để lấy cả 2 chỉ số
    // Cách này tránh việc JOIN sai, dẫn đến tính trùng lặp doanh thu
    const statsQuery = `
        SELECT
            (
                SELECT IFNULL(SUM(total_amount), 0) 
                FROM Bookings 
                WHERE status = 'Thành công' 
                  AND booking_time BETWEEN ? AND ?
            ) AS totalRevenue,
            (
                SELECT IFNULL(COUNT(t.id), 0) 
                FROM Tickets t
                JOIN Bookings b ON t.booking_id = b.id
                WHERE b.status = 'Thành công' 
                  AND b.booking_time BETWEEN ? AND ?
            ) AS ticketsSold
    `;
    
    // Phải truyền 4 lần
    const params = [startDate, endDate, startDate, endDate];

    db.query(statsQuery, params, (err, results) => {
        if (err) {
            console.error("Lỗi khi lấy thống kê:", err);
            return callback(err, null);
        }
        // Trả về object đầu tiên (và duy nhất)
        callback(null, results[0]);
    });
};

/**
 * Lấy dữ liệu cho biểu đồ doanh thu
 * @param {string} selectClause - Cột select (ví dụ: 'DATE(booking_time)')
 * @param {string} startDate - 'YYYY-MM-DD 00:00:00'
 * @param {string} endDate - 'YYYY-MM-DD 23:59:59'
 * @param {function} callback - Callback function
 */
Dashboard.getRevenueChartData = (selectClause, startDate, endDate, callback) => {
    
    // Câu truy vấn này chỉ SUM từ bảng Bookings, đảm bảo không tính trùng lặp
    const chartQuery = `
        SELECT 
            ${selectClause} as name,
            SUM(total_amount) as DoanhThu
        FROM Bookings
        WHERE status = 'Thành công'
          AND booking_time >= ?
          AND booking_time <= ?
        GROUP BY name
        ORDER BY name ASC
    `;

    db.query(chartQuery, [startDate, endDate], (err, results) => {
        if (err) {
            console.error("Lỗi khi lấy dữ liệu biểu đồ:", err);
            return callback(err, null);
        }
        callback(null, results);
    });
};

module.exports = Dashboard;

