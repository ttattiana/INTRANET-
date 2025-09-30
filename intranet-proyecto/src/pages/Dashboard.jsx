import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard Intranet</h1>
      <nav>
        <Link to="colaborador">Colaborador</Link> |{' '}
        <Link to="empresa">Empresa</Link>
      </nav>
      <Outlet />
    </div>
  )
}


