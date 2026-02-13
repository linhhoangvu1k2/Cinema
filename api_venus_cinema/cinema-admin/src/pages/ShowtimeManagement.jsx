import React, { useState, useEffect, useMemo } from 'react';
import { Table, Button, Modal, Form, Select, DatePicker, message, Row, Col } from 'antd';
// Giả sử 'api' là một axios instance đã được cấu hình
import api from '../api'; 
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const { Option } = Select;

const ShowtimeManagement = () => {
    // === State cho Dữ liệu ===
    const [allShowtimes, setAllShowtimes] = useState([]); // Danh sách gốc
    const [movies, setMovies] = useState([]);
    const [theaters, setTheaters] = useState([]);
    const [cinemas, setCinemas] = useState([]); // State mới cho Rạp

    // === State cho UI ===
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingShowtime, setEditingShowtime] = useState(null);
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(true);

    // === State cho Logic Form & Lọc ===
    const [selectedCinemaIdInModal, setSelectedCinemaIdInModal] = useState(null);
    const [filters, setFilters] = useState({
        movieId: null,
        cinemaId: null,
    });

    // Tải tất cả dữ liệu
    const fetchData = async () => {
        setLoading(true);
        try {
            // Gọi API song song
            const [showtimesRes, moviesRes, theatersRes, cinemasRes] = await Promise.all([
                api.get('/showtimes'), // API đã sửa, trả về id, cinema_id, cinema_name...
                api.get('/movies'),     // API này PHẢI trả về duration_minutes
                api.get('/theaters'),   // API đã sửa, trả về cinema_id
                api.get('/cinemas'),
            ]);

            setAllShowtimes(showtimesRes.data);
            setMovies(moviesRes.data);
            setTheaters(theatersRes.data);
            setCinemas(cinemasRes.data);

        } catch (error) {
            message.error("Không thể tải dữ liệu! Vui lòng kiểm tra API.");
            console.error("Fetch data error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // ✅ YÊU CẦU 3: Lọc danh sách suất chiếu (Client-side)
    const filteredShowtimes = useMemo(() => {
        return allShowtimes.filter((showtime) => {
            const matchesMovie = !filters.movieId || showtime.movie_id === filters.movieId;
            const matchesCinema = !filters.cinemaId || showtime.cinema_id === filters.cinemaId;
            return matchesMovie && matchesCinema;
        });
    }, [allShowtimes, filters]);

    // Xử lý khi thay đổi bộ lọc
    const handleFilterChange = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    // === Xử lý Modal ===

    const showAddModal = () => {
        setEditingShowtime(null);
        setSelectedCinemaIdInModal(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const showEditModal = (record) => {
        setEditingShowtime(record);
        // Quan trọng: Set cinemaId để lọc danh sách phòng
        setSelectedCinemaIdInModal(record.cinema_id); 
        form.setFieldsValue({
            ...record,
            start_time: dayjs(record.start_time),
            end_time: dayjs(record.end_time),
        });
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
        setEditingShowtime(null);
        setSelectedCinemaIdInModal(null);
    };

    // === Xử lý Form (Yêu cầu 1 & 2) ===

    // Lọc danh sách phòng chiếu cho dropdown dựa trên rạp đã chọn
    const availableTheatersInModal = useMemo(() => {
        if (!selectedCinemaIdInModal) return [];
        // API /theaters phải trả về 'cinema_id'
        return theaters.filter((t) => t.cinema_id === selectedCinemaIdInModal);
    }, [selectedCinemaIdInModal, theaters]);

    // Tự động cập nhật form
    const handleFormValuesChange = (changedValues, allValues) => {
        // YÊU CẦU 1: Lọc phòng theo rạp
        if (changedValues.cinema_id) {
            setSelectedCinemaIdInModal(changedValues.cinema_id);
            form.setFieldsValue({ theater_id: undefined }); // Reset phòng khi đổi rạp
        }

        // YÊU CẦU 2: Tự động tính giờ kết thúc
        if (changedValues.movie_id || changedValues.start_time) {
            const { movie_id, start_time } = form.getFieldsValue(['movie_id', 'start_time']);

            if (movie_id && start_time) {
                // API /movies phải trả về 'duration_minutes'
                const movie = movies.find((m) => m.id === movie_id);
                if (movie && movie.duration_minutes) {
                    const endTime = dayjs(start_time).add(movie.duration_minutes, 'minute');
                    form.setFieldsValue({ end_time: endTime });
                }
            }
        }
    };

    // Gửi form lên server
    const handleFinish = async (values) => {
        const showtimeData = {
            ...values,
            start_time: values.start_time.format('YYYY-MM-DD HH:mm:ss'),
            end_time: values.end_time.format('YYYY-MM-DD HH:mm:ss'),
        };

        // Xóa cinema_id (không cần thiết) trước khi gửi
        delete showtimeData.cinema_id; 

        try {
            if (editingShowtime) {
                await api.put(`/showtimes/${editingShowtime.showtime_id}`, showtimeData);
                message.success("Cập nhật suất chiếu thành công!");
            } else {
                await api.post('/showtimes', showtimeData);
                message.success("Thêm suất chiếu thành công!");
            }
            handleCancel();
            fetchData(); // Tải lại dữ liệu
        } catch (error) {
            const errorMessage = error.response?.data?.error || "Thao tác thất bại!";
            message.error(errorMessage);
        }
    };

    // Xóa suất chiếu
    const handleDelete = (id) => {
        Modal.confirm({
            title: 'Bạn có chắc chắn muốn xóa suất chiếu này?',
            content: 'Các vé đã đặt liên quan (nếu có) sẽ không bị xóa nhưng không hợp lệ.',
            okText: 'Xóa',
            okType: 'danger',
            cancelText: 'Hủy',
            onOk: async () => {
                try {
                    await api.delete(`/showtimes/${id}`);
                    message.success("Xóa suất chiếu thành công!");
                    fetchData(); // Tải lại dữ liệu
                } catch (error) {
                    message.error(error.response?.data?.message || "Xóa thất bại!");
                }
            },
        });
    };

    // ✅ YÊU CẦU 4: Thêm cột "Rạp"
    const columns = [
        { title: 'ID', dataIndex: 'showtime_id', key: 'showtime_id', width: 80, sorter: (a, b) => a.showtime_id - b.showtime_id },
        { title: 'Tên phim', dataIndex: 'movie_title', key: 'movie_title', sorter: (a, b) => a.movie_title.localeCompare(b.movie_title) },
        { title: 'Rạp', dataIndex: 'cinema_name', key: 'cinema_name', sorter: (a, b) => a.cinema_name.localeCompare(b.cinema_name) }, // <-- CỘT MỚI
        { title: 'Phòng chiếu', dataIndex: 'theater_name', key: 'theater_name' },
        {
            title: 'Giờ bắt đầu',
            dataIndex: 'start_time',
            key: 'start_time',
            render: (text) => dayjs(text).format('HH:mm DD/MM/YYYY'),
            sorter: (a, b) => dayjs(a.start_time).unix() - dayjs(b.start_time).unix()
        },
        {
            title: 'Giờ kết thúc',
            dataIndex: 'end_time',
            key: 'end_time',
            render: (text) => dayjs(text).format('HH:mm DD/MM/YYYY')
        },
        {
            title: 'Hành động',
            key: 'action',
            width: 120,
            render: (_, record) => (
                <span>
                    <Button type="link" onClick={() => showEditModal(record)}>Sửa</Button>
                    <Button type="link" danger onClick={() => handleDelete(record.showtime_id)}>Xóa</Button>
                </span>
            ),
        },
    ];

    return (
        <div>
            {/* ✅ YÊU CẦU 3: Bộ lọc */}
            <Form layout="inline" style={{ marginBottom: 16 }}>
                <Row gutter={[16, 16]} style={{ width: '100%' }}>
                    <Col xs={24} sm={12} md={8}>
                        <Form.Item label="Lọc theo phim" style={{ width: '100%', margin: 0 }}>
                            <Select
                                placeholder="Chọn phim"
                                onChange={(value) => handleFilterChange('movieId', value)}
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                }
                            >
                                {movies.map((movie) => (
                                    <Option key={movie.id} value={movie.id}>{movie.title}</Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12} md={8}>
                        <Form.Item label="Lọc theo rạp" style={{ width: '100%', margin: 0 }}>
                            <Select
                                placeholder="Chọn rạp"
                                onChange={(value) => handleFilterChange('cinemaId', value)}
                                allowClear
                                showSearch
                                filterOption={(input, option) =>
                                    option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                }
                            >
                                {cinemas.map((cinema) => (
                                    <Option key={cinema.id} value={cinema.id}>{cinema.name}</Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
            </Form>

            <Button
                type="primary"
                onClick={showAddModal}
                style={{ marginBottom: 16, marginTop: 16 }}
            >
                Thêm suất chiếu mới
            </Button>

            <Table
                columns={columns}
                dataSource={filteredShowtimes} // Dùng danh sách đã lọc
                rowKey="showtime_id"
                loading={loading}
                scroll={{ x: true }} // Cho phép cuộn ngang trên di động
            />

            {/* ✅ YÊU CẦU 1 & 2: Modal đã cập nhật */}
            <Modal
                title={editingShowtime ? "Sửa suất chiếu" : "Thêm suất chiếu mới"}
                open={isModalOpen}
                onCancel={handleCancel}
                destroyOnClose
                footer={null} // Tắt footer mặc định
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleFinish}
                    onValuesChange={handleFormValuesChange} // Kích hoạt logic tự động
                >
                    <Form.Item name="movie_id" label="Phim" rules={[{ required: true, message: 'Vui lòng chọn phim!' }]}>
                        <Select
                            placeholder="Chọn phim"
                            showSearch
                            filterOption={(input, option) =>
                                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                            }
                        >
                            {movies.map(movie => (
                                <Option key={movie.id} value={movie.id}>{movie.title} ({movie.duration_minutes} phút)</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    {/* YÊU CẦU 1: Chọn Rạp */}
                    <Form.Item name="cinema_id" label="Rạp" rules={[{ required: true, message: 'Vui lòng chọn rạp!' }]}>
                        <Select
                            placeholder="Chọn rạp"
                            showSearch
                            filterOption={(input, option) =>
                                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                            }
                        >
                            {cinemas.map(cinema => (
                                <Option key={cinema.id} value={cinema.id}>{cinema.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    {/* YÊU CẦU 1: Chọn Phòng (phụ thuộc) */}
                    <Form.Item name="theater_id" label="Phòng chiếu" rules={[{ required: true, message: 'Vui lòng chọn phòng chiếu!' }]}>
                        <Select
                            placeholder={!selectedCinemaIdInModal ? "Vui lòng chọn rạp trước" : "Chọn phòng chiếu"}
                            disabled={!selectedCinemaIdInModal} // Vô hiệu hóa nếu chưa chọn rạp
                        >
                            {availableTheatersInModal.map(theater => (
                                <Option key={theater.id} value={theater.id}>{theater.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item name="start_time" label="Thời gian bắt đầu" rules={[{ required: true, message: 'Vui lòng chọn thời gian!' }]}>
                        <DatePicker showTime format="DD/MM/YYYY HH:mm" style={{ width: '100%' }} />
                    </Form.Item>

                    {/* YÊU CẦU 2: Thời gian kết thúc (tự động) */}
                    <Form.Item name="end_time" label="Thời gian kết thúc (tự động)" rules={[{ required: true, message: 'Vui lòng chọn phim và giờ bắt đầu!' }]}>
                        <DatePicker
                            showTime
                            format="DD/MM/YYYY HH:mm"
                            style={{ width: '100%' }}
                            disabled // <-- Vô hiệu hóa
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block loading={loading}>
                            {editingShowtime ? 'Cập nhật' : 'Thêm mới'}
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ShowtimeManagement;