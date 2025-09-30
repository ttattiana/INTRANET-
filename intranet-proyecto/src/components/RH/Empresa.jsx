import React, { useState } from 'react';

const styles = {
  wrapper: {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    background: '#f5f6fa',
    fontFamily: 'Arial, sans-serif',
    margin: 0,
    padding: 0,
  },
  sidebar: {
    background: '#fff',
    minWidth: 240,
    padding: 32,
    boxShadow: '2px 0 10px #ececec',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    justifyContent: 'flex-start',
  },
  company: {
    marginBottom: 24,
    fontWeight: 'bold',
    fontSize: '2rem',
    color: '#333',
  },
  button: {
    fontSize: '1rem',
    marginBottom: 24,
    padding: '14px 12px',
    background: '#ececec',
    border: 'none',
    borderRadius: 8,
    cursor: 'pointer',
  },
  menu: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  menuButton: {
    padding: '10px 18px',
    fontSize: 16,
    borderRadius: 6,
    border: 'none',
    background: '#ececec',
    cursor: 'pointer',
    color: '#333',
    fontWeight: '500',
    transition: 'background-color 0.3s ease',
  },
  selected: {
    background: '#418be0',
    color: 'white',
    padding: '10px 14px',
    borderRadius: 7,
    fontWeight: 600,
    border: 'none',
  },
  main: {
    flex: 1,
    padding: '48px 40px 40px 40px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    height: '100vh',
    boxSizing: 'border-box',
    overflowY: 'auto',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gridTemplateRows: '1fr 1fr',
    gap: 48,
    height: '100%',
  },
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: 28,
    minHeight: 180,
    boxShadow: '0 0 12px #e2e2e2',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: 12,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: '1.25rem',
    marginBottom: 10,
    color: '#222',
  },
  infoList: {
    paddingLeft: 20,
    color: '#555',
    fontSize: 15,
    lineHeight: 1.5,
  },
  orgChart: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  orgBoss: {
    background: '#418be0',
    color: '#fff',
    padding: '6px 20px',
    borderRadius: 6,
    marginBottom: 12,
    fontWeight: '500',
    fontSize: 16,
  },
  orgLine: {
    display: 'flex',
    gap: 18,
    marginTop: 12,
  },
  orgEmployee: {
    background: '#ececec',
    color: '#555',
    padding: '5px 18px',
    borderRadius: 5,
    fontWeight: 560,
  },
  inputSearch: {
    padding: '8px 12px',
    borderRadius: 6,
    border: '1px solid #ccc',
    fontSize: '1rem',
    marginBottom: 12,
    maxWidth: 400,
    boxSizing: 'border-box',
  },
  searchButton: {
    padding: '10px 18px',
    borderRadius: 6,
    border: 'none',
    background: '#418be0',
    color: 'white',
    fontWeight: 600,
    cursor: 'pointer',
    maxWidth: 400,
  },
};

const empleados = {
  'juan pérez': {
    hojaVida: {
      nombre: 'Juan Pérez',
      correo: 'juan.perez@email.com',
      telefono: '+123 456 7890',
      experiencia: '5 años en desarrollo de software',
    },
    certificaciones: [
      { nombre: 'Certificación React', codigo: '12345', vigencia: '2025-12-31' },
      { nombre: 'Certificación AWS', codigo: '56789', vigencia: '2024-11-30' },
    ],
  },
  'ana garcía': {
    hojaVida: {
      nombre: 'Ana García',
      correo: 'ana.garcia@email.com',
      telefono: '+321 654 0987',
      experiencia: '3 años en administración de sistemas',
    },
    certificaciones: [
      { nombre: 'Certificación DevOps', codigo: '54321', vigencia: '2025-03-31' },
    ],
  },
};

export default function Empresa() {
  const [busqueda, setBusqueda] = useState('');
  const [empleadoData, setEmpleadoData] = useState(null);

  const handleBuscar = () => {
    const nombreBuscado = busqueda.toLowerCase().trim();
    const data = empleados[nombreBuscado] || null;
    if (!data) {
      alert('Empleado no encontrado');
      setEmpleadoData(null);
    } else {
      setEmpleadoData(data);
    }
  };

  return (
    <div style={styles.wrapper}>
      <aside style={styles.sidebar}>
        <h2 style={styles.company}>Empresa</h2>
        <button style={styles.button} disabled>Autorizar</button>

        <div style={styles.menu}>
          <button style={styles.menuButton}>Vacaciones</button>
          <button style={styles.menuButton}>Incapacidades</button>
          <button style={styles.menuButton}>Permisos</button>
          <button style={styles.selected}>Oferta de Cursos</button>
          <label style={{ marginTop: 20, fontWeight: 'bold' }}>Carga de Certificado</label>
          <input type="file" style={{ marginTop: 8, marginBottom: 6 }} />
          <button style={{ ...styles.menuButton, background: '#418be0', color: 'white' }}>Subir archivo</button>
        </div>
      </aside>

      <main style={styles.main}>
        <section style={styles.card}>
          <div style={styles.cardTitle}>Información del empleado</div>
          <input
            type="text"
            placeholder="Ingrese nombre del empleado"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={styles.inputSearch}
          />
          <button onClick={handleBuscar} style={styles.searchButton}>Buscar</button>

          {empleadoData ? (
            <>
              <div>
                <strong>Hoja de Vida:</strong>
                <ul style={styles.infoList}>
                  <li>Nombre: {empleadoData.hojaVida.nombre}</li>
                  <li>Correo: {empleadoData.hojaVida.correo}</li>
                  <li>Teléfono: {empleadoData.hojaVida.telefono}</li>
                  <li>Experiencia: {empleadoData.hojaVida.experiencia}</li>
                </ul>
              </div>
              <div>
                <strong>Certificaciones:</strong>
                <ul style={styles.infoList}>
                  {empleadoData.certificaciones.map((c, idx) => (
                    <li key={idx}>
                      {c.nombre} - Código: {c.codigo} - Vigencia: {c.vigencia}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div>Por favor, ingresa un nombre y busca un empleado.</div>
          )}
        </section>

        <section style={styles.card}>
          <div style={styles.cardTitle}>Integrantes de cursos</div>
          <div>Juan Pérez</div>
          <div>Ana García</div>
          <div>Carlos Ruiz</div>
          <div>Laura Martínez</div>
        </section>

        <section style={styles.card}>
          <div style={styles.cardTitle}>Notificación de vencimiento de certificaciones</div>
          <div>Curso de alturas</div>
          <div>2024-09-20</div>
        </section>

        <section style={styles.card}>
          <div style={styles.cardTitle}>Organigrama Empresarial</div>
          <div style={styles.orgChart}>
            <div style={styles.orgBoss}>Jefe</div>
            <div style={styles.orgLine}>
              <div style={styles.orgEmployee}>Empleado</div>
              <div style={styles.orgEmployee}>Empleado</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}




