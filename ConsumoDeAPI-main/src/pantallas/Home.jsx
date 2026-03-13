import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from '../componentes/Button'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigator = useNavigate();

  const irALogin = () => {
    navigator("/login")
  }

  return (
    <>
      <Container>
        <Row>
          <Col><h1>Bienvenido</h1></Col>
        </Row>
        <Row>
          <Col>Por favor, inicie sesión</Col>
        </Row>
        <Row><Button text='Login' action={irALogin}/></Row>
      </Container>
    </>
  )
}

export default Home