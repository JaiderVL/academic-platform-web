# 🎨 Academic Platform - Frontend

Interfaz web para la gestión académica desarrollada con React, TypeScript y Vite.

## 📋 Descripción

Aplicación frontend moderna y responsiva que consume la API del backend para administrar alumnos, materias y calificaciones. Diseñada para proporcionar una experiencia de usuario fluida y eficiente.

### Características

- ✅ Gestión completa de Alumnos (CRUD)
- ✅ Gestión completa de Materias (CRUD)
- ✅ Registro de Notas
- ✅ Consumo de API con Axios

## 🛠️ Stack Tecnológico

- **React**: 18
- **TypeScript**: Lenguaje principal
- **Vite**: Herramienta de construcción (Build tool)
- **Axios**: Cliente HTTP para peticiones a la API
- **React Router**: Gestión de navegación
- **Docker**: Contenedorización

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Docker Desktop instalado
- Backend en ejecución (URL por defecto: `http://localhost:8080/api`)
- Puerto 3000 disponible

### Pasos de instalación (4 comandos)

1. **Clonar el repositorio**

   ```bash
   git clone <tu-repositorio-frontend>
   cd academic-platform-frontend
   ```

2. **Crear archivo .env con las variables de entorno**

   ```bash
   copy .env.example .env
   ```

3. **Construir y levantar con Docker**

   ```bash
   docker-compose up --build -d
   ```

4. **Abrir el navegador**
   ```
   http://localhost:3000
   ```

## ⚙️ Variables de Entorno

Crear archivo `.env` basado en `.env.example`:

```env
# URL de la API del Backend
VITE_API_URL=http://localhost:8080/api
```

## 👨‍💻 Autor

**Jaider Yesid Vergara Lopez**  
_Desarrollador Full Stack_

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jaidervl)

---

_Desarrollado como prueba técnica._
