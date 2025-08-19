import { AxiosClient } from "./AxiosClient";

const Axios = new AxiosClient(import.meta.env.VITE_API_URL);

export default Axios;
