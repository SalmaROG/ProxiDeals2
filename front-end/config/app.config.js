const DEV_URL = "http://192.168.1.34:3000";
const PROD_URL = "https://api.yourproductionurl.com";

export const API_CONFIG = {
  baseURL: __DEV__ ? DEV_URL : PROD_URL,
};
