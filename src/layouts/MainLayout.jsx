import { Layout, theme } from "antd";
import Header from "./../components/Header";
import { Outlet } from "react-router-dom";
import { Content } from "antd/es/layout/layout";
import Sidebar from "../components/Sidebar";
import { useState } from "react";

const layoutStyle = {
  backgroundColor: "#FFFFFF",
  minHeight: "100vh",
  overflow: "hidden",
};

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={layoutStyle}>
      <Sidebar
        collapsed={collapsed}
        setCollapsed={() => setCollapsed(!collapsed)}
      />
      <Layout>
        <Header
          collapsed={collapsed}
          setCollapsed={() => setCollapsed(!collapsed)}
        />
        <Content style={{ margin: "16px" }}>
          <div
            style={{
              padding: 24,
              height: "100%",
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
