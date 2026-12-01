# Instrucciones para el agente del repositorio

## Lectura obligatoria al inicio de cada sesión

Antes de cambiar cualquier código o documentación, lee estos archivos en el siguiente orden:

1. `BRIEFING.md` para consultar los hechos, departamentos, procesos y restricciones autorizados de HealthCore.
2. `memory-bank/projectbrief.md` para conocer los objetivos del proyecto y el alcance del hito.
3. `memory-bank/techContext.md` para conocer la arquitectura del repositorio, la propiedad de las rutas y las restricciones técnicas y regulatorias.
4. `memory-bank/progress.md` para consultar el estado verificado, el trabajo completado y los próximos pasos previstos.

Si falta algún archivo obligatorio o entra en conflicto con otra fuente, no infieras un reemplazo ni continúes con un cambio con consecuencias. Informa al desarrollador de la ausencia o del conflicto. Antes de trabajar en un área del repositorio, lee su `README.md` y cualquier otra guía aplicable y específica.

## Antes de cada commit

Completa estos pasos en el siguiente orden antes de proponer cualquier commit:

1. **Verifica la rama y el alcance.** Confirma que la rama activa sea `feature/agent-memory-bank`. Compara los cambios con `BRIEFING.md`, `memory-bank/projectbrief.md`, `memory-bank/techContext.md` y `memory-bank/progress.md`; confirma que encajan con el hito aprobado de HealthCore. Este hito se limita a gobernanza y contexto del proyecto: no introduzcas código de producto ni aplicaciones fuera de su alcance.
2. **Comprueba la propiedad del repositorio y el cumplimiento.** Lee el `README.md` de la carpeta correspondiente y sigue las rutas del monorepo: el sitio web público pertenece a `./uis/website`, el backoffice interno a `./uis/backoffice` y el trabajo de backend/API a la aplicación centralizada `/services`. Mantén separada la configuración de los agentes de desarrollo (`.agents/`, el `AGENTS.md` raíz y `memory-bank/`) de los activos de producto (`/agents` y `/skills`). Trata HIPAA y UK GDPR como restricciones aplicables; nunca añadas ni expongas PHI/PII, credenciales, secretos ni archivos `.env`. Identifica cualquier ruta protegida que los cambios podrían afectar y obtén confirmación explícita del desarrollador antes de modificarlas.
3. **Valida el alcance y el árbol de trabajo.** Comprueba los criterios de aceptación, la coherencia con HealthCore, el formato y las pruebas o comprobaciones disponibles pertinentes. Revisa `git status` y el `git diff` completo; confirma que no existan archivos huérfanos, cambios involuntarios ni código de producto fuera del alcance aprobado.
4. **Actualiza y presenta.** Registra el trabajo verificado y los resultados de validación en `memory-bank/progress.md`. Presenta al desarrollador un resumen claro y el diff relevante para revisión y aprobación. El agente nunca debe ejecutar `git commit` ni `git push`; cualquier commit se realizará manualmente por el desarrollador después de una aprobación explícita.

El agente no debe ejecutar `git commit` ni `git push`. Un commit, si se aprueba, se realizará manualmente por el desarrollador.

## Rutas protegidas

Sin confirmación explícita del desarrollador, no modifiques, muevas, sobrescribas ni elimines:

- `BRIEFING.md`, `CONTEXT-healthcore-briefing.md` y `CONTEXT.md`.
- `.git/` y todos los metadatos de Git.
- Archivos `.env` y todas las credenciales, tokens, claves privadas, secretos o datos/configuración sensibles. Nunca expongas PHI/PII en el contenido del repositorio, ejemplos o registros.
- Archivos `README.md` existentes en la raíz y en las carpetas, y `docker-compose.yml`.
- Carpetas existentes de producto e infraestructura: `/services`, `/uis`, `/data`, `/infra`, `/agents`, `/skills`, `/mcps`, `/workflows`, `/packages`, `/shared`, `/docs`, `/scripts` e `/internal`.

Una instrucción explícita para trabajar en una de estas rutas autoriza únicamente el alcance solicitado específicamente; no autoriza limpieza no relacionada. Conserva la separación entre la configuración de los agentes de desarrollo (`.agents/` y `memory-bank/`) y los activos de producto.

## Alcance y ubicación

- Sigue el README raíz y el README de la carpeta correspondiente; no inventes árboles paralelos ni coloques entregables de producto en la raíz.
- Mantén separada la configuración de los agentes de desarrollo (`.agents/`, `AGENTS.md`, `memory-bank/`) de los activos de producto (`/agents`, `/skills`, `/uis`, `/services`).
- El hito actual solo incluye gobernanza y contexto de HealthCore. No crees aplicaciones ni código de producto a menos que el desarrollador autorice explícitamente un hito posterior de implementación.
- Respeta HIPAA en Estados Unidos y UK GDPR en el Reino Unido. Considera las dos plataformas EHR y los sistemas existentes de facturación y programación como desconectados hasta que se haya verificado lo contrario. Conserva la auditabilidad y evita microservicios prematuros.
