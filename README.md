# Estúdio de vídeos (Choque Mental / MindBlow)

Pipeline gratuito: **arquivo do vídeo → narração (Edge TTS) → Remotion → MP4 + Shorts + thumbnail + metadados**.

## Criar um vídeo novo
1. Crie `videos/NNN-nome.mjs` (use `videos/001-paises-sem-vogais.mjs` como modelo). Para render mais rápido, use `fps: 24, leve: true`.
2. Local: `node scripts/preparar.mjs NNN-nome`, depois `node scripts/renderizar.mjs NNN`, depois `node scripts/metadados.mjs NNN-nome`.
3. Nuvem: `gh workflow run renderizar.yml -f video=NNN-nome`. Os arquivos ficam disponíveis em *Artifacts* da execução.

## Conferências (evitam erros de texto e de layout)
- **Antes:** `node scripts/conferir.mjs NNN-nome` (roda sozinho no `preparar.mjs`). Bloqueia concordância errada nos ganchos (use `pt.feminino: true` para BANDEIRAS, COMIDAS…), fala "Último país" em vídeo que não é de países (defina `ultimo`), nomes que não cabem na tela, títulos longos e itens repetidos.
- **Depois:** `node scripts/verificar.mjs NNN-nome` confere cada MP4 com a linha do tempo (duração, áudio, telas pretas, silêncios) e gera as legendas `.srt`.
- **Olhar:** conferir quadros do maior nome de cada vídeo e dos ganchos antes de agendar.

## Scripts
| Script | O que faz |
|---|---|
| `scripts/preparar.mjs` | Narração PT/EN, bandeiras (Twemoji), efeitos sonoros sintetizados, linha do tempo e `src/data/catalogo.json` |
| `scripts/renderizar.mjs` | Vídeo longo, Shorts e thumbnail (`SAIDA`, `CONCORRENCIA`) |
| `scripts/metadados.mjs` | Título, descrição com capítulos e tags |

Créditos: bandeiras e emojis Twemoji (CC-BY 4.0). Remotion: gratuito para equipes de até 3 pessoas.
