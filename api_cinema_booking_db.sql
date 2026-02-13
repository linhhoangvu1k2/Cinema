-- Xóa CSDL nếu đã tồn tại để tránh lỗi
DROP DATABASE IF EXISTS cinema_booking_db;

-- Tạo CSDL mới
CREATE DATABASE cinema_booking_db;

-- Sử dụng CSDL vừa tạo
USE cinema_booking_db;

-- -----------------------------------------------------
-- Bảng `Users`
-- -----------------------------------------------------
CREATE TABLE Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone_number VARCHAR(20) UNIQUE,
  password VARCHAR(255) NOT NULL,
  date_of_birth DATE,
  address TEXT, -- Thêm trường địa chỉ
  gender ENUM('Male', 'Female', 'Other'), -- Thêm trường giới tính
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- -----------------------------------------------------
-- Bảng `Roles`
-- -----------------------------------------------------
CREATE TABLE Roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  role_name VARCHAR(50) NOT NULL UNIQUE
);

-- -----------------------------------------------------
-- Bảng trung gian `User_Roles`
-- -----------------------------------------------------
CREATE TABLE User_Roles (
  user_id INT,
  role_id INT,
  PRIMARY KEY (user_id, role_id),
  FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (role_id) REFERENCES Roles(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Movies`
-- -----------------------------------------------------
CREATE TABLE Movies (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  director VARCHAR(255),
  cast TEXT,
  duration_minutes INT,
  release_date DATE,
  poster_url VARCHAR(255),
  trailer_url VARCHAR(255),
  language VARCHAR(100) -- Thêm trường ngôn ngữ
);

-- -----------------------------------------------------
-- Bảng `Genres`
-- -----------------------------------------------------
CREATE TABLE Genres (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- -----------------------------------------------------
-- Bảng trung gian `Movie_Genres`
-- -----------------------------------------------------
CREATE TABLE Movie_Genres (
  movie_id INT,
  genre_id INT,
  PRIMARY KEY (movie_id, genre_id),
  FOREIGN KEY (movie_id) REFERENCES Movies(id) ON DELETE CASCADE,
  FOREIGN KEY (genre_id) REFERENCES Genres(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Cinemas`
-- -----------------------------------------------------
CREATE TABLE Cinemas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255) -- Bỏ trường city
);

