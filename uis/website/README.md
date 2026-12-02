# Sitio público de HealthCore

Este directorio contiene el sitio web público de HealthCore para presentar sus servicios ambulatorios, su red de clínicas y sus compromisos de privacidad y cumplimiento.

## Ejecución local en Codespaces

Desde la raíz del repositorio, ejecuta:

```bash
npx --yes http-server ./uis/website -p 3000 -a 0.0.0.0
```

Abre el puerto `3000` desde la pestaña **Ports** de Codespaces y configura su visibilidad como `Public` para permitir la auditoría pública del sitio. La página se servirá desde `/`.

## Archivos de esta página

- `index.html`: landing page pública de HealthCore.
