// src/App.js

import React, { Fragment } from 'react'; // Nhớ import Fragment
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { publicRoutes } from '~/routes';
import { DefaultLayout } from '~/Components/Layout'; // Giả sử Layout của bạn ở đây
import { AuthProvider } from '~/pages/context/AuthContext'; // Import AuthProvider

function App() {
   return (
      <Router>
         <AuthProvider>
            <div className="App">
               <Routes>
                  {publicRoutes.map((route, index) => {
                     // Bắt đầu từ đây là logic render layout đúng
                     const Page = route.component;
                     let Layout = DefaultLayout; // Mặc định tất cả các trang đều có Header/Footer

                     // Nếu có route nào đó không cần Header/Footer (như trang login toàn màn hình)
                     // thì trong file routes.js, bạn thêm thuộc tính layout: null
                     if (route.layout === null) {
                        Layout = Fragment; // Dùng Fragment để không có layout
                     }

                     return (
                        <Route
                           key={index}
                           path={route.path}
                           element={
                              // Bọc Page trong Layout
                              // Giờ đây App.js sẽ lo việc hiển thị Header/Footer
                              <Layout>
                                 <Page />
                              </Layout>
                           }
                        />
                     );
                  })}
               </Routes>
            </div>
         </AuthProvider>
      </Router>
   );
}

export default App;
