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
mkdir -p "$work"/{classes,dex,res/drawable-nodpi,web} build
cp docs/sprites/final/10-icones/sol.png "$work/res/drawable-nodpi/"
# Os modelos low poly substituíram esses conjuntos 2D. Conservar os originais
# no projeto e empacotar apenas o que é usado pela versão offline.
mkdir -p "$work/web/assets"
cp -r js estilo.css "$work/web/"
cp -r assets/{v2,v3,v4,v5,v6,ui,sons} "$work/web/assets/"
rm -rf "$work/web"/assets/{v2,v3}/{personagens,retratos,dialogo,predios}
rm -f "$work/web"/js/{oficinas,brincar}.js
sed '/fonts.googleapis.com/d' index.html > "$work/web/index.html"
"$tools/aapt2" compile --dir "$work/res" -o "$work/res.zip"
"$tools/aapt2" link -I "$platform" --manifest android/AndroidManifest.xml \
  -A "$work/web" -o "$work/app.apk" "$work/res.zip"
javac --release 8 -encoding UTF-8 -cp "$platform" -d "$work/classes" android/MainActivity.java
"$tools/d8" --lib "$platform" --min-api 26 --output "$work/dex" "$work"/classes/br/lorena/mundo/*.class
(cd "$work/dex" && zip -q -0 "$work/app.apk" classes.dex)
"$tools/zipalign" -f 4 "$work/app.apk" "$work/aligned.apk"
export TEST_KEY_PASS="$(openssl rand -hex 24)"
keytool -genkeypair -alias teste -keystore "$work/test.p12" -storetype PKCS12 \
  -storepass:env TEST_KEY_PASS -keypass:env TEST_KEY_PASS -keyalg RSA -keysize 2048 \
  -validity 365 -dname "CN=Mundo da Lorena Teste" -noprompt
apk="build/Mundo-da-Lorena-teste.apk"
"$tools/apksigner" sign --ks "$work/test.p12" --ks-pass env:TEST_KEY_PASS \
  --out "$apk" "$work/aligned.apk"
"$tools/apksigner" verify --verbose "$apk"
sha256sum "$apk"