-- -----------------------------------------------------
-- Bảng `Theaters` (Phòng chiếu)
-- -----------------------------------------------------
CREATE TABLE Theaters (
  id INT PRIMARY KEY AUTO_INCREMENT,
  cinema_id INT,
  name VARCHAR(100) NOT NULL,
  total_seats INT,
  FOREIGN KEY (cinema_id) REFERENCES Cinemas(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Seats`
-- -----------------------------------------------------
CREATE TABLE Seats (
  id INT PRIMARY KEY AUTO_INCREMENT,
  theater_id INT,
  row_char CHAR(1) NOT NULL,
  seat_number INT NOT NULL,
  type ENUM('Standard', 'VIP', 'Couple') DEFAULT 'Standard',
  FOREIGN KEY (theater_id) REFERENCES Theaters(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Showtimes` (Suất chiếu)
-- -----------------------------------------------------
CREATE TABLE Showtimes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  movie_id INT,
  theater_id INT,
  start_time DATETIME NOT NULL,
  end_time DATETIME NOT NULL,
  FOREIGN KEY (movie_id) REFERENCES Movies(id) ON DELETE CASCADE,
  FOREIGN KEY (theater_id) REFERENCES Theaters(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Bookings`
-- -----------------------------------------------------
CREATE TABLE Bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  showtime_id INT,
  total_amount DECIMAL(10, 2) NOT NULL,
  status ENUM('Pending', 'Confirmed', 'Cancelled') DEFAULT 'Pending',
  booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE,
  FOREIGN KEY (showtime_id) REFERENCES Showtimes(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Tickets`
-- -----------------------------------------------------
CREATE TABLE Tickets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  booking_id INT,
  seat_id INT,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (booking_id) REFERENCES Bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES Seats(id) ON DELETE CASCADE
);

-- -----------------------------------------------------
-- Bảng `Payments`
-- -----------------------------------------------------
CREATE TABLE Payments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  booking_id INT,
  payment_method VARCHAR(100),
  transaction_id VARCHAR(255),
  status ENUM('Success', 'Failed') DEFAULT 'Failed',
  payment_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES Bookings(id) ON DELETE CASCADE
);

-- Chèn dữ liệu mẫu (Tùy chọn)
INSERT INTO Roles (role_name) VALUES ('Admin'), ('Customer');


ALTER TABLE Payments ADD CONSTRAINT unique_booking_payment UNIQUE (booking_id);

select * from Bookings;
select * from Payments;


DELIMITER $$
CREATE PROCEDURE generate_seats(
  IN p_theater_id INT,
  IN p_rows VARCHAR(255),          -- ví dụ 'ABCDEFGH'
  IN p_seats_per_row INT,          -- ví dụ 12
  IN p_vip_rows VARCHAR(255)       -- ví dụ 'D,E,F' (không có space)
)
BEGIN
  DECLARE i INT DEFAULT 1;
  DECLARE j INT;
  DECLARE row_count INT DEFAULT CHAR_LENGTH(p_rows);
  DECLARE r CHAR(1);

  WHILE i <= row_count DO
    SET r = SUBSTRING(p_rows, i, 1);
    SET j = 1;
    WHILE j <= p_seats_per_row DO
      IF NOT EXISTS (
        SELECT 1 FROM Seats
        WHERE theater_id = p_theater_id
          AND row_char = r
          AND seat_number = j
      ) THEN
        INSERT INTO Seats (theater_id, row_char, seat_number, type)
        VALUES (
          p_theater_id,
          r,
          j,
          IF(FIND_IN_SET(r, p_vip_rows) > 0, 'VIP', 'Standard')
        );
      END IF;
      SET j = j + 1;
    END WHILE;
    SET i = i + 1;
  END WHILE;
END$$
DELIMITER ;


CALL generate_seats(1, 'ABCDEFGH', 12, 'D,E,F');


DELIMITER $$
CREATE TRIGGER trg_showtimes_before_insert
BEFORE INSERT ON Showtimes
FOR EACH ROW
BEGIN
  IF NEW.end_time <= NEW.start_time THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'end_time phải lớn hơn start_time';
  END IF;
END$$


-- Ktra end_time > start_time
CREATE TRIGGER trg_showtimes_before_update
BEFORE UPDATE ON Showtimes
FOR EACH ROW
BEGIN
  IF NEW.end_time <= NEW.start_time THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'end_time phải lớn hơn start_time';
  END IF;
END$$
DELIMITER ;


CREATE TABLE IF NOT EXISTS ShowSeatStatus (
  showtime_id INT NOT NULL,
  seat_id INT NOT NULL,
  status ENUM('available','held','booked') NOT NULL DEFAULT 'available',
  hold_token VARCHAR(255) NULL,
  hold_until DATETIME NULL,
  locked_by_user INT NULL,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (showtime_id, seat_id),
  FOREIGN KEY (showtime_id) REFERENCES Showtimes(id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES Seats(id) ON DELETE CASCADE
);


DELIMITER $$
CREATE PROCEDURE initialize_show_seats(IN p_showtime_id INT)
BEGIN
  DECLARE th INT;
  SELECT theater_id INTO th FROM Showtimes WHERE id = p_showtime_id;
  -- Insert chỉ những ghế chưa có trạng thái cho showtime này
  INSERT IGNORE INTO ShowSeatStatus (showtime_id, seat_id, status)
  SELECT p_showtime_id, s.id, 'available' FROM Seats s WHERE s.theater_id = th;
END$$
DELIMITER ;


CREATE TABLE IF NOT EXISTS Seat_Pricing (
  id INT AUTO_INCREMENT PRIMARY KEY,
  theater_id INT NULL,
  showtime_id INT NULL,
  seat_type ENUM('Standard','VIP','Couple') NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  valid_from DATETIME NULL,
  valid_to DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (theater_id) REFERENCES Theaters(id) ON DELETE CASCADE,
  FOREIGN KEY (showtime_id) REFERENCES Showtimes(id) ON DELETE CASCADE
);


INSERT INTO Seat_Pricing (theater_id, seat_type, price) VALUES
(1, 'Standard', 75000.00),
(1, 'VIP', 90000.00),
(1, 'Couple', 140000.00);

INSERT INTO Seat_Pricing (showtime_id, seat_type, price) VALUES
(5, 'VIP', 120000.00); -- suất 5 có VIP giá khác


UPDATE Payments SET status = 'Thành công' WHERE id IN (1,2,4,5,6,8,9);
UPDATE Payments SET status = 'Hủy' WHERE id IN (3,7,10);

UPDATE Payments SET payment_method = 'Thẻ tín dụng' WHERE payment_method = 'Thẻ tín dụng';
UPDATE Payments SET payment_method = 'Momo' WHERE payment_method = 'Momo';


-- 1) Sửa Bookings.status sang tiếng Việt
ALTER TABLE Bookings
  MODIFY COLUMN status ENUM('Chờ xử lý','Thành công','Hủy')
  NOT NULL DEFAULT 'Chờ xử lý';

-- 2) Sửa Payments.status sang tiếng Việt và default
ALTER TABLE Payments
  MODIFY COLUMN status ENUM('Đang xử lý','Thành công','Thất bại','Hủy')
  NOT NULL DEFAULT 'Đang xử lý';

-- 3) Sửa Payments.payment_method sang ENUM
ALTER TABLE Payments
  MODIFY COLUMN payment_method
    ENUM('Thẻ tín dụng','Momo','ZaloPay','Thẻ ngân hàng','Tiền mặt','Chuyển khoản','Khác')
    NULL;

-- 4) Thêm unique constraint cho Payments.booking_id (xử lý duplicates trước khi chạy)
ALTER TABLE Payments
  ADD CONSTRAINT uniq_payment_booking UNIQUE (booking_id);

-- 5) Sửa Movies.classification
ALTER TABLE Movies
  MODIFY COLUMN classification
    ENUM('P','K','T13','T16','T18')
    NOT NULL
    DEFAULT 'P'
    COMMENT 'P: Phổ biến mọi lứa tuổi; K: Phổ biến mọi lứa tuổi, trẻ em cần người giám hộ; T13: 13+; T16: 16+; T18: 18+';

-- 6) Tạo bảng ShowSeatStatus
CREATE TABLE IF NOT EXISTS ShowSeatStatus (
  showtime_id INT NOT NULL,
  seat_id INT NOT NULL,
  status ENUM('available','held','booked') NOT NULL DEFAULT 'available',
  hold_token VARCHAR(255) NULL,
  hold_until DATETIME NULL,
  locked_by_user INT NULL,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (showtime_id, seat_id),
  FOREIGN KEY (showtime_id) REFERENCES Showtimes(id) ON DELETE CASCADE,
  FOREIGN KEY (seat_id) REFERENCES Seats(id) ON DELETE CASCADE
);

