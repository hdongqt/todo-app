import { ConfigProvider } from "antd";
import RootRouter from "./routes/index";

const theme = {
  token: {
    colorText: "#000",
    colorBgContainer: "#fff",
  },
};

function App() {
  return (
    <ConfigProvider theme={theme}>
      <RootRouter />
    </ConfigProvider>
  );
}

export default App;
