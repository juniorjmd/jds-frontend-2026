# Instrucciones para agentes — JDS Frontend

- Mantener la aplicación Angular, código fuente, componentes, módulos,
  servicios, guards, interceptors, modelos, interfaces, estilos, recursos,
  configuración y pruebas ejecutables en este repositorio.
- Toda documentación de proyecto, reportes, decisiones, auditorías, matrices,
  resultados, planes y benchmarks se guarda exclusivamente en
  [jds-docs-2026](https://github.com/juniorjmd/jds-docs-2026), rama `main`.
- Mantener este README como orientación mínima de instalación, build, ejecución
  y pruebas; no duplicar documentación de fases aquí.
- No cambiar contratos API o reglas de negocio durante una reorganización
  documental.
- No versionar `.env`, llaves privadas, tokens, datos reales, logs, dependencias
  o compilaciones. `.gitignore` no retira archivos ya rastreados.
- No mostrar credenciales. Si se detectan en archivos/historia, informar y
  esperar autorización para rotación o retiro.
- El código ejecutable de pruebas permanece con el frontend; informes/evidencia
  documental se guardan en `jds-docs`.
- Si `jds-docs` no está disponible, detener la documentación y reportar el
  bloqueo; no crear copias locales como sustitución.
- Preservar cambios existentes, branches, worktrees y repositorios anidados.
  No limpiar, cambiar de rama, commit o push sin autorización expresa.

## Protocolo de cierre obligatorio

- Ejecutar pruebas y documentación al cerrar una tarea; no declarar resultados
  no comprobados.
- Publicar código únicamente en la rama funcional autorizada y guardar el
  informe consolidado exclusivamente en `jds-docs-2026/main`.
- No publicar en main del repositorio funcional, hacer merges, force push,
  despliegues ni modificar contratos visuales fuera del alcance aprobado.

## Política de pruebas de aceptación WAMP

Las pruebas de aceptación de la aplicación deben seguir la política canónica
publicada en [jds-docs-2026/AGENTS.md](https://github.com/juniorjmd/jds-docs-2026/blob/main/AGENTS.md#pruebas-de-aceptación-wamp).
No duplicar aquí sus reglas.

## Coordinación obligatoria

Antes de cada tarea, antes de cambiar de fase o intervenir componentes
compartidos y antes de cerrar, consultar las directrices remotas vigentes en
[COORD-CIERRE-001](https://github.com/juniorjmd/jds-docs-2026/blob/main/AGENTS.md#control-obligatorio-de-comunicaciones-coord-cierre-001)
y el [buzón Datos y Seguridad](https://github.com/juniorjmd/jds-docs-2026/blob/main/11-comunicacion/datos-seguridad.md).
Coordinar cualquier cambio de contrato o autenticación compartida con los
responsables vigentes; no duplicar ConfigService ni interceptores.
