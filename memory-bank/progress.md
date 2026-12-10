# Progreso del proyecto

## Estado actual — 2026-11-30

- Se verificó que la rama de trabajo es `feature/agent-memory-bank`.
- `BRIEFING.md` se copió a la raíz del repositorio desde `CONTEXT-healthcore-briefing.md`; se verificó la igualdad byte por byte. El briefing fuente y `CONTEXT.md` permanecen sin cambios.
- Se crearon `memory-bank/projectbrief.md`, `memory-bank/techContext.md`, `memory-bank/progress.md` y el `AGENTS.md` raíz para aportar contexto específico de HealthCore y gobernanza de los agentes de desarrollo.
- Este hito está limitado a contexto y gobernanza del repositorio. No se han creado aplicaciones ni código de producto.
- No se ha realizado ningún commit ni push.
- Se añadió la regla siempre activa `.agents/rules/healthcore-governance.md` para
  el alcance de HealthCore, la privacidad, el enrutamiento del repositorio y la validación.
- Se añadió la skill reutilizable `.agents/skills/healthcore-context-validation/SKILL.md`
  con un objetivo único, entradas documentadas, procedimiento y criterios de aceptación verificables.
- Validación completada: la rama es `feature/agent-memory-bank`; los nuevos
  archivos están bajo `.agents/` y el registro de progreso bajo `memory-bank/`;
  no se modificaron carpetas de producto.

## Hito — Desarrollando scripts para automatizar tareas (capa lógica TypeScript) — 2026-12-10

- Rama activa verificada: `feature/domain-models`. Este hito de implementación de producto fue autorizado explícitamente por el desarrollador en esta rama; difiere del hito de gobernanza descrito en `AGENTS.md` (paso 1) y en `memory-bank/projectbrief.md`/`memory-bank/techContext.md`, que aún referencian `feature/agent-memory-bank`. Se deja constancia de la autorización aquí para resolver esa discrepancia documental.
- Configuración mínima de TypeScript en la raíz: `package.json` (con `devDependency` única de `typescript` y script `typecheck`: `tsc --noEmit`), `package-lock.json` y `tsconfig.json` (`strict: true`, `noEmit: true`, `target: ES2022`, `moduleResolution: node`, incluye `src/**/*`). No se añadió ninguna dependencia de runtime ni librería de lógica de terceros.
- Se creó `src/types/models.ts` con los tipos de unión `Region` (`"US" | "UK"`), ubicaciones, áreas de servicio ambulatorio, canales de reserva e idiomas, y las interfaces `Clinic`, `AppointmentRequest`/`ClinicMetricRecord`, `StaffMember` y `ComplianceRecord`, siguiendo `PascalCase`/`camelCase` y sin `any`. Nota: `BRIEFING.md` no define un esquema formal de campos, por lo que varios nombres/campos (p. ej. `id`, `name`, `patientSatisfactionScore`) son inferencias razonables basadas en la prosa del briefing, no una especificación literal verificable campo a campo.
- Se crearon utilidades puras en `src/utils/collections.ts` (filtrado, ordenamiento simple y multi-campo, agrupación), `src/utils/search.ts` (búsqueda lineal y binaria) y `src/utils/validations.ts` (validación de entidades y reglas de negocio respaldadas por `BRIEFING.md`); ninguna función muta sus parámetros de entrada.
- En `src/utils/transformations.ts` se corrigieron dos defectos detectados en revisión: una tasa de rechazo de reclamaciones que usaba el volumen de citas como denominador incorrecto (eliminada) y un promedio de satisfacción que convertía puntuaciones ausentes en cero (ahora las excluye); se añadió `summarizeRevenueByRegion` para agrupar ingresos por región.
- En `src/utils/validations.ts` se retiraron validaciones no respaldadas explícitamente por `BRIEFING.md` (exigir idioma en cada clínica, limitar áreas de servicio a una lista cerrada); la validación de satisfacción del paciente comprueba que sea un número finito sin inventar una escala no documentada.
- Se creó el playground de navegador `uis/logic-playground/` (`index.html` con Tailwind vía CDN, `app.ts`, `tsconfig.json` propio) para probar manualmente filtrado, ordenamiento, búsqueda y reportes/validaciones con datos ficticios sin PHI. Se corrigieron errores 404 iniciales (imports sin extensión `.js`, salida obsoleta) compilando a `browser-build/` con rutas `.js` válidas para el navegador, y se corrigió la lógica de "Filtrar clínicas" para que el filtro por región/sede no mezcle sedes de distintas regiones.
- Se detectó y corrigió que el fixture de datos ficticios solo incluía una clínica de Londres sin ninguna de Mánchester; se añadió una clínica ficticia de Mánchester para que el filtro por sede del Reino Unido sea verificable.
- Se detectó que `AGENTS.md` tenía una línea alterada (paso 4: "El agente debe ejecutar `git commit` ni `git push`", contradiciendo la oración siguiente) y se restauró a su redacción original ("El agente nunca debe ejecutar..."); es el único archivo rastreado con cambios en este hito y su diff quedó vacío tras la restauración.
- Validaciones ejecutadas y en verde: `npm install` (solo restaura la `devDependency` ya declarada de `typescript`), `npx tsc --noEmit` en la raíz, `npx tsc --noEmit` en `uis/logic-playground/`, y `git diff --check` sin errores.
- Archivos sin seguimiento (`git status`) tras este hito: `package.json`, `package-lock.json`, `tsconfig.json`, `src/types/models.ts`, `src/utils/{collections,search,transformations,validations}.ts`, `uis/logic-playground/{index.html,app.ts,tsconfig.json}` y sus artefactos compilados en `uis/logic-playground/{dist,browser-build}/`. No contienen PHI/PII ni datos reales de pacientes.
- No se ejecutaron `git commit` ni `git push`; el desarrollador realizará el commit manualmente tras su revisión.

