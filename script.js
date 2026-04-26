/**
 * Lógica de mantenimiento del Dashboard
 * Desarrollado para Terminal Financiera Corporativa
 */

// 1. Recarga automática cada 30 minutos para evitar que Power BI se congele o la sesión expire
const REFRESH_INTERVAL = 30 * 60 * 1000; 

setTimeout(() => {
    console.log("Actualizando panel para refrescar datos...");
    window.location.reload();
}, REFRESH_INTERVAL);

// 2. Registro de actividad en consola
console.log("Terminal Financiera iniciada correctamente.");
console.log("Fuentes configuradas: Gestión, Bloomberg, TradingView.");