-- 7) Tạo bảng Seat_Pricing
CREATE TABLE IF NOT EXISTS Seat_Pricing (
  id INT AUTO_INCREMENT PRIMARY KEY,
  theater_id INT NULL,
  showtime_id INT NULL,
  seat_type ENUM('Standard','VIP','Couple') NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  valid_from DATETIME NULL,
  valid_to DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (theater_id) REFERENCES Theaters(id) ON DELETE CASCADE,
  FOREIGN KEY (showtime_id) REFERENCES Showtimes(id) ON DELETE CASCADE
);



-- 8) Stored procedure generate_seats (copy từng block, kiểm tra)
DELIMITER $$
CREATE PROCEDURE generate_seats(
  IN p_theater_id INT,
  IN p_rows VARCHAR(255),
  IN p_seats_per_row INT,
  IN p_vip_rows VARCHAR(255)
)
BEGIN
  DECLARE i INT DEFAULT 1;
  DECLARE j INT;
  DECLARE row_count INT DEFAULT CHAR_LENGTH(p_rows);
  DECLARE r CHAR(1);

  WHILE i <= row_count DO
    SET r = SUBSTRING(p_rows, i, 1);
    SET j = 1;
    WHILE j <= p_seats_per_row DO
      IF NOT EXISTS (
        SELECT 1 FROM Seats
        WHERE theater_id = p_theater_id
          AND row_char = r
          AND seat_number = j
      ) THEN
        INSERT INTO Seats (theater_id, row_char, seat_number, type)
        VALUES (
          p_theater_id,
          r,
          j,
          IF(FIND_IN_SET(r, p_vip_rows) > 0, 'VIP', 'Standard')
        );
      END IF;
      SET j = j + 1;
    END WHILE;
    SET i = i + 1;
  END WHILE;
END$$
DELIMITER ;

-- 9) Stored procedure initialize_show_seats
DELIMITER $$
CREATE PROCEDURE initialize_show_seats(IN p_showtime_id INT)
BEGIN
  DECLARE th INT;
  SELECT theater_id INTO th FROM Showtimes WHERE id = p_showtime_id;
  INSERT IGNORE INTO ShowSeatStatus (showtime_id, seat_id, status)
  SELECT p_showtime_id, s.id, 'available' FROM Seats s WHERE s.theater_id = th;
END$$
DELIMITER ;

-- 10) Trigger kiểm tra thời gian showtime
DELIMITER $$
CREATE TRIGGER trg_showtimes_before_insert
BEFORE INSERT ON Showtimes
FOR EACH ROW
BEGIN
  IF NEW.end_time <= NEW.start_time THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'end_time phải lớn hơn start_time';
  END IF;
END$$

CREATE TRIGGER trg_showtimes_before_update
BEFORE UPDATE ON Showtimes
FOR EACH ROW
BEGIN
  IF NEW.end_time <= NEW.start_time THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'end_time phải lớn hơn start_time';
  END IF;
END$$
DELIMITER ;


SET SQL_SAFE_UPDATES = 0;

-- Sau đó chạy các lệnh UPDATE của bạn:
UPDATE Bookings 
SET status = 'Chờ xử lý' 
WHERE status IN ('Pending','pending', 'PENDING');

UPDATE Bookings 
SET status = 'Thành công' 
WHERE status IN ('Confirmed','confirmed','Success','success');

UPDATE Bookings 
SET status = 'Hủy' 
WHERE status IN ('Cancelled','cancelled','Canceled','canceled');

-- Sau khi xong, bật lại chế độ an toàn:
SET SQL_SAFE_UPDATES = 1;

SELECT DISTINCT status FROM Bookings;
SELECT DISTINCT status FROM Payments;

SHOW COLUMNS FROM Movies LIKE 'classification';

SELECT DISTINCT classification FROM Movies;

select * from users;


