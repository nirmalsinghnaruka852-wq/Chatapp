import axios from 'axios'
export const axiosInstance =axios.create({
    baseURL:`${import.meta.env.VITE_AXIOS_URL}`,
    withCredentials:true,
});
