# 💰 Aplicación Clima con OpenWeather
Proyecto creado con **Vite + React + TypeScript + CSS**.  

La aplicación permite realizar una consulta del clima por ciudad y país a la API de OpenWeather. En el caso de que la ciudad sea válida, se mostrará la temperatura actual, la máxima y la mínima.

---

## 🚀 Demo  
👉 [Pruébame aquí](https://aranda-react-clima-api-app.netlify.app/)  

---

## 🖼️ Vista previa 

![Captura del proyecto](./screenshot.png)  

---

## 🛠️ Tecnologías

- **Frontend**: [React 19](https://reactjs.org/) + TypeScript  
- **Estilos**: [CSS Modules](https://github.com/css-modules/css-modules)
- **Dependencias**: 
  - [Axios](https://www.npmjs.com/package/axios)  
  - [Validación con Zod](https://www.npmjs.com/package/zod)
- **Estado**: Hooks (`useMemo`, `useEffect`)  
- **API**: [OpenWeather](https://openweathermap.org/api)
- **Validación de datos**: Zod.
- **Build Tool**: [Vite](https://vitejs.dev/)  

---

## ✨ Funcionalidades Clave

- **Elegir ciudad/país**: se han establecido 6 países para realizar la consulta.
- **Custom Hook useWeather**: 
  - **Llamada a la API de geolocalización**: para obtener las coordenadas de latitud y longitud de la ciudad y país seleccionado.
  - **Llamada a la API de clima**: con las coordenadas de `lat` y `lon` podemos hacer una consulta exacta del clima.
  - **Validación con Zod**: se ha usado Zod para validar los datos obtenidos con el esquema `Weather`.
---

## ⚙️ Instalación
Si quieres probar o modificar el proyecto en tu propio ordenador, sigue estos pasos:

1.  **Clona el repositorio**
    ```bash
    git clone (https://github.com/mariaaranda/react-app-clima.git)
    cd react-app-clima
    ```

2.  **Instala las dependencias**
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo**
    ```bash
    npm run dev
    ```