ALTER TABLE Movies ADD COLUMN classification ENUM('P', 'C13', 'C16', 'C18') NOT NULL COMMENT 'Phân loại độ tuổi (P: Mọi lứa tuổi)'; -- ----------------------------------------------------- -- Bảng Price_List (Bảng giá vé tổng quan) -- Bảng này lưu thông tin chung cho mỗi bảng giá vé của từng rạp. -- ----------------------------------------------------- CREATE TABLE Price_List ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng location VARCHAR(255) NOT NULL, -- Tên hoặc địa điểm của rạp (VD: "Venus Cinema Chí Linh") effective_date VARCHAR(255), -- Ngày bắt đầu áp dụng bảng giá (VD: "12/2024") image_url VARCHAR(255) -- Đường dẫn đến ảnh đại diện cho bảng giá ); -- ----------------------------------------------------- -- Bảng Price_List_Details (Chi tiết bảng giá vé) -- Bảng này chứa các hình ảnh chi tiết hoặc nội dung cụ thể cho một bảng giá. -- ----------------------------------------------------- CREATE TABLE Price_List_Details ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng price_list_id INT, -- Khóa ngoại, liên kết với bảng Price_List content TEXT, -- Nội dung mô tả thêm (nếu cần) image_url VARCHAR(255), -- Đường dẫn đến hình ảnh chi tiết của bảng giá FOREIGN KEY (price_list_id) REFERENCES Price_List(id) ON DELETE CASCADE -- Ràng buộc khóa ngoại ); -- ----------------------------------------------------- -- Bảng Promotions (Tổng quan về chương trình khuyến mãi) -- Bảng này chứa nội dung giới thiệu chung cho trang khuyến mãi. -- ----------------------------------------------------- CREATE TABLE Promotions ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng title_content TEXT -- Nội dung chính ở đầu trang khuyến mãi ); -- ----------------------------------------------------- -- Bảng Promotion_Details (Chi tiết từng khuyến mãi) -- Bảng này lưu thông tin cho mỗi mục khuyến mãi cụ thể. -- ----------------------------------------------------- CREATE TABLE Promotion_Details ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng promotion_id INT, -- Khóa ngoại, liên kết với bảng Promotions title_item VARCHAR(255), -- Tiêu đề của mục khuyến mãi (VD: "Ưu đãi combo 1") content_item TEXT, -- Nội dung chi tiết của khuyến mãi image_url VARCHAR(255), -- Đường dẫn đến ảnh của mục khuyến mãi FOREIGN KEY (promotion_id) REFERENCES Promotions(id) ON DELETE CASCADE -- Ràng buộc khóa ngoại ); -- ----------------------------------------------------- -- Bảng Cinema_System (Hệ thống rạp - Tổng quan) -- Bảng cha chứa thông tin chung, có thể không cần dùng nhiều. -- ----------------------------------------------------- CREATE TABLE Cinema_System ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng name VARCHAR(255) -- Tên chung của hệ thống rạp, VD: "Hệ thống Venus Cinema" ); -- ----------------------------------------------------- -- Bảng Cinema_System_Details (Chi tiết từng rạp) -- Bảng này lưu thông tin chi tiết cho từng rạp trong hệ thống. -- ----------------------------------------------------- CREATE TABLE Cinema_System_Details ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng cinema_system_id INT, -- Khóa ngoại, liên kết với bảng Cinema_System title_item VARCHAR(255), -- Tên rạp (VD: "Venus Cinema Hoà Bình") content_item TEXT, -- Mô tả, địa chỉ, số điện thoại của rạp image_url VARCHAR(255), -- Đường dẫn đến hình ảnh của rạp FOREIGN KEY (cinema_system_id) REFERENCES Cinema_System(id) ON DELETE CASCADE -- Ràng buộc khóa ngoại ); -- ----------------------------------------------------- -- Bảng Contacts (Lưu trữ thông tin liên hệ từ người dùng) -- Bảng này dùng để lưu lại các thông tin mà người dùng gửi qua form liên hệ. -- ----------------------------------------------------- CREATE TABLE Contacts ( id INT PRIMARY KEY AUTO_INCREMENT, -- Khóa chính, tự động tăng name VARCHAR(255) NOT NULL, -- Họ tên người gửi phone VARCHAR(20) NOT NULL, -- Số điện thoại người gửi address TEXT, -- Địa chỉ người gửi (không bắt buộc) email VARCHAR(255) NOT NULL, -- Email người gửi message TEXT NOT NULL, -- Nội dung tin nhắn created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Thời gian gửi, tự động ghi nhận ); INSERT INTO Price_List (location, effective_date, image_url) VALUES ('Venus Cinema Chí Linh', '12/2024', 'https://www.venuscinema.vn/temp/-uploaded_bang-gia-ve-rap-phim-venus-cinema-chi-linh-update_cr_320x230.jpg'), ('Venus Cinema Hà Giang', '28/6/2024', 'https://www.venuscinema.vn/temp/-uploaded_bang%20gia%20ve%20%20venus%20cinema%20ha%20giang-02_cr_320x230.jpg'), ('Venus Cinema Hòa Bình', '17/2/2021', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_bang%20gia%20ve%20rap%20phim%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg'), ('Venus Cinema Hải Dương', '01/01/2021', 'https://www.venuscinema.vn/temp/-uploaded-slideshow_bang-gia-ve-rap-venus-hai-duong-2025_cr_320x230.jpg'); ALTER TABLE Bookings MODIFY COLUMN status ENUM('Thành công', 'Hủy') DEFAULT 'Thành công'; ALTER TABLE Payments MODIFY COLUMN status ENUM('Thành công', 'Hủy') DEFAULT 'Thành công'; ALTER TABLE Movies ADD COLUMN genre VARCHAR(255); -- Dữ liệu cho bảng Promotions và Promotion_Details INSERT INTO Promotions (id, title_content) VALUES (1, 'Hệ thống rạp Venus Cinema luôn là cụm rạp với nhiều ưu đãi khuyến mãi hàng đầu, đặc biệt khi bạn làm thẻ thành viên Venus'); INSERT INTO Promotion_Details (promotion_id, title_item, content_item, image_url) VALUES (1, 'Ưu đãi combo 1 tại Venus Cinema Hòa Bình', 'Ưu đãi đã khi xem phim dài, combo 1 với giá chỉ 70K gồm 1 nước lớn + 1 bắp lớn (chỉ áp dụng với nước uống , Pepsi, 7UP, Mirinda)', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_uu%20dai%20com%20bo%201%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg'), (1, 'Thẻ thành viên tích điểm đổi quà', 'Đăng ký thành viên, tích càng nhiều điểm đổi quà càng Khủng. Khi đăng ký thành viên của Venuscinema Hòa Bình các bạn sẽ được cấp 01 thẻ thành viên...', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_THANH-VIEN-web_cr_320x230.jpg'), (1, 'Combo bắp nước khủng', 'Ưu đãi cho combo khủng: 1 bắp + 2 nước chỉ 90K (áp dụng với nước Pepsi, 7UP, Mirinda)', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_uu%20dai%20combo%202%20venuscinema%20hoa%20binh-01_cr_320x230.jpg'); -- Dữ liệu cho bảng Cinema_System và Cinema_System_Details INSERT INTO Cinema_System (id, name) VALUES (1, 'Hệ thống Venus Cinema'); INSERT INTO Cinema_System_Details (cinema_system_id, title_item, content_item, image_url) VALUES (1, 'Venus Cinema Chí Linh', 'Venus Cinema Chí Linh nằm tại vị trí đắc địa, ngay cạnh Vincom Chí Linh...', 'https://www.venuscinema.vn/temp/-uploaded_5fa2a7ff53c8e996b0d9_cr_320x230.jpg'), (1, 'VENUS CINEMA HÀ GIANG', 'Địa chỉ: Tầng 4, TTTM Vincom Hà Giang\nĐiện thoại: 0867.425.435', 'https://www.venuscinema.vn/temp/-uploaded-gioi-thieu_VENUS%20HA%20GIANG_cr_320x230.jpg'), (1, 'Venus Cinema Hoà Bình', 'Địa chỉ: Tầng 4, TTTM Vincom Hòa Bình, P.Đồng Tiến, Tp Hòa Bình\nĐiện thoại: 0788.425.435', 'https://www.venuscinema.vn/temp/-uploaded-phim_venuscinema_cr_320x230.jpg'); -- Thêm trạng thái 'Chờ xử lý' và đặt mặc định 'Chờ xử lý' ALTER TABLE Bookings MODIFY COLUMN status ENUM('Chờ xử lý','Thành công','Hủy') NOT NULL DEFAULT 'Chờ xử lý'; SET SQL_SAFE_UPDATES = 0; -- Sau đó chạy các lệnh UPDATE của bạn: UPDATE Bookings SET status = 'Chờ xử lý' WHERE status IN ('Pending','pending', 'PENDING'); UPDATE Bookings SET status = 'Thành công' WHERE status IN ('Confirmed','confirmed','Success','success'); UPDATE Bookings SET status = 'Hủy' WHERE status IN ('Cancelled','cancelled','Canceled','canceled'); -- Cập nhật ENUM của bảng Bookings ALTER TABLE Bookings MODIFY status ENUM('Chờ xử lý', 'Thành công', 'Hủy') DEFAULT 'Chờ xử lý'; -- Cập nhật ENUM của bảng Payments ALTER TABLE Payments MODIFY status ENUM('Chờ xử lý', 'Thành công', 'Hủy') DEFAULT 'Chờ xử lý'; -- Cập nhật dữ liệu sang tiếng Việt UPDATE Bookings SET status = 'Chờ xử lý' WHERE status IN ('Pending','pending','PENDING'); UPDATE Bookings SET status = 'Thành công' WHERE status IN ('Confirmed','confirmed','Success','success'); UPDATE Bookings SET status = 'Hủy' WHERE status IN ('Cancelled','cancelled','Canceled','canceled'); UPDATE Payments SET status = 'Chờ xử lý' WHERE status IN ('Pending','pending','PENDING'); UPDATE Payments SET status = 'Thành công' WHERE status IN ('Confirmed','confirmed','Success','success'); UPDATE Payments SET status = 'Hủy' WHERE status IN ('Cancelled','cancelled','Canceled','canceled'); -- Sau khi xong, bật lại chế độ an toàn: SET SQL_SAFE_UPDATES = 1; SET SQL_SAFE_UPDATES = 0; SELECT DISTINCT status FROM Bookings; SELECT DISTINCT status FROM Payments; select * from Movies; -- Nếu đã có column classification, chạy MODIFY ALTER TABLE Movies MODIFY COLUMN classification ENUM('P','K','T13','T16','T18') NOT NULL DEFAULT 'P' COMMENT 'P: Phổ biến mọi lứa tuổi; K: Phổ biến mọi lứa tuổi, trẻ em cần người giám hộ; T13: 13+; T16: 16+; T18: 18+'; -- Cập nhật các giá trị cũ về định dạng mới UPDATE Movies SET classification = 'P' WHERE classification IS NULL OR classification IN ('', 'ALL', 'G', 'PG'); UPDATE Movies SET classification = 'K' WHERE classification IN ('K', 'Kid', 'Children'); UPDATE Movies SET classification = 'T13' WHERE classification IN ('C13', '13+', 'T-13'); SHOW COLUMNS FROM Movies LIKE 'classification'; SET SQL_SAFE_UPDATES = 0; UPDATE Movies SET classification = 'P'; SET SQL_SAFE_UPDATES = 1; ALTER TABLE Movies MODIFY COLUMN classification ENUM('P','K','T13','T16','T18') NOT NULL DEFAULT 'P' COMMENT 'P: Mọi lứa tuổi; K: Cần giám hộ; T13: 13+; T16: 16+; T18: 18+'; UPDATE Movies SET classification = 'T13' WHERE title LIKE '%Anh Hùng%'; UPDATE Movies SET classification = 'T16' WHERE title LIKE '%Tình%'; UPDATE Movies SET classification = 'T18' WHERE title LIKE '%Ác Mộng%'; UPDATE Movies SET classification = 'K' WHERE title LIKE '%Phép Thuật%'; UPDATE Movies SET classification = 'T13' WHERE classification IN ('C13','13+','T-13'); UPDATE Movies SET classification = 'T16' WHERE classification IN ('C16','16+','T-16'); UPDATE Movies SET classification = 'T18' WHERE classification IN ('C18','18+','T-18','R','NC-17'); UPDATE Movies SET classification = 'P' WHERE classification IS NULL OR classification NOT IN ('P','K','C13','C16','C18','T13','T16','T18','G','PG','R','NC-17'); ALTER TABLE Movies MODIFY COLUMN classification ENUM('P','K','T13','T16','T18') NOT NULL DEFAULT 'P' COMMENT 'P: Phổ biến mọi lứa tuổi; K: Trẻ em cần người giám hộ; T13: 13+; T16: 16+; T18: 18+'; UPDATE Movies SET classification = 'P' WHERE classification IN ('ALL', 'G', 'PG', 'U', 'General'); UPDATE Movies SET classification = 'K' WHERE classification IN ('PG-13', 'P-K', 'Kid', 'Family'); UPDATE Movies SET classification = 'T13' WHERE classification IN ('C13','13+','T-13'); UPDATE Movies SET classification = 'T16' WHERE classification IN ('C16','16+','T-16'); UPDATE Movies SET classification = 'T18' WHERE classification IN ('C18','18+','T-18','R','NC-17'); SELECT DISTINCT classification FROM Movies; SELECT DISTINCT classification FROM Movies; select * from Movies; SELECT classification, COUNT(*) AS so_luong FROM Movies GROUP BY classification ORDER BY so_luong DESC; SHOW COLUMNS FROM Movies LIKE 'classification'; SELECT DISTINCT classification FROM Movies; ALTER TABLE Payments ADD CONSTRAINT unique_booking_payment UNIQUE (booking_id); DELIMITER $$ CREATE PROCEDURE generate_seats( IN p_theater_id INT, IN p_rows VARCHAR(255), -- ví dụ 'ABCDEFGH' IN p_seats_per_row INT, -- ví dụ 12 IN p_vip_rows VARCHAR(255) -- ví dụ 'D,E,F' (không có space) ) BEGIN DECLARE i INT DEFAULT 1; DECLARE j INT; DECLARE row_count INT DEFAULT CHAR_LENGTH(p_rows); DECLARE r CHAR(1); WHILE i <= row_count DO SET r = SUBSTRING(p_rows, i, 1); SET j = 1; WHILE j <= p_seats_per_row DO IF NOT EXISTS ( SELECT 1 FROM Seats WHERE theater_id = p_theater_id AND row_char = r AND seat_number = j ) THEN INSERT INTO Seats (theater_id, row_char, seat_number, type) VALUES ( p_theater_id, r, j, IF(FIND_IN_SET(r, p_vip_rows) > 0, 'VIP', 'Standard') ); END IF; SET j = j + 1; END WHILE; SET i = i + 1; END WHILE; END$$ DELIMITER ; CALL generate_seats(1, 'ABCDEFGH', 12, 'D,E,F'); UPDATE Movies SET classification = 'T16' WHERE classification IN ('C16', '16+', 'T-16'); UPDATE Movies SET classification = 'T18' WHERE classification IN ('C18', '18+', 'T-18', 'R', 'NC-17'); -- Ví dụ chuyển các giá trị tiếng Anh sang tiếng Việt (nếu còn) UPDATE Bookings SET status = 'Chờ xử lý' WHERE status IN ('Pending','pending', 'PENDING'); UPDATE Bookings SET status = 'Thành công' WHERE status IN ('Confirmed','confirmed','Success','success'); UPDATE Bookings SET status = 'Hủy' WHERE status IN ('Cancelled','cancelled','Canceled','canceled'); INSERT INTO Bookings (user_id, showtime_id, total_amount, status) VALUES (1, 1, 200000, 'Thành công'), (2, 2, 150000, 'Chờ xử lý'), (3, 3, 250000, 'Hủy'); Tôi có 1 số thông tin như này , với csdl tôi đã cập nhật như bạn bảo trừ phần đánh index để truy cập nhanh hơn thôi , cái mục 9.3 bên trên của bạn ấy , cần những api nào thì bạn tạo cho tôi luôn , với cấu trúc như tôi đã cung cấp


-- =====================================================
-- 🎬 DATABASE: Cinema Booking System (Chuẩn hóa đầy đủ)
-- =====================================================

-- ======================
-- 🧱 1️⃣ BẢNG GIÁ VÉ
-- ======================

-- Bảng Price_List (bảng giá vé tổng quan)
CREATE TABLE Price_List (
    id INT PRIMARY KEY AUTO_INCREMENT,
    location VARCHAR(255) NOT NULL,
    effective_date VARCHAR(255),
    image_url VARCHAR(255)
);

-- Bảng Price_List_Details (chi tiết từng bảng giá)
CREATE TABLE Price_List_Details (
    id INT PRIMARY KEY AUTO_INCREMENT,
    price_list_id INT,
    content TEXT,
    image_url VARCHAR(255),
    FOREIGN KEY (price_list_id) REFERENCES Price_List(id) ON DELETE CASCADE
);

-- ======================
-- 🎁 2️⃣ KHUYẾN MÃI
-- ======================

CREATE TABLE Promotions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title_content TEXT
);

