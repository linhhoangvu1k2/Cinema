// src/components/AdminLayout.jsx
import React from "react";
import { Layout, Menu, Button } from "antd";
import { Link, useLocation } from "react-router-dom";
import {
  BarChartOutlined,
  VideoCameraOutlined,
  ClockCircleOutlined,
  GiftOutlined,
  UserOutlined,
  DollarOutlined,
  ShopOutlined,
  TeamOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useAuth } from "../context/AuthContext";

const { Sider, Header, Content } = Layout;

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    {
      key: "/",
      icon: <BarChartOutlined />,
      label: <Link to="/">Dashboard</Link>,
    },
    {
      key: "/movies",
      icon: <VideoCameraOutlined />,
      label: <Link to="/movies">Quản lý Phim</Link>,
    },
    {
      key: "/showtimes",
      icon: <ClockCircleOutlined />,
      label: <Link to="/showtimes">Quản lý Suất chiếu</Link>,
    },
    {
      key: "/promotions",
      icon: <GiftOutlined />,
      label: <Link to="/promotions">Quản lý Khuyến mãi</Link>,
    },
    {
      key: "/pricelists",
      icon: <DollarOutlined />,
      label: <Link to="/pricelists">Quản lý Bảng giá</Link>,
    },
    {
      key: "/cinema-system",
      icon: <ShopOutlined />,
      label: <Link to="/cinema-system">Quản lý Hệ thống rạp</Link>,
    },
    {
      key: "/users",
      icon: <TeamOutlined />,
      label: <Link to="/users">Quản lý Người dùng</Link>,
    },
    // Thêm các mục menu khác ở đây
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider>
        <div
          style={{
            height: "32px",
            margin: "16px",
            background: "rgba(255, 255, 255, 0.2)",
            color: "white",
            textAlign: "center",
            lineHeight: "32px",
          }}
        >
          CINEMA ADMIN
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: "0 16px",
            background: "#fff",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <Button icon={<LogoutOutlined />} onClick={logout}>
            Đăng xuất
          </Button>
        </Header>
        <Content
          style={{ margin: "24px 16px", padding: 24, background: "#fff" }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};
export default AdminLayout;
