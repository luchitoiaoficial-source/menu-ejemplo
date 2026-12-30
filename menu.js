// Todo lo que cambia de un restaurante a otro está aquí.
const LOCAL = {
  logo: 'logo.svg', // archivo del logo, en esta misma carpeta. Vacío = solo el nombre
  portada: 'fotos/arroz.jpg', // foto grande de arriba. Vacío = fondo de color
  nombre: 'Marea Baja', lema: 'Cocina de mar', horario: 'Todos los días, 7:00 a 15:00', direccion: 'Dirección de ejemplo, Machala',
  whatsapp: '', // con código de país y sin signos: 593... Vacío = WhatsApp pregunta a quién enviarlo
  mapa: '',     // enlace de Google Maps. Vacío = no se muestra el botón
  creditos: 'Fotos (recortadas): Rinaldo Wurglitsch, VV Nincic, fgirardin, Reishunger, jbcurio, TheCulinaryGeek y lucytoon, en Flickr, CC BY 2.0.', // vacío con fotos propias
  ejemplo: true, // quitar cuando sea un cliente real
};
// [nombre, descripción, precio, agotado, foto]. La foto es opcional
const MENU = {
  'Ceviches': [
    ['Ceviche de camarón', 'Tomate, cebolla y limón. Con chifles.', 7, false, 'fotos/camaron.jpg'],
    ['Ceviche mixto', 'Camarón y pescado en su jugo de limón.', 8.5, false, 'fotos/mixto.jpg'],
  ],
  'Platos fuertes': [
    ['Pescado frito', 'Entero, con arroz, patacón y limón.', 6.5, false, 'fotos/pescado.jpg'],
    ['Arroz marinero', 'Camarones a la plancha y sofrito.', 8.5, false, 'fotos/arroz.jpg'],
    ['Sopa marinera', 'Camarón, pescado y verduras.', 6, true, 'fotos/sopa.jpg'],
  ],
  'Para picar': [
    ['Patacones', 'Porción de ocho, recién fritos.', 2, false, 'fotos/patacones.jpg'],
  ],
  'Bebidas': [
    ['Limonada con menta', 'Bien fría.', 1.5, false, 'fotos/limonada.jpg'],
    ['Jugo de maracuyá', 'Natural, vaso grande.', 1.75, false, 'fotos/maracuya.jpg'],
  ],
};
