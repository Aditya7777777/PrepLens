import axios from "axios";

const api = axios.create({
<<<<<<< HEAD
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
=======
    baseURL:"https://preplens-5qni.onrender.com",
>>>>>>> abc8fc9d67222412b186bd3693f8b21ae83bc830
    withCredentials:true
})

export async function register({username,email,password}){
    const response = await api.post('/api/auth/register',{
        username,email,password
    })
    return response.data
}

export async function login({email,password}){
    const response = await api.post("/api/auth/login",{
        email,password
    })
    return response.data;
}

export async function logout(){
    const response = await api.get("/api/auth/logout")

    return response.data
}

export async function getMe(){
    const response = await api.get("/api/auth/get-me")

<<<<<<< HEAD
    return response.data
}
=======
       return response.data
    }catch(err){
      console.log(err)
    }
}
>>>>>>> abc8fc9d67222412b186bd3693f8b21ae83bc830
