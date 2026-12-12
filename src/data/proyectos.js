const proyectos = [
  {
    id: 1,
    titulo: 'Servidor GitLab local',
    categoria: 'Sistemas',
    descripcion: 'Instalación de GitLab en una máquina virtual Ubuntu, con usuarios, proyectos y acceso desde la red local.',
    tecnologias: ['Ubuntu', 'GitLab', 'VirtualBox'],
  },
  {
    id: 2,
    titulo: 'Directorio LDAP NetBalear',
    categoria: 'Redes',
    descripcion: 'Árbol OpenLDAP con grupos de profesores y alumnos, autenticación de Apache contra LDAP y phpLDAPadmin por HTTPS.',
    tecnologias: ['OpenLDAP', 'Apache', 'HTTPS'],
  },
  {
    id: 3,
    titulo: 'RAID 1 y RAID 6 con mdadm',
    categoria: 'Seguridad',
    descripcion: 'Creación de arrays RAID por software, simulación de fallo de disco y reconstrucción sin perder datos.',
    tecnologias: ['Linux', 'mdadm', 'fdisk'],
  },
  {
    id: 4,
    titulo: 'Copias de seguridad con Restic y Backrest',
    categoria: 'Seguridad',
    descripcion: 'Servidor de copias centralizado en Docker con planes programados, retención y restauración de ficheros borrados.',
    tecnologias: ['Restic', 'Docker', 'cron'],
  },
  {
    id: 5,
    titulo: 'Red macvlan en Docker',
    categoria: 'Redes',
    descripcion: 'Contenedores nginx, Apache y Ubuntu con IP propia dentro de la LAN usando una red macvlan.',
    tecnologias: ['Docker', 'nginx', 'Apache'],
  },
  {
    id: 6,
    titulo: 'Administración remota Windows',
    categoria: 'Sistemas',
    descripcion: 'Dominio ASO.COM con Windows Server y cliente unido, gestionado en remoto con RDP y PowerShell.',
    tecnologias: ['Windows Server', 'Active Directory', 'PowerShell'],
  },
  {
    id: 7,
    titulo: 'DecidApp',
    categoria: 'Web',
    descripcion: 'Aplicación web para tomar decisiones en grupo en tiempo real: salas, cinco métodos de votación y resultados en directo.',
    tecnologias: ['React', 'Node.js', 'Socket.io'],
  },
  {
    id: 8,
    titulo: 'Web Mimate Estética',
    categoria: 'Web',
    descripcion: 'Diseño y publicación de la web de un negocio real de estética, con dominio propio.',
    tecnologias: ['HTML', 'CSS', 'Hosting'],
  },
]

export default proyectos
