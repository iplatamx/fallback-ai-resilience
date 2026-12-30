# M1-C · Agentes de desarrollo

Consulta de fuentes oficiales el 29 de diciembre de 2026. Comparación documental para Windows y el MVP web. Solo Codex se utilizó en este proyecto. Los lenguajes son los de interés para FALLBACK. La ejecución depende de permisos y herramientas instaladas.

| Agente | Modelo | Entorno | Lenguajes previstos | Comandos | Licencia y costo | Fuentes |
|---|---|---|---|---|---|---|
| OpenCode | Elegible por proveedor | Terminal o editor | TypeScript y Python | Shell sujeto a permisos | Cliente MIT, consumo según proveedor | [Guía](https://opencode.ai/docs/) y [repositorio](https://github.com/anomalyco/opencode) |
| Claude Code | Familia Claude | Terminal o IDE | TypeScript y Python | Shell y pruebas | Servicio comercial. Pro de referencia en EE. UU. 20 USD al mes, API aparte | [Guía](https://code.claude.com/docs/en/overview) y [plan](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) |
| GitHub Copilot | Selección según plan | IDE o CLI | TypeScript y Python | Shell con permisos en CLI | Servicio comercial con opción gratuita limitada | [Planes](https://docs.github.com/en/copilot/get-started/plans) y [permisos](https://docs.github.com/en/enterprise-cloud@latest/copilot/how-tos/copilot-cli/use-copilot-cli/allowing-tools) |
| Codex | Modelos de OpenAI según acceso | Espacio de trabajo o CLI | TypeScript y Python probados localmente | PowerShell, ejecución de pruebas y Git | CLI Apache-2.0. Servicio según plan o consumo de API | [Cliente](https://github.com/openai/codex) y [licencia](https://github.com/openai/codex/blob/main/docs/license.md) |

No se verificaron los precios locales, versiones exactas de modelos ni cuotas de cada cuenta. La licencia del cliente no concede uso ilimitado del servicio.

## Elección personal

Elegí Codex como agente principal para FALLBACK porque ya tengo experiencia trabajando con él.

## Decisión técnica

Se conserva Codex por la continuidad del trabajo con Git, los ensayos deterministas y la documentación de cambios. El acceso al repositorio privado requirió una copia local independiente. No se realizó una competencia de rendimiento entre agentes.

## Relación con AWS

[Agent Toolkit for AWS](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/what-is-agent-toolkit.html) proporciona recursos al agente de desarrollo. El módulo aws-amplify contiene instrucciones específicas para Amplify. El servicio AWS Amplify aloja la aplicación web. Para la [convocatoria](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas) hay que evidenciar instalación y uso durante la construcción, además de publicar la aplicación. Ver [evidencia del entorno](../3.1-entorno.md).
