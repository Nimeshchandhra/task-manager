import axios from "axios";

const axiosClient=axios.create({
 baseURL:import.meta.env.VITE_API_URL
});

axiosClient.interceptors.request.use(req=>{
 const token=localStorage.getItem("token");

 if(token){
  req.headers.authorization="Bearer "+token;
 }

 return req;
});

export default axiosClient;