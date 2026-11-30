# Skill: validación de contexto HealthCore

## Objetivo único

Validar que un cambio propuesto o realizado permanece alineado con el contexto
de HealthCore, el alcance del hito de gobernanza y las rutas de propiedad del
monorepo, sin inspeccionar ni manipular datos de pacientes.

## Cuándo usarla

Úsala antes de presentar una tarea de documentación, configuración de agentes o
preparación de trabajo que pueda afectar al contexto compartido del repositorio.
No implementa código de producto ni sustituye una revisión de seguridad,
privacidad o cumplimiento especializada.

## Inputs

Proporciona:

- `changed_paths`: lista de rutas nuevas o modificadas.
- `change_summary`: descripción breve del cambio y su propósito.
- `validation_commands`: comandos de comprobación disponibles para la tarea
  (por ejemplo, `git diff --check`).
- `branch`: rama actual, que para este hito debe ser
  `feature/agent-memory-bank`.

Los documentos de referencia obligatorios son `BRIEFING.md`, `AGENTS.md`,
`memory-bank/projectbrief.md`, `memory-bank/techContext.md`,
`memory-bank/progress.md` y el `README.md` aplicable a cada carpeta tocada.

## Procedimiento

1. Confirma que `branch` coincide con la rama del hito.
2. Comprueba que cada ruta de `changed_paths` pertenece a la configuración,
   documentación o ruta de producto autorizada, y que no toca una ruta
   protegida sin autorización.
3. Compara `change_summary` con el alcance del hito: gobernanza y contexto
   AI-ready, sin aplicaciones, APIs, agentes runtime, datasets, workflows ni
   infraestructura.
4. Revisa que el cambio no exponga PHI/PII, credenciales, secretos o `.env`, y
   que no presuponga integración entre los sistemas EHR, facturación o citas.
5. Ejecuta `validation_commands` y revisa el diff completo y el estado de
   archivos no rastreados.

## Criterios de aceptación

La skill produce `PASS` solo si se cumplen todos estos criterios verificables:

- La rama reportada es exactamente `feature/agent-memory-bank`.
- Todas las rutas modificadas tienen una ubicación autorizada y ninguna
  carpeta de producto se modifica fuera del alcance aprobado.
- El cambio está limitado a gobernanza/contexto o tiene autorización explícita
  para un hito posterior.
- No aparecen PHI/PII, credenciales, secretos ni archivos `.env`.
- El diff pasa las comprobaciones indicadas y `git status --short
  --untracked-files=all` enumera únicamente archivos intencionados.
- El resultado incluye el estado `PASS` o `FAIL`, cada criterio evaluado y la
  evidencia (ruta o salida de comando) que lo respalda.

Si algún criterio falla, devuelve `FAIL`, identifica el criterio incumplido y
no presentes el cambio como listo.
