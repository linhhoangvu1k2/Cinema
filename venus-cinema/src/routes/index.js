import Home from '~/pages/Home';
import Showtimes from '~/pages/Showtimes/Showtimes';
import Movie from '~/pages/Movie';
import Promotions from '~/pages/Promotions';
import CinemaSystem from '~/pages/CinemaSystem';
import Login from '~/pages/Login';
import MovieDetail from '~/pages/MovieDetail';
import AdminDashboard from '~/Admin/AdminDashboard';
import Register from '~/pages/Register';
import Contact from '~/pages/Contact/Contact';
import PriceList from '~/pages/PriceList/PriceList';
import UserProfile from '~/pages/Users/UserProfile';
import ChangePassword from '~/pages/Users/ChangePassword';
import UpdateProfile from '~/pages/Users/UpdateProfile';
import ShowtimesList from '~/pages/Showtimes/Showtimes';
import TicketPrices from '~/pages/TicketPrices';
import BookTicket from '~/pages/BookTicket/BookTicket';
import CinemaListPage from '~/pages/Showtimes';
import ConfirmationPage from '~/pages/ConfirmationPage/ConfirmationPage';
import PromotionDetail from '~/pages/PromotionDetail/PromotionDetail';
import PriceListDetail from '~/pages/PriceListDetail/PriceListDetail';
import CinemaDetail from '~/pages/CinemaDetail/CinemaDetail';

// Public routes
const publicRoutes = [
   { path: '/', component: Home },
   { path: '/home', component: Home },
   { path: '/cinemalistpage', component: CinemaListPage },
   { path: '/contact', component: Contact },
   { path: '/ticketprices', component: TicketPrices },
   { path: '/showtimes/:showtimeId', component: BookTicket },
   { path: '/movie', component: Movie },
   { path: '/promotions', component: Promotions },
   { path: '/cinemasystem', component: CinemaSystem },
   { path: '/cinemasystem/:id', component: CinemaDetail },
   { path: '/pricelist', component: PriceList },
   { path: '/pricelist/:id', component: PriceListDetail },
   { path: '/userprofile', component: UserProfile },
   { path: '/changepassword', component: ChangePassword },
   { path: '/updateprofile', component: UpdateProfile },
   { path: '/showtimelist/:cinemaId', component: ShowtimesList },
   { path: '/confirmationpage', component: ConfirmationPage },
   { path: '/promotions/:id', component: PromotionDetail },
   { path: '/login', component: Login },
   { path: '/register', component: Register },
   { path: '/admin', component: AdminDashboard },
   { path: '/movie/:id', component: MovieDetail },
];

const privateRoutes = [];

export { publicRoutes, privateRoutes };
