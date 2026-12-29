#!/usr/bin/env bash
# Gera uma compilação de teste local. Nunca inclui uma chave ou senha no repositório.
set -euo pipefail
cd "$(dirname "$0")/.."
sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
: "${sdk:?Defina ANDROID_HOME com o caminho do SDK Android}"
tools="$(find "$sdk/build-tools" -mindepth 1 -maxdepth 1 -type d | sort -V | tail -1)"
platform="$sdk/platforms/android-35/android.jar"
test -f "$platform" || { echo "Instale a plataforma android-35." >&2; exit 1; }
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$work"/{classes,dex,res/drawable-nodpi} build
cp docs/sprites/final/10-icones/sol.png "$work/res/drawable-nodpi/"
# Os modelos low poly substituíram esses conjuntos 2D. Conservar os originais
# no projeto e empacotar apenas o que é usado pela versão offline.
python3 scripts/publicar.py montar "$work/web"
"$tools/aapt2" compile --dir "$work/res" -o "$work/res.zip"
"$tools/aapt2" link -I "$platform" --manifest android/AndroidManifest.xml \
  -A "$work/web" -o "$work/app.apk" "$work/res.zip"
javac -parameters --release 8 -encoding UTF-8 -cp "$platform" -d "$work/classes" android/MainActivity.java android/Atualizador.java
"$tools/d8" --lib "$platform" --min-api 26 --output "$work/dex" "$work"/classes/br/lorena/mundo/*.class
(cd "$work/dex" && zip -q -0 "$work/app.apk" classes.dex)
"$tools/zipalign" -f 4 "$work/app.apk" "$work/aligned.apk"
# Com a chave fixa (LORENA_CHAVE e LORENA_SENHA) o APK instala por cima do anterior.
# Sem ela, uma chave descartável serve só para testes.
if [ -n "${LORENA_CHAVE:-}" ]; then
  chave="$LORENA_CHAVE"; : "${LORENA_SENHA:?Defina LORENA_SENHA}"; export LORENA_SENHA
  apk="build/Mundo-da-Lorena.apk"
else
  chave="$work/test.p12"; LORENA_SENHA="$(openssl rand -hex 24)"; export LORENA_SENHA
  keytool -genkeypair -alias lorena -keystore "$chave" -storetype PKCS12 \
    -storepass:env LORENA_SENHA -keypass:env LORENA_SENHA -keyalg RSA -keysize 2048 \
    -validity 365 -dname "CN=Mundo da Lorena Teste" -noprompt
  apk="build/Mundo-da-Lorena-teste.apk"
fi
"$tools/apksigner" sign --ks "$chave" --ks-pass env:LORENA_SENHA --out "$apk" "$work/aligned.apk"
"$tools/apksigner" verify --verbose "$apk"
sha256sum "$apk"
