# Política de seguridad

## Reportar una vulnerabilidad

No abras un issue público. Usa **Security → Report a vulnerability** en este repositorio
(GitHub Private Vulnerability Reporting).

## Prácticas del proyecto

- Las claves de los proveedores viven como secretos de Cloudflare Workers; nunca llegan al
  navegador ni al repositorio.
- La API valida las entradas, limita las solicitudes y respeta las cuotas de cada proveedor.
- El sitio no pide registro ni datos de pago: la compra se hace en la plataforma elegida.