CREATE TABLE Promotion_Details (
    id INT PRIMARY KEY AUTO_INCREMENT,
    promotion_id INT,
    title_item VARCHAR(255),
    content_item TEXT,
    image_url VARCHAR(255),
    FOREIGN KEY (promotion_id) REFERENCES Promotions(id) ON DELETE CASCADE
);

select * from Promotion_Details;
select * from Promotions;
select * from Price_List;
ALTER TABLE Promotion_Details
ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

select * from Cinema_System_Details;
update Cinema_System_Details
set content_item = "Địa chỉ: 363 Nguyễn Văn Linh, P. Phạm Ngũ Lão, Tp. Hải Dương
Điện thoại: 0904.425.435

Hải Dương là nơi khởi đầu của Venus Cinema, với ước mơ cháy bỏng là Mang rạp chiếu phim tiêu chuẩn tới cho người dân Tp Hải Dương từ những năm 2011. Venus Cinema Hải Dương hình thành từ phong trào cafe3D HD nhưng ngay từ đầu lãnh đạo Venus Hải Dương đã định hướng và có kế hoạch xây dựng rạp chính quy chiếu phim bản quyền cùng các hệ thống rạp khác. Tới năm 2013 phòng chiếu kỹ thuật số đầu tiên tại TP Hải Dương được xây dựng. Sự cố gắng và nỗ lực không ngừng nghỉ của ban lãnh đạo Venus cuối cùng cũng đưa họ bắt đầu một hành trình hoàn toàn mới.
Với lợi thế là cụm rạp đầu tiên tại thành phố Hải Dương, nhiều thế hệ khách hàng thân thiết đi xem tại Venus từ thời yêu nhau tới nay đã dẫn cả hai con đi xem cùng, Venus Hải Dương đã mang lại rất nhiều những kỷ niệm đẹp đẽ cho biết bao các bạn trẻ. Dù có hạn chế về diện tích (do điều kiện mặt bằng) nhưng Venus Hải Dương luôn không ngừng cải tiến để phục vụ các bạn tốt nhất có thể. Hiện nay Venus Hải Dương đã tiếp tục xây dựng cụm rạp tại Trung Tâm Thương Mại Vincom Hòa Bình với diện tích lớn và phòng lớn tiêu chuẩn. Trong tương lai Venus Cinema còn có nhiều kế hoạch mở rộng với các trung tâm thương mại lớn ở các TP khác để xây dựng Venus Cinema là thương hiệu rạp chiếu phim của người Việt."
where id = 5;
select * from Cinema_System;
select * from Cinema_System_Details;

