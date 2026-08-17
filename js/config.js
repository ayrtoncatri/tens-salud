/*
  ==========================================================================
  CONFIGURACIÓN DEL SITIO — TENS SALUD
  ==========================================================================
  Este es el ÚNICO archivo que necesitas editar para personalizar el sitio
  con tus datos reales. No necesitas tocar el HTML ni el CSS.

  Instrucciones:
  1. Reemplaza los valores entre comillas "..." que dicen [ALGO_ASI].
  2. Guarda el archivo.
  3. Recarga la página en el navegador para ver los cambios.
  ==========================================================================
*/

const CONFIG = {

  // ---- IDENTIDAD DEL NEGOCIO ----
  nombreNegocio: "Tens Salud",
  eslogan: "Cuidado profesional, cercano y a domicilio",

  // ---- DATOS DE LA PROFESIONAL ----
  // Nombre completo tal como quieres que aparezca en el sitio.
  nombreProfesional: "[Nombre Completo de la Profesional]",
  // Ej: "TENS - Técnico en Enfermería de Nivel Superior"
  tituloProfesional: "TENS - Técnico en Enfermería de Nivel Superior",
  // Breve presentación (2-3 líneas). Cuenta experiencia, especialidad, enfoque.
  bioProfesional:
    "[Aquí va una breve presentación profesional: años de experiencia, " +
    "áreas de especialización, formación y el enfoque de atención que " +
    "ofreces a tus pacientes. Recomendado: 3 a 5 líneas.]",
  // Ruta a una foto real (colócala en la carpeta /assets y escribe su nombre).
  // Si la dejas vacía (""), se mostrará un avatar con las iniciales del nombre.
  fotoProfesional: "",

  // Credenciales / certificaciones (se muestran como lista en "Sobre mí").
  credenciales: [
    "[Título / Institución de egreso]",
    "[Registro o certificación relevante]",
    "[Cursos o especializaciones adicionales]",
  ],

  // ---- CONTACTO ----
  // Número de WhatsApp en formato internacional, SOLO números (sin +, espacios ni guiones).
  // Ejemplo Chile: 56 9 1234 5678 -> se escribe "56912345678"
  whatsappNumero: "56912345678",
  // Cómo se muestra el número en pantalla (con formato, para que sea legible).
  whatsappDisplay: "+56 9 1234 5678",
  correo: "contacto@tenssalud.cl",

  // ---- ZONA Y HORARIO DE ATENCIÓN ----
  ciudad: "[Tu Ciudad / Comuna]",
  zonaAtencion: "Atención a domicilio en [Comuna] y alrededores",
  horario: "Lunes a Sábado, 08:00 - 20:00 hrs",

  // ---- REDES SOCIALES (opcional) ----
  // Deja el valor como "" si no quieres mostrar el ícono correspondiente.
  instagram: "",
  facebook: "",

  // ---- MENSAJES PREDEFINIDOS DE WHATSAPP ----
  mensajeWhatsappGeneral:
    "Hola, vi tu página Tens Salud y me gustaría consultar por tus servicios.",

  // ---- TESTIMONIOS (opcional, edita o agrega los que quieras) ----
  testimonios: [
    {
      texto: "[Comentario de un paciente o familiar sobre la atención recibida.]",
      autor: "[Nombre del paciente / familiar]",
    },
    {
      texto: "[Otro comentario destacando puntualidad, cercanía o profesionalismo.]",
      autor: "[Nombre del paciente / familiar]",
    },
  ],
};
