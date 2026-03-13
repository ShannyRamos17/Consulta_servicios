import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthProvider";

function ProtectedRoutes({children}) {
    const {isLoggedIn} = useContext(AuthContext);
  
    if(!isLoggedIn){
    return <Navigate to="/"/>
  }

  return children;
}

export default ProtectedRoutes