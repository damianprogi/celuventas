# CeluVentas — Sitio legal y landing

Sitio web estático de **CeluVentas**, desarrollada por **Damián Diez**. Incluye el enlace de descarga para Android, las funciones de la app, los contactos de soporte y la documentación de privacidad y eliminación de cuenta.

No incluye backend, frameworks ni lógica de aplicación: solo HTML y CSS.

## Contenido

| Archivo | Descripción |
|---------|-------------|
| `index.html` | Presentación de la app, descarga en Google Play, funciones, tecnología, contacto y enlaces legales |
| `assets/` | Ícono y captura de CeluVentas y [distintivo de Google Play en español latinoamericano](https://play.google.com/intl/en_us/badges/static/images/badges/es-419_badge_web_generic.png) |
| `app-ads.txt` | Declaración de vendedores de publicidad autorizados |
| `politicas-privacidad.html` | Política de privacidad completa y sección de eliminación de cuenta (`#eliminacion`) |
| `politicas-privacidad.md` | Copia histórica en Markdown (no se publica; referencia interna) |

## Tecnología

- HTML5 + CSS puro
- Responsive (mobile-first)
- Sin dependencias npm ni proceso de build
- Imágenes decorativas vía Unsplash (carga externa)

## Publicación en GitHub Pages

1. Subí este repositorio a GitHub.
2. En el repositorio: **Settings → Pages**.
3. En **Source**, elegí la rama `main` (o `master`) y la carpeta **/** (raíz del repo).
4. Guardá y esperá unos minutos. La URL será similar a:

   `https://<usuario>.github.io/<nombre-del-repo>/`

Si el repositorio se llama igual que el usuario (`usuario.github.io`), la landing queda en la raíz del dominio.

## URLs útiles

- [Descargar CeluVentas en Google Play](https://play.google.com/store/apps/details?id=io.tanodami.celuventas)
- [Página principal](https://damianprogi.github.io/celuventas/)
- [Política de privacidad](https://damianprogi.github.io/celuventas/politicas-privacidad.html)
- [Eliminación de cuenta](https://damianprogi.github.io/celuventas/politicas-privacidad.html#eliminacion)
- [app-ads.txt en la raíz del dominio](https://damianprogi.github.io/app-ads.txt)

## Desarrollo local

Abrí `index.html` en el navegador o usá un servidor estático simple:

```bash
# Python 3
python -m http.server 8080
```

Luego visitá `http://localhost:8080`.

## Contacto

- **Soporte de CeluVentas** · [celuventas.support@gmail.com](mailto:celuventas.support@gmail.com)
- **Damián Diez, desarrollador** · [android.endnote767@passinbox.com](mailto:android.endnote767@passinbox.com)

## Licencia

Contenido del sitio © Damián Diez. Reservados todos los derechos sobre textos y marca CeluVentas.
