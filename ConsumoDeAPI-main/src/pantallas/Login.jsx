import React, { useState, useContext } from 'react'
import Button from '../componentes/Button'
import Input from '../componentes/Input'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../seguridad/AuthProvider';
import { loginService } from '../services/authService';

const Login = () => {
  const navigator = useNavigate();
  const { login } = useContext(AuthContext);

  const [usuario, setUsuario] = useState("")
  const [contrasena, setContrasena] = useState("") 

  const inciarSesion = async () => {
    try {
    const data = await loginService(usuario, contrasena)

      if (data.token) {

        login()
        navigator("/users")

      } else {

        alert("Credenciales incorrectas")

      }

    } catch (error) {

      console.error(error)
      alert("Error en el servidor")

    }

  }
  
  return (
    <>
      <div>Login</div>
      <Input type="text" placeholder="Usuario" value={usuario} event={(e) => setUsuario(e.target.value)}/>
      <Input type="password" placeholder="Contraseña" value={contrasena} event={(e) => setContrasena(e.target.value)}/>
      <Button text="Iniciar Sesión" action={inciarSesion}/>
    </>
  )
}

export default Login