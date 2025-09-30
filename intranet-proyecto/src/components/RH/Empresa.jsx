import React from 'react'

const styles = {
  wrapper: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f5f6fa',
    fontFamily: 'Arial, sans-serif'
  },
  sidebar: {
    background: '#fff',
    minWidth: 220,
    padding: 24,
    boxShadow: '2px 0 10px #ececec',
    display: 'flex',
    flexDirection: 'column',
    gap: 20
  },
  company: {
    marginBottom: 16,
    fontWeight: 'bold',
    fontSize: '2rem',
    color: '#333'
  },
  button: {
    fontSize: '1rem',
    marginBottom: 16,
    padding: '8px 18px',
    background: '#ececec',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer'
  },
  menu: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  selected: {
    background: '#418be0',
    color: 'white',
    padding: '6px 10px',
    borderRadius: 6
  },
  main: {
    flex: 1,
    padding: 32
  },
  cardRow: {
    display: 'flex',
    gap: 24,
    marginBottom: 24
  },
  card: {
    background: '#fff',
    borderRadius: 10,
    padding: 24,
    minWidth: 280,
    boxShadow: '0 0 6px #eee',
    flex: 1
  },
  orgChart: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  orgBoss: {
    background: '#418be0',
    color: '#fff',
    padding: '4px 18px',
    borderRadius: 5,
    marginBottom: 8,
    fontWeight: '500',
  },
  orgLine: {
    display: 'flex',
    gap: 14,
    marginTop: 8
  },
  orgEmployee: {
    background: '#ececec',
    padding: '2px 14px',
    borderRadius: 4
  }
}

export default function Empresa() {
  return (
    <div style={styles.wrapper}>
      <aside style={styles.sidebar}>
        <h2 style={styles.company}>Empresa</h2>
        <button style={styles.button}>Autorizar</button>
        <div style={styles.menu}>
          <div>Vacaciones</div>
          <div>Incapacidades</div>
          <div>Permisos</div>
          <div style={styles.selected}>Oferta de Cursos</div>
          <div>Carga de Certificado</div>
        </div>
      </aside>
      <main style={styles.main}>
        <div style={styles.cardRow}>
          <section style={styles.card}>
            <strong>Información del empleado</strong>
            <div>Hoja de vida</div>
            <div>Certificaciones</div>
            <div>Métricas</div>
          </section>
          <section style={styles.card}>
            <strong>Integrantes de cursos</strong>
            <div>Juan Pérez</div>
            <div>Ana García</div>
            <div>Carlos Ruiz</div>
            <div>Laura Martínez</div>
          </section>
        </div>
        <div style={styles.cardRow}>
          <section style={styles.card}>
            <strong>Notificación de vencimiento de certificaciones</strong>
            <div>Curso de alturas</div>
            <div>2024-09-20</div>
          </section>
          <section style={styles.card}>
            <strong>Organigrama Empresarial</strong>
            <div style={styles.orgChart}>
              <div style={styles.orgBoss}>Jefe</div>
              <div style={styles.orgLine}>
                <div style={styles.orgEmployee}>Empleado</div>
                <div style={styles.orgEmployee}>Empleado</div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

