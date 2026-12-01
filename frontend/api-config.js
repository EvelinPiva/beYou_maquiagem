/* URL pública da API. Na hospedagem separada, informe a URL do backend Railway. */
window.BEYOUT_API_BASE = window.BEYOUT_API_BASE || (
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? 'http://localhost:3000/api'
    : `${window.location.origin}/api`
);
