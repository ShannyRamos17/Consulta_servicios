import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import { createUser } from "../services/userService"

const CreateUser = () => {

  const navigator = useNavigate()

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    firstname: "",
    lastname: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if(
      !form.username ||
      !form.email ||
      !form.password ||
      !form.firstname ||
      !form.lastname
    ){
      Swal.fire("Error", "Todos los campos son obligatorios", "error")
      return
    }

    const userData = {
      email: form.email,
      username: form.username,
      password: form.password,
      name: {
        firstname: form.firstname,
        lastname: form.lastname
      }
    }

    await createUser(userData)

    Swal.fire(
      "Usuario creado",
      "El usuario fue registrado correctamente",
      "success"
    )

    navigator("/users")
  }

  return (

    <div style={{maxWidth:"400px", margin:"auto"}}>

      <h2>Crear Usuario</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="text"
          name="firstname"
          placeholder="Nombre"
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="text"
          name="lastname"
          placeholder="Apellido"
          onChange={handleChange}
        />

        <br/><br/>

        <button type="submit">
          Crear Usuario
        </button>

      </form>

    </div>
  )
}

export default CreateUser