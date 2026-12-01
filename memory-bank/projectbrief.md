# Resumen del proyecto HealthCore

## Empresa

HealthCore es una red sanitaria ambulatoria fundada en Austin, Texas. Opera 12 clínicas: nueve en Estados Unidos (Texas, Florida y Georgia) y tres en el Reino Unido (Londres y Mánchester). La empresa cuenta con aproximadamente 200 empleados y unos ingresos anuales cercanos a 28 millones de dólares. Está dirigida por la Dra. Sandra Okonkwo, médica y directora ejecutiva.

HealthCore presta atención primaria, consultas con especialistas, gestión de enfermedades crónicas y programas de salud preventiva. Su propuesta de atención accesible incluye citas el mismo día, horarios ampliados y personal bilingüe en los mercados estadounidenses. Sus clínicas han crecido más rápido que los sistemas que las soportan.

## HealthCore Digital

La Dra. Okonkwo creó HealthCore Digital para construir los sistemas, flujos de trabajo y herramientas inteligentes necesarios para operar de manera segura, eficiente y centrada en el paciente. El trabajo debe considerar dos países, marcos regulatorios distintos y sistemas clínicos adquiridos o desarrollados de forma independiente.

## Necesidades departamentales y restricciones actuales

- **Operaciones clínicas — Dr. Marcus Reid:** dirige a unos 120 profesionales clínicos en 12 sedes. Las clínicas estadounidenses y británicas utilizan plataformas EHR diferentes y desconectadas, además de procesos locales. El personal clínico dedica aproximadamente 35 minutos al día a documentación; los historiales no acompañan de manera fiable a los pacientes entre sedes. Se necesitan una API unificada hacia el EHR, asistencia de documentación clínica, visibilidad entre sedes y métricas operativas por clínica.
- **Experiencia del paciente y acceso — Priya Nair:** dirige esta función desde Londres. No existe un sistema compartido de reservas en línea; los pacientes reservan por teléfono o en recepción. Las citas perdidas de la red representan alrededor del 22 % y aproximadamente 1,8 millones de dólares en capacidad de cita perdida al año. Se necesitan recordatorios proactivos, contacto basado en riesgo, reprogramación y métricas de acceso.
- **Ciclo de ingresos y facturación — Tom Callahan:** los rechazos de reclamaciones estadounidenses representan alrededor del 14 %, por encima del intervalo sectorial citado del 5-8 %, con envíos manuales y codificación inconsistente. La facturación privada del Reino Unido y un pequeño contrato con el NHS se gestionan por separado. La organización carece de una visión unificada de cobros y rechazos.
- **Cumplimiento y gobierno de datos — Claire Whitfield:** HealthCore debe cumplir las obligaciones HIPAA en Estados Unidos y UK GDPR en el Reino Unido. Los registros de acceso a los EHR están separados y las pistas de auditoría están incompletas; atender solicitudes de datos requiere trabajo manual entre sistemas. Los sistemas y flujos de datos necesitan revisión según la jurisdicción, controles de acceso y trazabilidad.
- **Personas y fuerza laboral — Diane Foster:** apoya a unos 200 empleados en 12 sedes y dos entornos de derecho laboral. Las vacantes clínicas tardan una media de 47 días en cubrirse; el onboarding es manual y las horas de formación médica continua (CME) se registran en hojas de cálculo. Las verificaciones de credenciales, el onboarding, la formación y las métricas laborales son necesidades actuales.
- **Tecnología — James Osei:** dirige un equipo de seis personas en Austin. El entorno incluye dos plataformas EHR, una plataforma de facturación estadounidense, una hoja de cálculo de facturación británica, programación telefónica estadounidense y calendarios manuales británicos. No existe una capa compartida de datos, telemetría centralizada ni registros centralizados. La integración y la monitorización deben ajustarse al equipo limitado y a los sistemas existentes.
- **Dirección ejecutiva — Dra. Sandra Okonkwo:** recibe informes semanales retrasados e inconsistentes y no puede consultar fácilmente métricas de toda la red, como no-shows, rechazos de reclamaciones, ingresos o satisfacción del paciente. La información ejecutiva necesita definiciones consistentes y datos oportunos y trazables.

## Alcance del hito actual

Este hito establece gobernanza y contexto de proyecto preparado para IA: un briefing fiable de HealthCore, instrucciones específicas para agentes del repositorio y una memoria que mantiene alineado el trabajo futuro con la empresa y el monorepo. **No** crea aplicaciones, APIs, agentes, workflows, datasets ni infraestructura de producto. La implementación de producto requiere un hito aprobado por separado y debe seguir las guías de la carpeta correspondiente.

## Principios de trabajo

- Usa `BRIEFING.md` como fuente principal de hechos sobre HealthCore; no los sustituyas por datos genéricos de empresas o sanidad.
- Conserva la privacidad de los pacientes y las obligaciones regulatorias en todas las decisiones de diseño e implementación.
- Vincula afirmaciones y métricas al briefing; identifica las suposiciones en lugar de presentarlas como hechos.
- Mantén este hito centrado en contexto y gobernanza, no en código de producto.
