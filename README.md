# Tens Salud — Landing Page

Landing page para una TENS (Técnico en Enfermería de Nivel Superior) con
servicios a domicilio, contacto directo por WhatsApp y un agendador de citas.

## Estructura del proyecto

```
Primera Landing Page/
├── index.html          → Estructura del sitio (no necesitas editarlo)
├── css/
│   └── styles.css      → Estilos (colores, tipografía, layout)
├── js/
│   ├── config.js        ⭐ EDITA ESTE ARCHIVO con tus datos reales
│   └── script.js        → Lógica del sitio (no necesitas editarlo)
└── assets/               → Aquí va la foto de perfil si tienes una
```

## Cómo personalizar el sitio

Todo lo que necesitas editar está en **`js/config.js`**. Ábrelo con
cualquier editor de texto (Bloc de notas, VS Code, etc.) y reemplaza los
valores marcados entre corchetes, por ejemplo `[Nombre Completo de la Profesional]`.

Datos que puedes/debes editar ahí:

- Nombre de la profesional, título y biografía
- Número de WhatsApp (`whatsappNumero`, solo dígitos, con código de país)
- Correo, ciudad, zona y horario de atención
- Credenciales / certificaciones
- Testimonios de pacientes
- Redes sociales (opcional)
- Foto de perfil: coloca la imagen dentro de `assets/` y escribe su nombre
  en `fotoProfesional` (ej: `"foto.jpg"`). Si lo dejas vacío, se muestra
  automáticamente un avatar con las iniciales del nombre.

Después de guardar `config.js`, recarga la página en el navegador para ver
los cambios — no se necesita instalar nada ni compilar código.

## Cómo ver el sitio en tu computador

Simplemente haz doble clic en `index.html` y se abrirá en tu navegador.

## Cómo funciona el agendador de citas

No hay un backend ni base de datos: el formulario de la sección "Agenda tu
hora" arma un mensaje con los datos ingresados (nombre, servicio, fecha,
hora, dirección) y abre WhatsApp con ese mensaje ya escrito, listo para
enviar. Tú confirmas la hora manualmente respondiendo por WhatsApp — es una
solución simple, sin costos ni servicios externos.

Si en el futuro quieres un calendario con disponibilidad en tiempo real
(por ejemplo, integrando Calendly o Google Calendar), se puede agregar más
adelante sin rehacer el sitio.

## Cómo publicar el sitio en internet (gratis)

La forma más simple es con **Netlify** o **GitHub Pages**:

**Netlify (más simple, sin necesidad de cuenta técnica):**
1. Ve a https://app.netlify.com/drop
2. Arrastra la carpeta completa `Primera Landing Page` al navegador.
3. Netlify te entrega una URL pública en segundos (puedes luego conectar un
   dominio propio como `tenssalud.cl`).

Cualquier cambio futuro: edita `config.js`, y vuelve a arrastrar la carpeta
(o conecta un repositorio de GitHub para que se actualice automáticamente).

<!-- test de conexión Vercel, se eliminará -->
