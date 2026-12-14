# CeluVentas — Sitio legal y landing

Sitio web estático de **CeluVentas**, desarrollada por **Damián Diez**. Incluye la descarga para Android, las funciones de la app, los tutoriales, los contactos de soporte y la documentación de privacidad y eliminación de cuenta.

El contenido y los enlaces se sirven en HTML y CSS. Los tutoriales incluyen el reproductor de YouTube y los pasos escritos, que se pueden leer sin JavaScript.

## Contenido

| Archivo | Descripción |
|---------|-------------|
| `index.html` | Presentación de la app, descarga en Google Play, funciones, tecnología, contacto y enlaces legales |
| `tutoriales/` | Una página por video con instrucciones, enlace al Short y estilos compartidos |
| `sitemap.xml` | Mapa de las páginas públicas con los datos de los videos |
| `assets/` | Ícono, captura, miniaturas de los videos y [distintivo de Google Play en español latinoamericano](https://play.google.com/intl/en_us/badges/static/images/badges/es-419_badge_web_generic.png) |
| `app-ads.txt` | Declaración de vendedores de publicidad autorizados |
| `politicas-privacidad.html` | Política de privacidad completa y sección de eliminación de cuenta (`#eliminacion`) |
| `politicas-privacidad.md` | Copia histórica de la política, conservada en el repositorio |
| `_config.yml` | Configuración de Jekyll que excluye ambos archivos Markdown de GitHub Pages |

## Tecnología

- HTML5 + CSS puro
- Responsive (mobile-first)
- Sin dependencias npm ni proceso de build
- Imágenes decorativas vía Unsplash (carga externa)

## Publicación en GitHub Pages

GitHub Pages publica los archivos de la raíz de `main` en [damianprogi.github.io/celuventas/](https://damianprogi.github.io/celuventas/). Al subir cambios, incluí las imágenes, las páginas de tutoriales y el mapa del sitio. Podés verificar el despliegue en [GitHub Actions](https://github.com/damianprogi/celuventas/actions).

Jekyll excluye `README.md` y `politicas-privacidad.md` de la publicación. Ambos siguen siendo visibles en el repositorio público. La versión vigente de la política está en `politicas-privacidad.html`.

## Rastreo e indexación

Una vez publicado, comprobá que [sitemap.xml](https://damianprogi.github.io/celuventas/sitemap.xml) responda con el XML y enviá su URL en la sección **Sitemaps** de [Google Search Console](https://search.google.com/search-console) y [Bing Webmaster Tools](https://www.bing.com/webmasters/).

El [robots.txt del dominio](https://damianprogi.github.io/robots.txt) se administra en [damianprogi/damianprogi.github.io](https://github.com/damianprogi/damianprogi.github.io). Publicá primero el mapa en CeluVentas y después el cambio de ese repositorio. La entrada para este sitio es la siguiente.

```text
Sitemap: https://damianprogi.github.io/celuventas/sitemap.xml
```

Al agregar un tutorial, enlazalo desde la portada y añadí su URL canónica a `sitemap.xml`. Usá la misma miniatura, fecha de publicación, duración y URL del reproductor en el mapa y en los datos `VideoObject` de la página. Si cambia el dominio o la ruta base, actualizá también las URLs absolutas de las etiquetas canónicas, Open Graph y JSON-LD.

## URLs útiles

- [Descargar CeluVentas en Google Play](https://play.google.com/store/apps/details?id=io.tanodami.celuventas)
- [Página principal](https://damianprogi.github.io/celuventas/)
- [Videos de ayuda](https://damianprogi.github.io/celuventas/#tutoriales)
- [Canal de CeluVentas en YouTube](https://www.youtube.com/@Celu_Ventas/shorts)
- [Política de privacidad](https://damianprogi.github.io/celuventas/politicas-privacidad.html)
- [Eliminación de cuenta](https://damianprogi.github.io/celuventas/politicas-privacidad.html#eliminacion)
- [app-ads.txt en la raíz del dominio](https://damianprogi.github.io/app-ads.txt)

## Desarrollo local

Al abrir una guía con doble clic (`file://`), `tutoriales/vista-local.js` muestra una miniatura que enlaza al Short. Así se evita el [error 153 de YouTube](https://developers.google.com/youtube/iframe_api_reference#onError) cuando falta el encabezado HTTP `Referer`. La portada enlaza cada miniatura directamente a YouTube y conserva la guía por separado.

Para probar el reproductor integrado como se verá en GitHub Pages, usá un servidor estático desde la raíz del repositorio.

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Luego visitá `http://127.0.0.1:8080/`.

## Contacto

- **Soporte de CeluVentas** · [celuventas.support@gmail.com](mailto:celuventas.support@gmail.com)
- **Damián Diez, desarrollador** · [android.endnote767@passinbox.com](mailto:android.endnote767@passinbox.com)

## Licencia

Contenido del sitio © Damián Diez. Reservados todos los derechos sobre textos y marca CeluVentas.
