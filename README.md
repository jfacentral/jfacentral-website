# Sitio web · Iglesia Jesucristo Fuente de Amor Central

Sitio estático (HTML, CSS y JavaScript sin dependencias) para GitHub Pages.

Dirección principal: https://www.jesucristofuentedeamor.com

## Ver en la computadora

    python3 -m http.server 8080 --directory site

## Publicar

Cada cambio en `main` publica la carpeta `site/` (Settings → Pages → Source: GitHub Actions).

El dominio se escribe en Settings → Pages → Custom domain: `www.jesucristofuentedeamor.com`.
Con publicación por Actions no hace falta un archivo `CNAME`.

## Antes del lanzamiento

- Validar todo lo marcado "Por confirmar".
- Quitar el aviso de prototipo, `noindex` en las páginas y el bloqueo de `site/robots.txt`.
- Renovar `site/.well-known/security.txt` antes de su fecha de expiración.

## Reglas

- No guardar contraseñas, datos de miembros ni peticiones de oración en este repositorio.
- No agregar scripts de terceros sin revisar la política de seguridad de contenido (CSP).
- Los horarios del contador se editan en `site/assets/main.js`.
