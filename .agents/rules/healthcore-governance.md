# Regla: gobierno del trabajo de HealthCore

## Alcance de aplicación

**Siempre activa.** Se aplica a cualquier tarea realizada en este repositorio,
incluidas tareas de documentación, configuración de agentes y futuras tareas de
producto.

## Reglas

1. Lee y respeta `BRIEFING.md`, `AGENTS.md`,
   `memory-bank/projectbrief.md`, `memory-bank/techContext.md` y
   `memory-bank/progress.md` antes de cambiar código o documentación.
2. Mantén separados el contexto y la configuración de desarrollo
   (`.agents/`, `AGENTS.md` y `memory-bank/`) de los activos de producto
   (`agents/`, `skills/`, `uis/` y `services/`). No coloques capacidades de
   runtime ni código de aplicación en `.agents/`.
3. Trata HIPAA en EE. UU. y UK GDPR en el Reino Unido como restricciones de
   diseño. No añadas PHI/PII, credenciales, secretos ni archivos `.env`; usa
   ejemplos sintéticos o anonimizados cuando sean necesarios.
4. No supongas que los EHR, la facturación o la programación están integrados:
   conserva la trazabilidad del sistema de origen y exige acceso auditable para
   cualquier trabajo futuro sobre datos.
5. Respeta las rutas del monorepo: las interfaces van en `uis/`, la API
   centralizada en `services/`, y los agentes y skills de producto en
   `agents/` y `skills/`. Evita microservicios prematuros.
6. Para este hito, limita los cambios a gobernanza y contexto AI-ready. No
   crees aplicaciones, APIs, datasets, workflows ni infraestructura sin una
   autorización explícita para otro hito.

## Verificación mínima

Antes de presentar el trabajo, comprueba la rama, revisa `git diff` y
`git status --short --untracked-files=all`, y confirma que los cambios quedan
fuera de las carpetas de producto salvo autorización explícita.
