import React, { useState, useEffect } from 'react';
import styles from './MovieSchedule.module.scss';
import { getMovies, getShowtimesByDate } from '~/pages/services/api';
import { format, addDays } from 'date-fns';
import { vi } from 'date-fns/locale';

// --- Helper Component: DateSelector ---
const DateSelector = ({ selectedDate, onDateChange }) => {
    const dates = Array.from({ length: 7 }).map((_, i) => addDays(new Date(), i));

    const getDayName = (date, index) => {
        if (index === 0) return 'Hôm nay';
        return vi.localize.day(date.getDay(), { width: 'wide' });
    };

    return (
        <div className={styles.dateSelector}>
            {dates.map((date, index) => {
                const dateString = format(date, 'yyyy-MM-dd');
                const isSelected = dateString === selectedDate;
                return (
                    <button
                        key={dateString}
                        className={`${styles.dateItem} ${isSelected ? styles.selected : ''}`}
                        onClick={() => onDateChange(dateString)}
                    >
                        <span>{getDayName(date, index)}</span>
                        <span>{format(date, 'dd/MM')}</span>
                    </button>
                );
            })}
        </div>
    );
};


// --- Helper Component: MovieShowtimeItem ---
const MovieShowtimeItem = ({ movie, showtimes }) => {
    if (!movie || showtimes.length === 0) return null;
    
    // Gom nhóm lịch chiếu theo định dạng (2D Phụ đề, 3D Lồng tiếng, ...)
    const groupedShowtimes = showtimes.reduce((acc, showtime) => {
        const key = showtime.movie_format || '2D Phụ đề'; // Mặc định nếu không có
        if (!acc[key]) {
            acc[key] = [];
        }
        acc[key].push(showtime);
        return acc;
    }, {});

    return (
        <div className={styles.movieItem}>
            <div className={styles.moviePoster}>
                <img src={movie.poster_url} alt={movie.title} />
            </div>
            <div className={styles.movieDetails}>
                <h3 className={styles.movieTitle}>
                    <span className={styles.ageRating}>{movie.rating || 'T18'}</span>
                    {movie.title}
                </h3>
                <p className={styles.movieMeta}>
                    {movie.duration_minutes} phút - {movie.language}
                </p>

                {Object.entries(groupedShowtimes).map(([formatKey, times]) => (
                    <div key={formatKey} className={styles.showtimeGroup}>
                        <h4>{formatKey}</h4>
                        <div className={styles.showtimeList}>
                            {times.map(time => (
                                <a key={time.id} href={`/booking/${time.id}`} className={styles.showtime}>
                                    {format(new Date(time.start_time), 'HH:mm')}
                                </a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Main Component: MovieSchedule ---
const MovieSchedule = () => {
    const [movies, setMovies] = useState({});
    const [showtimes, setShowtimes] = useState([]);
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Lấy danh sách tất cả các phim một lần khi component được tạo
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const moviesData = await getMovies();
                // Chuyển mảng phim thành object để dễ truy xuất bằng ID
                const moviesMap = moviesData.reduce((acc, movie) => {
                    acc[movie.id] = movie;
                    return acc;
                }, {});
                setMovies(moviesMap);
            } catch (err) {
                setError('Không thể tải danh sách phim.');
            }
        };
        fetchMovies();
    }, []);

    // Lấy lịch chiếu mỗi khi ngày được chọn thay đổi
    useEffect(() => {
        const fetchShowtimes = async () => {
            setLoading(true);
            setError('');
            try {
                const showtimesData = await getShowtimesByDate(selectedDate);
                setShowtimes(showtimesData);
            } catch (err) {
                setError(err.message);
                setShowtimes([]); // Xóa lịch chiếu cũ nếu có lỗi
            } finally {
                setLoading(false);
            }
        };
        fetchShowtimes();
    }, [selectedDate]);

    // Gom nhóm lịch chiếu theo movie_id
    const showtimesByMovie = showtimes.reduce((acc, showtime) => {
        const { movie_id } = showtime;
        if (!acc[movie_id]) {
            acc[movie_id] = [];
        }
        acc[movie_id].push(showtime);
        return acc;
    }, {});

    return (
        <div className={styles.scheduleContainer}>
            <h2>LỊCH CHIẾU PHIM</h2>
            <DateSelector selectedDate={selectedDate} onDateChange={setSelectedDate} />

            <div className={styles.movieList}>
                {loading && <p>Đang tải lịch chiếu...</p>}
                {error && <p className={styles.error}>{error}</p>}
                {!loading && !error && Object.keys(showtimesByMovie).length === 0 && (
                    <p>Không có suất chiếu cho ngày này.</p>
                )}
                
                {Object.keys(showtimesByMovie).map(movieId => (
                    <MovieShowtimeItem 
                        key={movieId}
                        movie={movies[movieId]}
                        showtimes={showtimesByMovie[movieId]}
                    />
                ))}
            </div>
        </div>
    );
};

export default MovieSchedule;