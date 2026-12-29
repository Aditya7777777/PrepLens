import {useContext,useEffect} from 'react';
import {AuthContext} from '../auth.context'
import {login,register,logout,getMe} from "../services/auth.api"

export  const useAuth= () =>{
    const context = useContext(AuthContext)
    const {user,setUser,loading,setLoading} = context

    const handleLogin = async({email,password}) =>{
        const data = await login({email,password})
        setUser(data.user)
    }

    const handleRegister = async({username,email,password}) =>{
        const data = await register({username,email,password})
        setUser(data.user)
    }

    const handleLogout = async () =>{
        setLoading(true)
        try{
        await logout()
        setUser(null)
        }finally{
        setLoading(false)
        }
    }

<<<<<<< HEAD
    useEffect(() =>{
        const getAndSetUser = async()=>{
            try{
                const data = await getMe()
                setUser(data.user)
            }catch(err){
                if (err.response?.status === 401) {
                    setUser(null)
                } else {
                    console.error(err)
                }
            }finally{
                setLoading(false) 
            }
        }

        getAndSetUser()
    }, [setLoading, setUser])

=======
>>>>>>> abc8fc9d67222412b186bd3693f8b21ae83bc830
    return {user,loading,handleRegister,handleLogin,handleLogout}
}
