# Contexto técnico

## Estructura y propiedad del monorepo

Usa las carpetas existentes de primer nivel y sus archivos `README.md` como autoridad de ubicación. No inventes árboles paralelos de primer nivel ni pongas todo el trabajo en la raíz del repositorio.

- `./uis/website`: sitio web público, servido en `/` en su propio entorno de despliegue o desarrollo.
- `./uis/backoffice`: aplicación interna, servida en `/` en su propio entorno de despliegue o desarrollo.
- `/services`: API FastAPI centralizada de la empresa. Mantén los endpoints de dominio en la aplicación central; extrae un worker solo cuando exista una necesidad real de un runtime independiente. No introduzcas microservicios prematuros.
- `data/`: entradas en bruto, pipelines, artefactos procesados y conjuntos de evaluación. Mantén separados los datos brutos y procesados, documenta procedencia, esquema, actualización y calidad, y no añadas al repositorio datos sensibles de pacientes; prefiere datos sintéticos o anonimizados para evaluación.
- `agents/`: agentes de producto, un agente concreto por subcarpeta con su documentación, configuración de prompts/herramientas y pruebas.
- `skills/`: capacidades reutilizables de agentes de producto, organizadas como carpetas de skills localizables y documentadas con uso, entradas/salidas y ejemplos.
- `mcps/`: servidores MCP, un servidor por subcarpeta con documentación de las herramientas y recursos expuestos.
- `workflows/`: automatización operativa; documenta disparadores, entradas/salidas, credenciales, pasos y manejo de errores.
- `packages/`: paquetes de código compartido versionables, cada uno con README y API pública/consumo documentados.
- `shared/`: esquemas, plantillas, recursos y configuración compartida más pequeños y sin empaquetar; documenta los consumidores.
- `docs/`: arquitectura transversal, decisiones, seguridad, observabilidad y convenciones.
- `infra/`: infraestructura y configuración de despliegue.
- `scripts/`: scripts auxiliares pequeños y repetibles, con uso y requisitos documentados.
- `internal/`: herramientas de ingeniería estructuradas con sus propias dependencias, pruebas y guía de instalación.

El README raíz describe este repositorio como una estructura inicial, no como un stack de producto ejecutable; no informa de ningún runner de workspace en la raíz. Verifica la guía real de cada carpeta antes de añadir archivos. En particular, el README raíz especifica un backend FastAPI centralizado y recomienda evitar dividirlo prematuramente en muchos microservicios.

## Configuración de agentes de desarrollo frente a activos de producto

Estas ubicaciones tienen propósitos distintos y no deben confundirse:

- `.agents/`, el `AGENTS.md` raíz y `memory-bank/` contienen configuración de agentes de desarrollo, instrucciones y contexto del proyecto. Guían el trabajo realizado sobre el repositorio; no son funcionalidades en runtime de HealthCore.
- `/agents`, `/skills`, `/uis` y `/services` contienen entregables de producto (agentes, capacidades reutilizables, interfaces de usuario y código backend/API) y deben seguir los README de sus propias carpetas.

No crees activos de producto dentro de `.agents/` ni reglas de desarrollo dentro de carpetas de producto.

## Integración y salvaguardas de HealthCore

- HealthCore opera bajo HIPAA en Estados Unidos y UK GDPR en el Reino Unido. Trata jurisdicción, acceso, retención, divulgación y auditoría como restricciones de diseño; no presupongas que una política satisface automáticamente ambos marcos.
- Las dos plataformas EHR y los procesos de facturación y programación están separados y actualmente carecen de una capa compartida de datos. Cualquier integración futura debe conservar la trazabilidad del sistema de origen y admitir acceso auditable; no supongas que ya existen integraciones o historiales unificados.
- Las pistas de auditoría y los registros de acceso están incompletos o separados. Los cambios que impliquen datos de pacientes deben hacer explícitos la autorización y la trazabilidad, y revisarse según la jurisdicción aplicable.
- No almacenes datos reales de pacientes, credenciales, secretos ni archivos `.env` en el repositorio. Sigue la guía de la carpeta de datos sobre procedencia y privacidad; usa datos sintéticos o anonimizados en ejemplos y evaluación cuando corresponda.
- Prefiere la arquitectura más pequeña que se ajuste al hito aprobado y al equipo tecnológico de seis personas. Mantén una API centralizada salvo que una necesidad operativa concreta justifique un worker independiente; evita microservicios e infraestructura especulativos.

## Fuente de verdad

Usa `BRIEFING.md` para los hechos de dominio de HealthCore, el `README.md` raíz para la estructura general del monorepo y el README aplicable a cada carpeta para las convenciones locales. Si las instrucciones entran en conflicto, detente y señala el conflicto antes de realizar un cambio con consecuencias.
