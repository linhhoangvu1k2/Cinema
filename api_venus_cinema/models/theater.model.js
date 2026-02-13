const db = require("../config/db");

const Theater = {
  // Lấy tất cả phòng chiếu kèm tên rạp
  findAll: (callback) => {
    const query = `
        SELECT 
            t.id, 
            t.name, 
            c.name as cinema_name,
            t.cinema_id 
        FROM Theaters t
        JOIN Cinemas c ON t.cinema_id = c.id
        ORDER BY c.name, t.name;
    `;
    db.query(query, callback);
  },
};

module.exports = Theater;
