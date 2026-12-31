#!/usr/bin/env bash
# Igual ao render-nuvem.sh, mas com vários vídeos de uma vez: video:pecas:idioma ...
# Render na nuvem grátis: usa um repositório separado (azevedorafael91/render-temp) que só fica
# PÚBLICO enquanto o render roda (Actions de repositório público não gasta a cota).
# Ao terminar: baixa os arquivos, apaga release, execuções (logs), caches e o histórico, e volta a ser privado.
#
# Uso (dentro de producao/estudio):   [PRIVADO=1 para não tornar o repo público]
#   bash scripts/render-nuvem.sh <video> [tudo|so-shorts-e-thumbs|so-video-longo] [ambos|pt|en]
# Os arquivos chegam em ../../videos/<video>/nuvem/<lang>/ (não sobrescreve nada que já existe).
#   bash scripts/render-nuvem.sh --limpar   → só limpa e volta a privado (use se a sessão cair no meio)
# Se a sessão cair: baixe com `gh release download render-<video> -R azevedorafael91/render-temp` e rode --limpar.
set -euo pipefail
[ $# -gt 0 ] || { echo "uso: render-nuvem-lote.sh video:pecas:idioma ..."; exit 1; }
ITENS=("$@"); VIDEO="$1"
REPO="azevedorafael91/render-temp"
export GH_TOKEN="$(gh auth token -u azevedorafael91)"
RAIZ="$(pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

limpar() {
  echo "== limpando $REPO"
  for t in $(gh release list -R "$REPO" --json tagName -q '.[].tagName' 2>/dev/null); do gh release delete "$t" -R "$REPO" -y --cleanup-tag || true; done
  for r in $(gh run list -R "$REPO" -L 100 --json databaseId -q '.[].databaseId' 2>/dev/null); do gh api -X DELETE "repos/$REPO/actions/runs/$r" >/dev/null || true; done
  gh cache delete --all -R "$REPO" >/dev/null 2>&1 || true
  rm -rf "$TMP/vazio"; mkdir -p "$TMP/vazio"; cd "$TMP/vazio"
  git init -q -b main; echo "temp" > README.md; git add .; git -c user.name=r -c user.email=r@users.noreply.github.com commit -qm "vazio"
  git push -qf "https://x-access-token:$GH_TOKEN@github.com/$REPO.git" main
  cd "$RAIZ"
  gh repo edit "$REPO" --visibility private --accept-visibility-change-consequences >/dev/null
  echo "== $REPO limpo e privado"
}

if [ "$VIDEO" = "--limpar" ]; then trap 'rm -rf "$TMP"' EXIT; limpar; exit 0; fi

# 1) cópia mínima do estúdio (sem pesquisa/, sem histórico, sem arquivos locais que não vão para o git)
echo "== montando cópia"
mkdir -p "$TMP/snap"
# só o workflow de render vai junto (os agendados, como comentários e pesquisa, NÃO podem rodar lá)
git ls-files -co --exclude-standard | grep -v -E '^(pesquisa/|novos\.tsv$|public/v001/|public/v013/)' \
  | grep -v -E '^\.github/workflows/' | grep -v -E '^public/v0([0-2][0-9]|30)/.*\.mp3$' | while read -r f; do [ -e "$f" ] && echo "$f"; done > "$TMP/lista"
echo ".github/workflows/renderizar.yml" >> "$TMP/lista"
tar -cf - -T "$TMP/lista" | tar -xf - -C "$TMP/snap"
# ROOT_ALT=src/RootX.tsx: troca o Root só na cópia (quando outro vídeo em produção ainda não tem o JSON de dados)
if [ -n "${ROOT_ALT:-}" ]; then cp "$ROOT_ALT" "$TMP/snap/src/Root.tsx"; echo "== Root alternativo: $ROOT_ALT"; fi
cd "$TMP/snap"
git init -q -b main; git add -A; git -c user.name=r -c user.email=r@users.noreply.github.com commit -qm "render"

# 2) repositório (cria uma vez, privado) → envia → torna público
gh repo view "$REPO" >/dev/null 2>&1 || gh repo create "$REPO" --private >/dev/null
git push -qf "https://x-access-token:$GH_TOKEN@github.com/$REPO.git" main
cd "$RAIZ"
# PRIVADO=1: roda com o repositório privado (gasta a cota de 2.000 min/mês, mas nada fica público)
if [ "${PRIVADO:-}" = "1" ]; then echo "== modo PRIVADO (gasta cota do Actions)"; else gh repo edit "$REPO" --visibility public --accept-visibility-change-consequences >/dev/null; fi
trap 'limpar; rm -rf "$TMP"' EXIT
echo "== disparando render"
sleep 5
for i in "${ITENS[@]}"; do IFS=: read -r v p l <<< "$i"; gh workflow run renderizar.yml -R "$REPO" -f video="$v" -f pecas="$p" -f idioma="$l"; sleep 8; done
sleep 20
echo "== execuções:"; gh run list -R "$REPO" -w renderizar.yml -L ${#ITENS[@]} --json databaseId,status,url -q '.[] | "\(.databaseId) \(.status) \(.url)"'
for RUN in $(gh run list -R "$REPO" -w renderizar.yml -L ${#ITENS[@]} --json databaseId -q '.[].databaseId'); do
  gh run watch "$RUN" -R "$REPO" --interval 90 --exit-status >/dev/null || echo "!! alguma parte falhou em $RUN (baixando o que saiu)"
done
for i in "${ITENS[@]}"; do
  IFS=: read -r v p l <<< "$i"; DEST="../../videos/$v/nuvem"; mkdir -p "$DEST"
  gh release download "render-$v" -R "$REPO" -D "$DEST" --skip-existing || echo "!! nada para baixar de $v"
  for f in "$DEST"/*__*; do [ -e "$f" ] || continue; b=$(basename "$f"); ll=${b%%__*}; mkdir -p "$DEST/$ll"; mv "$f" "$DEST/$ll/${b#*__}"; done
  ls -R "$DEST"
done
# a limpeza roda no trap
