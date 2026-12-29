import { Navigate } from "react-router";
import {useAuth} from '../hooks/useAuth'

const Protected = ({children})=>{
    const {loading,user} = useAuth()     

        if(loading){
            return (
                <main className="loading-screen" role="status">
                    <h1>Loading your workspace...</h1>
                </main>
            )
        }

        if(!user){
           return <Navigate to={'/login'}/>
        }  

        return children
}

export default Protected