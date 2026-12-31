#!/usr/bin/env bash
# Render na nuvem grátis: usa um repositório separado (azevedorafael91/render-temp) que só fica
# PÚBLICO enquanto o render roda (Actions de repositório público não gasta a cota).
# Ao terminar: baixa os arquivos, apaga release, execuções (logs), caches e o histórico, e volta a ser privado.
#
# Uso (dentro de producao/estudio):
#   bash scripts/render-nuvem.sh <video> [tudo|so-shorts-e-thumbs|so-video-longo] [ambos|pt|en]
# Os arquivos chegam em ../../videos/<video>/nuvem/<lang>/ (não sobrescreve nada que já existe).
#   bash scripts/render-nuvem.sh --limpar   → só limpa e volta a privado (use se a sessão cair no meio)
# Se a sessão cair: baixe com `gh release download render-<video> -R azevedorafael91/render-temp` e rode --limpar.
set -euo pipefail
VIDEO="$1"; PECAS="${2:-tudo}"; IDIOMA="${3:-ambos}"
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
  | grep -v -E '^\.github/workflows/' \
  | while IFS= read -r a; do if [ -e "$a" ]; then printf '%s\n' "$a"; fi; done > "$TMP/lista" # pula os que foram apagados do computador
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
gh repo edit "$REPO" --visibility public --accept-visibility-change-consequences >/dev/null
trap 'limpar; rm -rf "$TMP"' EXIT
echo "== público; disparando render"
sleep 5
gh workflow run renderizar.yml -R "$REPO" -f video="$VIDEO" -f pecas="$PECAS" -f idioma="$IDIOMA"
sleep 15
RUN=$(gh run list -R "$REPO" -w renderizar.yml -L 1 --json databaseId -q '.[0].databaseId')
echo "== execução $RUN"
gh run watch "$RUN" -R "$REPO" --interval 60 --exit-status >/dev/null || echo "!! alguma parte falhou (baixando o que saiu)"

# 3) baixa
DEST="../../videos/$VIDEO/nuvem"; mkdir -p "$DEST"
gh release download "render-$VIDEO" -R "$REPO" -D "$DEST" --skip-existing || echo "!! nada para baixar"
for f in "$DEST"/*__*; do [ -e "$f" ] || continue; b=$(basename "$f"); l=${b%%__*}; mkdir -p "$DEST/$l"; mv "$f" "$DEST/$l/${b#*__}"; done
ls -R "$DEST"
# 4) limpeza roda no trap
