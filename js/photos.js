// js/photos.js
// Lista de fotos para la galería vertical. Coloca las rutas relativas a cada
// imagen dentro del directorio `assets/fotos`. El orden se ha elegido
// manualmente de modo que la foto de la pareja quede aproximadamente en
// el centro de la secuencia. Puedes añadir más rutas aquí si agregas
// nuevas imágenes al proyecto.

// Creamos la lista de fotos. Esta variable quedará en el ámbito global
// (propiedad de `window`) para que otros scripts puedan accederla sin usar
// módulos ES (lo cual no funciona en archivos locales cuando se cargan
// directamente en navegadores móviles).
const photos = [
  'assets/fotos/04A05277-4B13-48AE-8DBD-8B76265972C8.jpeg',
  'assets/fotos/1324E315-02E0-4FB5-8E70-84CD89A7F1B0.jpeg',
  'assets/fotos/143CCA3E-5F25-49F8-9F0F-153F6276C87A.jpeg',
  'assets/fotos/2DA23459-97D3-4013-A09F-02DDEE4CC977.jpeg',
  'assets/fotos/31250F40-6351-41AF-9651-5B1B6D88936A.jpeg',
  'assets/fotos/63EB3694-C250-46FA-916F-353C34BC770C.jpeg',
  'assets/fotos/717C7EF1-5D18-488F-B127-FE41C089B647.jpeg',
  'assets/fotos/867C5189-49D2-4164-A2B6-1EAEF5F33EF2.jpeg',
  'assets/fotos/96BABAB0-199F-4F24-8760-2F82EE0094F9.jpeg',
  'assets/fotos/AC836B8A-6DB6-489D-BD9E-6EED04867952.jpeg',
  // Foto central de la pareja
  'assets/fotos/4c77fd3b-8943-4881-9a6e-7e25bc0eb367.png',
  'assets/fotos/AF115FDC-58DB-4CCF-97E4-33D2D550EF15.jpeg',
  'assets/fotos/BB0E1F4A-7DB9-41C3-991C-99D566F3769B.jpeg',
  'assets/fotos/C019567C-DB59-4FB7-BDB3-37226A4F6A39.jpeg',
  'assets/fotos/CFBA8366-D100-4DB8-8C48-E9A50FEB5725.jpeg',
  'assets/fotos/D9CC776E-2C1D-4B53-8AF8-EAB9C3DAFEB1.jpeg',
  'assets/fotos/E1644C63-550E-4202-B07C-1B247CF26E7B.jpeg',
  'assets/fotos/E3912C39-F551-44E5-A924-E139EEF2F7D0.jpeg',
  'assets/fotos/E4BA1103-0945-45A8-96C5-0B48B47A9B9A.jpeg',
  'assets/fotos/F02D0EF2-F7C1-4339-B4AE-C843F0B4A836.jpeg',
  'assets/fotos/FFC6E938-B9F5-49E6-8AC2-9D5DC052E9CB.jpeg'
];
// Asignamos la lista al objeto global window para que esté disponible en
// otros scripts sin necesidad de importarla explícitamente.
window.photos = photos;