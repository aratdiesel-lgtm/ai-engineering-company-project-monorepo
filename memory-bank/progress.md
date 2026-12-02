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