alter table Cinema_System_Details
add column address varchar(255) null;

alter table Cinema_System_Details
add column phone_number nvarchar(20) null; 

alter table Cinema_System_Details
modify column phone_number varchar(20) null;

alter table Cinema_System_Details
modify column address varchar(1000) null;

insert into Cinema_System_Details (id ,address , phone_number)
values 
(2,
"Tầng 4, TTTM Vincom Hà Giang
Venus Cinema Hà Giang tại tầng 4, Vincom Plaza Hà Giang",
"0867.425.435");

update Cinema_System_Details
set address = "210 - Hoàng Hoa Thám , P.Lai Cách , TP Hải Dương.
Venus Cinema Chí Linh hình thành từ phong trào Hilandcup nhưng ngay từ đầu lãnh đạo Venus Hải Dương đã định hướng và có kế hoạch xây dựng rạp chính quy chiếu phim bản quyền cùng các hệ thống rạp khác. Tới năm 2013 phòng chiếu kỹ thuật số đầu tiên tại TP Hải Dương được xây dựng. Sự cố gắng và nỗ lực không ngừng nghỉ của ban lãnh đạo Venus cuối cùng cũng đưa họ bắt đầu một hành trình hoàn toàn mới.",
phone_number = "0904.425.435"
where id = 1;

