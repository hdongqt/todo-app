import axios from "axios";

export class AxiosClient {
  #instance;
  constructor(baseURL) {
    this.#instance = axios.create({
      baseURL,
    });

    this._initializeResponseInterceptor();
  }

  _initializeResponseInterceptor = () => {
    this.#instance.interceptors.request.use(
      this._handleRequestSuccess,
      this._handleRequestError
    );
    this.#instance.interceptors.response.use(
      this._handleResponseSuccess,
      this._handleResponseError
    );
  };

  // Request Interceptors
  _handleRequestSuccess = (config) => config;
  _handleRequestError = (error) => {
    if (error.response) {
      return error.response.data;
    }
    return Promise.reject(error);
  };

  // Response Interceptors
  _handleResponseSuccess = ({ data }) => data;
  _handleResponseError = (error) => {
    return Promise.reject({
      status: error?.response?.status || 500,
      message: error?.message || "Oops! Something went wrong",
    });
  };

  get(url, config) {
    return this.#instance.get(url, config);
  }

  delete(url, config) {
    return this.#instance.delete(url, config);
  }

  post(url, data, config) {
    return this.#instance.post(url, data, config);
  }

  put(url, data, config) {
    return this.#instance.put(url, data, config);
  }
}

export default AxiosClient;
