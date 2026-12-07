# 🎨 Generador de Paletas de Colores

Aplicación web interactiva desarrollada como **Proyecto Integrador del Módulo 1**. Permite generar paletas de colores aleatorias de 6, 8 o 9 tonos, alternar entre formatos **HEX** y **HSL**, bloquear colores favoritos, copiar códigos al portapapeles con un clic y conservar la paleta automáticamente en el navegador.

## 🚀 Demo en Vivo y Capturas

* **Enlace a la aplicación (GitHub Pages):** [Ver Demo en Vivo](https://[tu-usuario].github.io/ProyectoM1_[TuNombre]/)

### Capturas del flujo principal
*(Asegúrate de guardar tus imágenes dentro de la carpeta `docs/capturas/` con estos nombres o actualiza las rutas)*

![Vista principal de la paleta generada](docs/capturas/vista-principal.png)
![Ejemplo de bloqueo de colores y cambio a formato HSL](docs/capturas/bloqueo-hsl.png)

---

## 🛠️ Instrucciones de Uso y Ejecución Local

### Cómo usar la aplicación
1. Selecciona el **tamaño de la paleta** deseada (`6`, `8` o `9` colores).
2. Elige el **formato de visualización** (`HEX` o `HSL`).
3. Haz clic en **"Generar paleta"** para obtener una nueva combinación.
4. Haz clic sobre cualquier bloque de color o su código para **copiarlo al portapapeles** (recibirás una notificación de confirmación).
5. Usa el botón de **candado (`🔒` / `🔓`)** en cada tarjeta para fijar los colores que quieras conservar antes de generar una nueva paleta.

### Cómo ejecutar el proyecto localmente
1. Clona este repositorio en tu computadora:
   ```bash
   git clone https://github.com[tu-usuario]/ProyectoM1_[TuNombre].git
   ```
2. Abre la carpeta del proyecto en **Visual Studio Code**.
3. Abre el archivo `index.html` usando la extensión **Live Server** (clic derecho > *Open with Live Server*) o ábrelo directamente en tu navegador web.

---

## 🧠 Decisiones Técnicas

* **HTML5 Semántico y Accesibilidad:** Se estructuró el documento utilizando etiquetas semánticas (`<header>`, `<main>`, `<form>`, `<section>`, `<article>`, `<output>` y `<footer>`) evitando el uso innecesario de `<div>`. Se asociaron todos los `<label>` con sus respectivos controles y se definieron estilos de `:focus-visible` para facilitar la navegación por teclado.
* **Generación de Colores en HSL y Conversión a HEX:** Se optó por generar los colores base en el espacio **HSL** restringiendo la saturación (`30%`–`90%`) y la luminosidad (`25%`–`75%`) para evitar colores excesivamente oscuros, apagados o blancos puros. Luego se convierte matemáticamente a **HEX** para garantizar que al alternar de formato se muestre exactamente el mismo tono.
* **Diseño Responsivo con CSS Grid:** Se implementó `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` para adaptar fluidamente la distribución de 6, 8 y 9 tarjetas en pantallas de escritorio sin desbordes.
* **Persistencia y Extra Credits:** Se incorporó `localStorage` para mantener la última paleta, tamaño y formato seleccionados al recargar la página, junto con bloqueo individual de tarjetas, copia rápida con `navigator.clipboard` y microfeedback mediante notificaciones tipo *toast*.

---

## 🤖 Uso de Inteligencia Artificial

Durante el desarrollo se utilizó un asistente de Inteligencia Artificial (Gemini) como apoyo técnico y guía paso a paso:

* **Prompts utilizados:**
  * *"Cómo debería hacer este proyecto paso a paso siguiendo las pautas establecidas en Visual Studio Code"*
  * *"Cómo estructurar el código HTML sin usar tantas etiquetas div"*
  * *"Cómo implementar la conversión matemática de HSL a HEX, el bloqueo con candados y el guardado en localStorage en JavaScript"*
* **Integración y validación:** Se revisaron las sugerencias generadas, adaptando los nombres de clases e identificadores en español, verificando las rutas relativas de archivos y probando cada funcionalidad en el navegador mediante Live Server y la consola de desarrollador.

---

## 🔮 Posibles Mejoras Futuras

* Agregar un historial para guardar múltiples paletas favoritas con nombres personalizados.
* Incorporar modos de armonía cromática (colores complementarios, análogos o triádicos).
* Permitir exportar la paleta generada como archivo `.css` (variables `:root`) o imagen `.png`.
* Añadir un indicador de contraste WCAG entre el color generado y texto blanco o negro.

---

## 👤 Autor

* **[Tu Nombre y Apellido]** - [Perfil de GitHub](https://github.com[tu-usuario])
*