const WORKER_URL = "https://visitas.aliciaherrer.workers.dev/";

export async function registrarVisita(nombreSitio) {
  const siteId = nombreSitio || window.location.hostname + window.location.pathname;
  try {
    const res = await fetch(`${WORKER_URL}?site=${encodeURIComponent(siteId)}`, {
      method: "POST"
    });
    return await res.json();
  } catch (error) {
    console.error("Error contando visita:", error);
  }
}

export async function obtenerVisitas(nombreSitio) {
  const siteId = nombreSitio || window.location.hostname + window.location.pathname;
  const res = await fetch(`${WORKER_URL}?site=${encodeURIComponent(siteId)}`);
  return await res.json();
}
