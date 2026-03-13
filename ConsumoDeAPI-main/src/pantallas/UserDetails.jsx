import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { getUserById } from "../services/userService"

const UserDetails = () => {

  const { id } = useParams()

  const [user, setUser] = useState(null)

  useEffect(() => {

    const fetchUser = async () => {
      const data = await getUserById(id)
      setUser(data)
    }

    fetchUser()

  }, [id])

  if(!user){
    return <p>Cargando usuario...</p>
  }

  return (
    <div>

      <h1>Detalles del usuario</h1>

      <p><b>ID:</b> {user.id}</p>
      <p><b>Username:</b> {user.username}</p>
      <p><b>Email:</b> {user.email}</p>
    </div>
  )
}

export default UserDetails