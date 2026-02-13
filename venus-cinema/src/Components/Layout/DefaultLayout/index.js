// src/Components/Layout/DefaultLayout/index.js

import Header from './Header';
import Footer from './Footer';

function DefaultLayout({ children }) {
    return (
        <div>
            <Header />
            <div className="container">
                {children} {/* Đây chính là nơi Bức Tranh (Page) được hiển thị */}
            </div>
            <Footer />
        </div>
    );
}

export default DefaultLayout;