select * from users;


-- ======================
-- 🎦 3️⃣ HỆ THỐNG RẠP
-- ======================

CREATE TABLE Cinema_System (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255)
);

CREATE TABLE Cinema_System_Details (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cinema_system_id INT,
    title_item VARCHAR(255),
    content_item TEXT,
    image_url VARCHAR(255),
    FOREIGN KEY (cinema_system_id) REFERENCES Cinema_System(id) ON DELETE CASCADE
);

-- ======================
-- ☎️ 4️⃣ THÔNG TIN LIÊN HỆ
-- ======================

CREATE TABLE Contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 🌐 5️⃣ DỮ LIỆU MẪU
-- =====================================================

-- 🪙 Dữ liệu bảng giá
INSERT INTO Price_List (location, effective_date, image_url) VALUES
('Venus Cinema Chí Linh', '12/2024', 'https://www.venuscinema.vn/temp/-uploaded_bang-gia-ve-rap-phim-venus-cinema-chi-linh-update_cr_320x230.jpg'),
('Venus Cinema Hà Giang', '28/6/2024', 'https://www.venuscinema.vn/temp/-uploaded_bang%20gia%20ve%20%20venus%20cinema%20ha%20giang-02_cr_320x230.jpg'),
('Venus Cinema Hòa Bình', '17/2/2021', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_bang%20gia%20ve%20rap%20phim%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg'),
('Venus Cinema Hải Dương', '01/01/2021', 'https://www.venuscinema.vn/temp/-uploaded-slideshow_bang-gia-ve-rap-venus-hai-duong-2025_cr_320x230.jpg');

-- 🎁 Dữ liệu khuyến mãi
INSERT INTO Promotions (id, title_content) VALUES
(1, 'Hệ thống rạp Venus Cinema luôn là cụm rạp với nhiều ưu đãi khuyến mãi hàng đầu, đặc biệt khi bạn làm thẻ thành viên Venus');

INSERT INTO Promotion_Details (promotion_id, title_item, content_item, image_url) VALUES
(1, 'Ưu đãi combo 1 tại Venus Cinema Hòa Bình', 'Ưu đãi đã khi xem phim dài, combo 1 với giá chỉ 70K gồm 1 nước lớn + 1 bắp lớn (chỉ áp dụng với nước uống Pepsi, 7UP, Mirinda)', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_uu%20dai%20com%20bo%201%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg'),
(1, 'Thẻ thành viên tích điểm đổi quà', 'Đăng ký thành viên, tích càng nhiều điểm đổi quà càng khủng...', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_THANH-VIEN-web_cr_320x230.jpg'),
(1, 'Combo bắp nước khủng', 'Ưu đãi combo 1 bắp + 2 nước chỉ 90K', 'https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_uu%20dai%20combo%202%20venuscinema%20hoa%20binh-01_cr_320x230.jpg');

-- 🎦 Hệ thống rạp
INSERT INTO Cinema_System (id, name) VALUES (1, 'Hệ thống Venus Cinema');

INSERT INTO Cinema_System_Details (cinema_system_id, title_item, content_item, image_url) VALUES
(1, 'Venus Cinema Chí Linh', 'Venus Cinema Chí Linh nằm tại vị trí đắc địa, ngay cạnh Vincom Chí Linh...', 'https://www.venuscinema.vn/temp/-uploaded_5fa2a7ff53c8e996b0d9_cr_320x230.jpg'),
(1, 'Venus Cinema Hà Giang', 'Địa chỉ: Tầng 4, TTTM Vincom Hà Giang\nĐiện thoại: 0867.425.435', 'https://www.venuscinema.vn/temp/-uploaded-gioi-thieu_VENUS%20HA%20GIANG_cr_320x230.jpg'),
(1, 'Venus Cinema Hòa Bình', 'Địa chỉ: Tầng 4, TTTM Vincom Hòa Bình, P.Đồng Tiến, Tp Hòa Bình\nĐiện thoại: 0788.425.435', 'https://www.venuscinema.vn/temp/-uploaded-phim_venuscinema_cr_320x230.jpg');

-- =====================================================
-- 🧩 6️⃣ CẬP NHẬT TRẠNG THÁI BOOKING / PAYMENT
-- =====================================================

-- Cho phép cập nhật an toàn
SET SQL_SAFE_UPDATES = 0;

ALTER TABLE Bookings MODIFY COLUMN status ENUM('Chờ xử lý','Thành công','Hủy') NOT NULL DEFAULT 'Chờ xử lý';
ALTER TABLE Payments MODIFY COLUMN status ENUM('Chờ xử lý','Thành công','Hủy') NOT NULL DEFAULT 'Chờ xử lý';

UPDATE Bookings
SET status = CASE
    WHEN status IN ('Pending','pending','PENDING') THEN 'Chờ xử lý'
    WHEN status IN ('Confirmed','confirmed','Success','success') THEN 'Thành công'
    WHEN status IN ('Cancelled','cancelled','Canceled','canceled') THEN 'Hủy'
    ELSE status
END;

UPDATE Payments
SET status = CASE
    WHEN status IN ('Pending','pending','PENDING') THEN 'Chờ xử lý'
    WHEN status IN ('Confirmed','confirmed','Success','success') THEN 'Thành công'
    WHEN status IN ('Cancelled','cancelled','Canceled','canceled') THEN 'Hủy'
    ELSE status
END;

SET SQL_SAFE_UPDATES = 1;

-- =====================================================
-- 🎥 7️⃣ CẬP NHẬT PHIM
-- =====================================================

ALTER TABLE Movies
ADD COLUMN genre VARCHAR(255);

ALTER TABLE Movies
MODIFY COLUMN classification ENUM('P','K','T13','T16','T18')
NOT NULL DEFAULT 'P'
COMMENT 'P: Mọi lứa tuổi; K: Cần giám hộ; T13: 13+; T16: 16+; T18: 18+';

-- Gán giá trị classification hợp lý
UPDATE Movies SET classification = 'P' WHERE classification IS NULL OR classification IN ('ALL', 'G', 'PG', 'U', '');
UPDATE Movies SET classification = 'K' WHERE classification IN ('K', 'Kid', 'Family');
UPDATE Movies SET classification = 'T13' WHERE classification IN ('C13','13+','T-13');
UPDATE Movies SET classification = 'T16' WHERE classification IN ('C16','16+','T-16');
UPDATE Movies SET classification = 'T18' WHERE classification IN ('C18','18+','T-18','R','NC-17');

-- =====================================================
-- 💺 8️⃣ THỦ TỤC TẠO GHẾ
-- =====================================================

DELIMITER $$

CREATE PROCEDURE generate_seats(
    IN p_theater_id INT,
    IN p_rows VARCHAR(255),
    IN p_seats_per_row INT,
    IN p_vip_rows VARCHAR(255)
)
BEGIN
    DECLARE i INT DEFAULT 1;
    DECLARE j INT;
    DECLARE row_count INT DEFAULT CHAR_LENGTH(p_rows);
    DECLARE r CHAR(1);

    WHILE i <= row_count DO
        SET r = SUBSTRING(p_rows, i, 1);
        SET j = 1;
        WHILE j <= p_seats_per_row DO
            IF NOT EXISTS (
                SELECT 1 FROM Seats
                WHERE theater_id = p_theater_id AND row_char = r AND seat_number = j
            ) THEN
                INSERT INTO Seats (theater_id, row_char, seat_number, type)
                VALUES (p_theater_id, r, j,
                    IF(FIND_IN_SET(r, p_vip_rows) > 0, 'VIP', 'Standard')
                );
            END IF;
            SET j = j + 1;
        END WHILE;
        SET i = i + 1;
    END WHILE;
END$$

DELIMITER ;

-- Gọi thủ tục để tạo ghế cho rạp
CALL generate_seats(1, 'ABCDEFGH', 12, 'D,E,F');

-- =====================================================
-- ✅ 9️⃣ DỮ LIỆU MẪU ĐẶT VÉ
-- =====================================================

INSERT INTO Bookings (user_id, showtime_id, total_amount, status) VALUES
(1, 1, 200000, 'Thành công'),
(2, 2, 150000, 'Chờ xử lý'),
(3, 3, 250000, 'Hủy');

select * from Bookings;

-- =====================================================
-- 📊 1️⃣0️⃣ KIỂM TRA
-- =====================================================

SELECT DISTINCT status FROM Bookings;
SELECT DISTINCT status FROM Payments;
SELECT classification, COUNT(*) AS so_luong FROM Movies GROUP BY classification ORDER BY so_luong DESC;

