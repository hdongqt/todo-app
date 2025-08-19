import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Avatar, Button, Flex, Layout, Typography } from "antd";

const headerStyle = {
  height: 64,
  backgroundColor: "#ffffff",
  display: "flex",
  alignItems: "center",
  padding: "0 16px 0 0",
};

export default function Header({ collapsed, setCollapsed }) {
  return (
    <Layout.Header style={headerStyle}>
      <Flex
        align="center"
        gap="middle"
        justify="space-between"
        style={{ width: "100%" }}
      >
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
          style={{
            fontSize: "16px",
            width: 64,
            height: 64,
          }}
        />
        <Flex align="center" gap={8} justify="start">
          <Flex justify="center" align="center" gap={8}>
            <Flex vertical>
              <Typography.Text>
                {new Date().toLocaleString("en-US", { weekday: "long" })}
              </Typography.Text>
              <Typography.Text strong style={{ color: "#3e3232" }}>
                {new Date().toLocaleDateString()}
              </Typography.Text>
            </Flex>
            <Avatar
              style={{ backgroundColor: "#ff6867", verticalAlign: "middle" }}
              size="large"
              gap={10}
            >
              {"Đ"}
            </Avatar>
          </Flex>
        </Flex>
      </Flex>
    </Layout.Header>
  );
}
