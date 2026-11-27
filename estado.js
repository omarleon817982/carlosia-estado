// Candado de Carlos IA (vive en el GitHub de Omar; Carlos no lo controla).
// El sitio funciona hasta la FECHA LIMITE; despues muestra "en mantenimiento".
// CAMBIAR LA FECHA: edita Date.UTC(anio, mes-1, dia, hora, min) en hora UTC. Medianoche de Ecuador = 05:00 UTC. Diciembre = 11.
// REABRIR cuando paguen: reemplaza la ultima linea por:  window.CARLOSIA_OK = true;
window.CARLOSIA_OK = (Date.now() < Date.UTC(2026, 11, 4, 5, 0, 0));
