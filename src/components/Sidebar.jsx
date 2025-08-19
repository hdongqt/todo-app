import { Menu, Layout, Typography, Flex, theme } from "antd";

import {
  BarChartOutlined,
  CalendarFilled,
  CalendarOutlined,
  CarryOutOutlined,
  DesktopOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
  RightOutlined,
  ScheduleOutlined,
} from "@ant-design/icons";

const sidebarList = [
  {
    key: "1",
    label: "Dashboard",
    icon: <BarChartOutlined />,
  },
  {
    key: "2",
    label: "Tasks",
    icon: <ScheduleOutlined />,
    children: [
      {
        key: "2.1",
        label: "All Tasks",
        icon: <PieChartOutlined />,
      },
      {
        key: "3",
        label: "Complete",
        icon: <CarryOutOutlined />,
      },
      {
        key: "4",
        label: "In Progress",
        icon: <CalendarOutlined />,
      },
      {
        key: "5",
        label: "Pending",
        icon: <DesktopOutlined />,
      },
    ],
  },
];

const Sidebar = ({ collapsed, setCollapsed }) => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <Layout.Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
      width={280}
      style={{ background: colorBgContainer }}
      trigger={null}
    >
      <Flex
        align="center"
        justify="center"
        gap={8}
        style={{ marginTop: 16, marginBottom: collapsed ? 36 : 29 }}
      >
        <CalendarFilled style={{ fontSize: 24, color: "#ee4a4a" }} />
        {!collapsed && (
          <Typography.Title
            level={3}
            style={{ margin: 0, whiteSpace: "nowrap" }}
          >
            <span className="todo-text">Todo</span>
            <span className="app-text">App</span>
          </Typography.Title>
        )}
      </Flex>
      <Menu
        theme="light"
        defaultSelectedKeys={["1"]}
        mode="inline"
        items={sidebarList}
        style={{ backgroundColor: colorBgContainer }}
      />
    </Layout.Sider>
  );
};
export default Sidebar;
