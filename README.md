# 🏫 El Misterio del Aula 404

Un emocionante juego de escape room digital donde los jugadores deben resolver una serie de acertijos de lógica, matemáticas y observación para escapar de un aula misteriosa.

## 🎮 Características del Juego

- **5 Escenas Únicas**: Cada una con su propio tema y desafío
- **Acertijos Variados**: Matemáticas, lógica, códigos binarios, y más
- **Sistema de Pistas**: Ayuda cuando la necesites
- **Progreso Guardado**: Tu avance se mantiene en la base de datos
- **Interfaz Responsive**: Funciona en desktop y móvil
- **Accesibilidad**: Soporte para lectores de pantalla
- **Efectos de Sonido**: Retroalimentación auditiva inmersiva

## 🧩 Las 5 Escenas

1. **La Puerta Cerrada** - Cálculo matemático basado en el Día de Pi
2. **La Biblioteca Secreta** - Selección múltiple con libros famosos
3. **La Clave Binaria** - Conversión de código binario a ASCII
4. **El Código Numérico** - Decodificación alfabética
5. **El Teclado Mágico** - Acertijo lingüístico final

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- MySQL 8.0+
- npm o yarn

### Configuración de la Base de Datos

1. Crea una base de datos MySQL
2. Configura las variables de entorno:

\`\`\`env
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=aula_404_game
\`\`\`

3. Ejecuta los scripts SQL en orden:
   - `scripts/01-create-database.sql`
   - `scripts/02-seed-scenes.sql`

### Instalación

\`\`\`bash
# Clonar el repositorio
git clone [tu-repo-url]
cd el-misterio-del-aula-404

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
npm start
\`\`\`

## 🎯 Cómo Jugar

1. **Registro**: Ingresa tu nombre de usuario para comenzar
2. **Resuelve Acertijos**: Lee cuidadosamente cada pregunta
3. **Usa Pistas**: Presiona el botón de pista si necesitas ayuda
4. **Progresa**: Avanza a través de las 5 escenas
5. **Escapa**: Completa todos los acertijos para ganar

### Atajos de Teclado

- `H` - Mostrar pista (si está disponible)
- `Ctrl/Cmd + R` - Reiniciar juego
- `Escape` - Salir del juego (con confirmación)

## 🏗️ Arquitectura Técnica

### Frontend
- **Next.js 15** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **Radix UI** - Componentes accesibles
- **Lucide React** - Iconos

### Backend
- **Next.js API Routes** - Endpoints REST
- **MySQL2** - Conexión a base de datos
- **Validación de respuestas** - Lógica del juego

### Estado del Juego
- **React Context** - Gestión de estado global
- **Custom Hooks** - Lógica reutilizable
- **LocalStorage** - Persistencia local

## 📊 Base de Datos

### Tablas Principales

- `players` - Información de jugadores
- `game_sessions` - Sesiones de juego activas
- `scene_attempts` - Intentos de respuesta
- `scenes` - Configuración de escenas

## 🎨 Diseño y UX

- **Tema Oscuro** - Ambiente misterioso
- **Gradientes Dinámicos** - Cada escena tiene su color
- **Animaciones Sutiles** - Transiciones fluidas
- **Responsive Design** - Adaptable a todos los dispositivos
- **Accesibilidad WCAG** - Soporte completo para discapacidades

## 🔧 Desarrollo

### Estructura del Proyecto

\`\`\`
├── app/                    # Páginas Next.js
├── components/            # Componentes React
│   ├── game/             # Componentes del juego
│   └── ui/               # Componentes UI base
├── contexts/             # Contextos React
├── hooks/                # Hooks personalizados
├── lib/                  # Utilidades y lógica
└── scripts/              # Scripts SQL
\`\`\`

### Scripts Disponibles

- `npm run dev` - Desarrollo
- `npm run build` - Construcción
- `npm run start` - Producción
- `npm run lint` - Linting
- `npm run type-check` - Verificación de tipos

## 🐛 Solución de Problemas

### Problemas Comunes

1. **Error de conexión a BD**: Verifica las variables de entorno
2. **Escenas no cargan**: Ejecuta los scripts SQL de inicialización
3. **Respuestas no se validan**: Revisa la configuración de la API

### Logs de Desarrollo

El juego incluye logging detallado en modo desarrollo para facilitar el debugging.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-escena`)
3. Commit tus cambios (`git commit -m 'Agregar nueva escena'`)
4. Push a la rama (`git push origin feature/nueva-escena`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🎉 Créditos

- Desarrollado con ❤️ usando v0.app
- Iconos por Lucide
- Fuentes por Geist
- Inspirado en los clásicos juegos de escape room

---

¿Tienes lo que se necesita para escapar del Aula 404? ¡Descúbrelo ahora! 🚪✨