## Hito — Sitio Web Público de HealthCore — 2026-12-02

- Rama activa verificada: `feature/public-website`.
- Se inició el hito de implementación del sitio público dentro de `uis/website/`.
- Se creó `uis/website/index.html` con la landing page responsive, semántica y basada en los datos confirmados de `BRIEFING.md`; incluye Tailwind CSS mediante CDN, navegación accesible, secciones institucionales y JSON-LD de Schema.org.
- Se creó `uis/website/README.md` con el propósito del sitio y las instrucciones para ejecutarlo localmente en Codespaces mediante `npx --yes http-server ./uis/website -p 3000 -a 0.0.0.0` y exponer el puerto `3000` como `Public`.
- Se creó `uis/website/application.html` con el formulario semántico de registro de paciente y solicitud de cita, organizado en los grupos de contacto, preferencia de atención y consentimiento, sin solicitar diagnósticos, síntomas, historial médico ni PHI clínica.
- Se creó `uis/website/validation.js` para validación en tiempo real, validación al enviar, estados accesibles de error y válido, enfoque del primer campo inválido, resumen simulado de éxito y limpieza completa mediante `reset`.
- Validaciones completadas: `node --check uis/website/validation.js`, validación HTML con asociaciones `label for`, 11 asociaciones comprobadas y `git diff --check` sin errores.
- Estado de archivos verificado: `uis/website/README.md`, `uis/website/index.html`, `uis/website/application.html` y `uis/website/validation.js` están presentes como cambios sin confirmar.
- No se modificó `BRIEFING.md`; no se modificaron rutas fuera de `uis/website/`; no se ejecutaron `git commit` ni `git push`.

## Pasos planificados del hito

1. Definir reglas enfocadas para agentes de desarrollo bajo `.agents/rules/` para el flujo aprobado del repositorio y las restricciones de HealthCore.
2. Añadir una skill reutilizable de desarrollo bajo `.agents/skills/` para mantener o validar el contexto del proyecto HealthCore, si el hito lo requiere.
3. Validar las reglas y la skill contra `AGENTS.md`, `BRIEFING.md` y los README del repositorio y las carpetas; revisar el estado y el diff para comprobar alcance, formato y archivos no rastreados.
4. Preparar un pull request propuesto dirigido a `main` para revisión del desarrollador. No crear un commit ni ejecutar push como parte de esta entrada de progreso; el desarrollador gestiona la aprobación y cualquier commit manual.

## Disciplina de actualización

Actualiza este archivo cuando cambie el alcance del hito o el estado verificado de implementación. Mantén separados el trabajo planificado y el completado, registra los resultados de validación y nunca describes un PR, commit o implementación de producto como completados salvo que hayan ocurrido realmente.
