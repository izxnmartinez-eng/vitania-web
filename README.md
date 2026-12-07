# Clínica Vitania — sitio web

Sitio web corporativo de **Clínica Vitania**, centro médico multiespecialidad
ficticio, desarrollado como parte del proyecto de 1.º de ASIR
(Administración de Sistemas Informáticos en Red), curso 2026-2027.

La clínica no existe: la dirección, los teléfonos y el cuadro médico forman
parte del supuesto académico. El formulario de cita no envía ni almacena datos.

## Tecnología

HTML5 y CSS3 escritos a mano, sin frameworks ni dependencias. JavaScript en
vanilla limitado a dos funciones: el menú desplegable en pantallas estrechas y
la validación del formulario de demostración. No requiere instalación: basta
con abrir `index.html` en un navegador.

## Estructura

```
index.html            Inicio
especialidades.html   Las doce especialidades médicas
equipo.html           Responsables asistenciales, de gestión y de área
diagnostico.html      Servicio de diagnóstico por imagen
cita.html             Formulario de solicitud de cita (demostración)
contacto.html         Dirección, horario y cómo llegar
legal.html            Aviso legal
privacidad.html       Información de privacidad
cookies.html          Información sobre cookies
404.html              Página de error
css/estilos.css       Hoja de estilos única
js/main.js            Menú y formulario
assets/               Logotipo e ilustración, en SVG propio
```

## Decisiones de diseño

- **HTML semántico.** Cada página emplea `header`, `nav`, `main`, `section`,
  `article`, `aside` y `footer`, con un único `h1` y una jerarquía de
  encabezados coherente.
- **CSS externo con variables.** La identidad corporativa se define una sola
  vez en `:root`; cambiar un color de marca afecta a todo el sitio.
- **Mobile-first.** El diseño parte de una columna y las retículas se activan
  en 650 px y 900 px. Los puntos de ruptura responden al espacio disponible,
  no a modelos de dispositivo concretos.
- **Grid y Flexbox.** Grid para las retículas de contenido y Flexbox para los
  elementos en línea.
- **Accesibilidad.** Enlace de salto al contenido, foco visible, etiquetas
  asociadas a cada campo, `aria-expanded` en el menú, texto alternativo en las
  imágenes informativas y reducción de movimiento. El verde savia se reserva
  como color gráfico y nunca se usa como texto sobre fondo claro.
- **Sin imágenes de terceros.** El logotipo y la ilustración son SVG propios,
  sin derechos de stock implicados. Las tipografías Fraunces y Manrope se
  cargan desde Google Fonts.
- **Validación en cliente.** El formulario usa validación HTML5 nativa
  (`required`, `type="email"`, `pattern`, `min`). JavaScript intercepta el
  envío porque no existe servidor. Sin JavaScript el botón queda deshabilitado,
  para no enviar datos por la URL.

## Identidad corporativa

| Color | Valor | Uso |
|---|---|---|
| Verde clínica | `#0E4F45` | Titulares, símbolo y cabeceras |
| Verde savia | `#4FA88B` | Acentos gráficos |
| Hueso | `#F6F3EC` | Fondo |
| Tinta | `#10201C` | Texto corrido |
| Gris | `#4A5A56` | Texto secundario |

Tipografías: **Fraunces** para titulares y logotipo, **Manrope** para texto.

## Pendiente antes de un uso real

Servicio de citas con servidor propio, validación en servidor, protección
antispam, revisión jurídica de los textos legales, datos de contacto reales y
dominio verificado. El dominio `vitania.es` no está registrado.
