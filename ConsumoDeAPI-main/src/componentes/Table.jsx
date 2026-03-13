import React, { useEffect, useState } from 'react'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
import { getAllUsers, deleteUser } from "../services/userService"
import Swal from "sweetalert2"

const containerStyle = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  padding: "20px",
  margin: "20px auto",
  maxWidth: "95%",
  overflowX: "auto" 
}

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: "0",
  fontSize: "14px",
  color: "#374151"
}

const headerStyle = {
  backgroundColor: "#F9FAFB", 
  color: "#6B7280", 
  textAlign: "left",
  padding: "16px",
  fontWeight: "600",
  textTransform: "uppercase",
  fontSize: "12px",
  letterSpacing: "0.05em",
  borderBottom: "2px solid #F3F4F6"
}

const cellStyle = {
  padding: "16px",
  borderBottom: "1px solid #F3F4F6", 
  transition: "background-color 0.2s ease"
}

function Table() {
  const navigator = useNavigate();
  const [usuarios, setUsuarios] = useState([])
  const [hoverRow, setHoverRow] = useState(null); 

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getAllUsers();
      setUsuarios(data)
    }
    fetchUsers();
  }, [])

  const verUsuario = (id) => navigator(`/users/${id}`);

  const borrarUsuario = async (id) => {
    const result = await Swal.fire({
      title: "¿Eliminar usuario?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#4F46E5",
      cancelButtonColor: "#EF4444",
      confirmButtonText: "Sí, borrar",
      cancelButtonText: "Cancelar",
      background: "#fff",
      borderRadius: "15px"
    })

    if (result.isConfirmed) {
      await deleteUser(id)
      setUsuarios(usuarios.filter(user => user.id !== id))
      Swal.fire("Eliminado", "El usuario ha sido eliminado", "success")
    }
  }

  return (
    <div style={containerStyle}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headerStyle}>ID</th>
            <th style={headerStyle}>Username</th>
            <th style={headerStyle}>Email</th>
            <th style={headerStyle}>Password</th>
            <th style={{...headerStyle, textAlign: 'center'}}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {usuarios.map((usuario, index) => (
            <tr 
              key={usuario.id}
              onMouseEnter={() => setHoverRow(index)}
              onMouseLeave={() => setHoverRow(null)}
              style={{
                backgroundColor: hoverRow === index ? "#FDFDFF" : "transparent",
                transition: "all 0.2s"
              }}
            >
              <td style={{...cellStyle, fontWeight: "600", color: "#4F46E5"}}>#{usuario.id}</td>
              <td style={cellStyle}>{usuario.username}</td>
              <td style={cellStyle}>{usuario.email}</td>
              <td style={cellStyle}>
                <span style={{filter: "blur(4px)", cursor: "help"}} title="Cifrado">
                  {usuario.password.substring(0, 8)}
                </span>
              </td>
              <td style={{...cellStyle, textAlign: 'center', display: 'flex', gap: '5px', justifyContent: 'center'}}>
                <Button type="secondary" text="Ver" action={() => verUsuario(usuario.id)}/>
                <Button type="primary" text="Borrar" action={() => borrarUsuario(usuario.id)}/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table