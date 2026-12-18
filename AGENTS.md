# Protocolo de cierre — Sofdla POS

- Al finalizar cada tarea, crear un único informe consolidado en
  `juniorjmd/jds-docs-2026`, rama `main`: fecha y hora, objetivo, repositorios y
  ramas, estado inicial, causa raíz, cambios y archivos, explicación y
  decisiones técnicas, comandos, pruebas y resultados reales, errores,
  compilación, seguridad, impacto en módulos y ambos frontends, cambios en
  bases de datos, riesgos, pendientes, hashes publicados y estado COMPLETADA,
  PARCIAL o BLOQUEADA.
- Ubicar los informes según su tema en `05-modernizacion/`, `04-auditorias/ux/`,
  `06-pruebas/`, `07-seguridad/` u `08-despliegue/`. No guardar informes en
  repositorios de código ni registrar secretos, credenciales o datos privados.
- Revisar los cambios y ejecutar las pruebas pertinentes; publicar el código
  autorizado en su rama de trabajo y luego el informe en `jds-docs-2026/main`.
  Verificar ambos remotos y entregar enlaces al informe y a los commits de
  código. Si no se puede publicar, declarar el bloqueo; no afirmar pruebas no
  ejecutadas. Si se prohíbe publicar código, publicar solo el informe.
- Actualizar [el canal oficial de comunicaciones](https://github.com/juniorjmd/jds-docs-2026/blob/main/11-comunicacion/README.md) cuando cambien
  contratos, servicios, autenticación, componentes, rutas, interfaces, eventos
  o comportamiento compartido, conservando el trabajo de otros agentes.
- No publicar código en `main`, hacer merges, force push o despliegues sin
  autorización. Respetar las restricciones específicas de cada tarea y
  preservar cambios locales y remotos ajenos.
- Aplicar las reglas de [seguridad y Git](https://github.com/juniorjmd/jds-docs-2026/blob/main/AGENTS.md#seguridad-y-git) de DOCS. Preservar ramas, worktrees, cambios y repositorios anidados. Mantener credenciales, llaves y datos reales fuera del historial y de las comunicaciones.

## Política de pruebas de aceptación WAMP

Las pruebas de aceptación de la aplicación deben seguir la política canónica
publicada en [jds-docs-2026/AGENTS.md](https://github.com/juniorjmd/jds-docs-2026/blob/main/AGENTS.md#pruebas-de-aceptación-wamp).
No duplicar aquí sus reglas.
