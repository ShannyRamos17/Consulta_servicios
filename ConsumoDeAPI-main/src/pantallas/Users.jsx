import { useNavigate } from 'react-router-dom'
import Table from '../componentes/Table'
import Button from '../componentes/Button';

const Users = () => {
  const navigator = useNavigate();

  return (
    <div>
      <h1>Usuarios del sistema</h1>
      <Button text="Crear Usuario" action={() => navigator("/users/create")} />
      <Table/>
    </div>
  )
}

export default Users