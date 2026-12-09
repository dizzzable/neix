#!/usr/bin/env bash
# NEIX для macOS одной командой в Терминале / NEIX for macOS with one Terminal command:
#
#   curl -fsSL https://raw.githubusercontent.com/dizzzable/neix/main/install-macos.sh | bash
#   curl -fsSL https://raw.githubusercontent.com/dizzzable/neix/main/install-macos.sh | bash -s -- 0.5.7
#
# Что делает / What it does:
#   1. Берёт последний выпуск NEIX (или указанную версию) с github.com/dizzzable/neix и выбирает
#      сборку для этого Mac: Apple Silicon или Intel.
#      Takes the latest NEIX release (or the given version) and picks this Mac's build.
#   2. Скачивает NEIX_<версия>_<arch>.app.tar.gz через curl и сверяет SHA-256 с файлом SHA256SUMS
#      выпуска (у выпусков без него — с контрольной суммой, которую GitHub публикует для файла).
#      Не совпало — ничего не ставит.
#      Downloads it with curl and checks its SHA-256 against the release's SHA256SUMS (or the
#      digest GitHub reports for older releases without it). A mismatch stops everything.
#   3. Закрывает запущенный NEIX, заменяет /Applications/NEIX.app (sudo — только если папка
#      недоступна для записи), снимает атрибут карантина и открывает NEIX.
#      Quits a running NEIX, replaces /Applications/NEIX.app (sudo only when needed), clears the
#      quarantine attribute and opens NEIX.
#
# Файлы, скачанные curl, не получают атрибут карантина, поэтому macOS не спрашивает «Не удалось
# проверить, что NEIX не содержит вредоносного ПО». Больше скрипт ничего не меняет.
# Files fetched by curl get no quarantine attribute, so Gatekeeper does not stop the first launch.
# Nothing else on the Mac is changed.
#
# NEIX_DRY_RUN=1 — скачать и проверить, но только показать, что было бы сделано с /Applications.
#                  Download and verify, then only print what would be done to /Applications.
# NEIX_ARCH=arm64|x86_64 — другая архитектура (для проверки) / another architecture (for testing).
set -euo pipefail

REPO=dizzzable/neix
BUNDLE_ID=dev.neix.app
DEST=/Applications/NEIX.app
API="https://api.github.com/repos/$REPO/releases"
DRY=${NEIX_DRY_RUN:-0}

info() { printf '==> %s\n    %s\n' "$1" "$2"; }
fail() { printf '\nОшибка: %s\nError: %s\n' "$1" "$2" >&2; exit 1; }
# A step that changes the Mac: only printed in a dry run.
run() {
  if [ "$DRY" = 1 ]; then printf '    [dry run] %s\n' "$*"; else "$@"; fi
}
fetch() { curl -fsSL --proto '=https' --tlsv1.2 --retry 3 --retry-delay 2 "$@"; }
sha256() {
  if command -v shasum > /dev/null 2>&1; then shasum -a 256 "$1"; else sha256sum "$1"; fi \
    | awk '{ print tolower($1) }'
}
is_sha256() { printf '%s' "$1" | grep -qE '^[0-9a-f]{64}$'; }

# The assets of a release (the API's JSON on stdin), one per line: "<name> <sha256 or -> <url>".
# Each asset has its API "url", "digest" and "browser_download_url" once, in the same order in
# every asset: a key seen again starts the next asset, so the pairing holds whatever the order.
assets() {
  { grep -oE '"(url|digest|browser_download_url)": *("[^"]*"|null)' || true; } | awk '
    function flush() {
      if (u != "") { n = u; sub(/.*\//, "", n); print n, (d == "" ? "-" : d), u }
      u = ""; d = ""; seen = ""
    }
    function key(k) { if (index(seen, k)) flush(); seen = seen k }
    /^"url": *"https:\/\/api\.github\.com\/repos\/[^"]*\/releases\/assets\/[0-9]+"$/ { key("U"); next }
    /^"digest": *(null|"sha256:[0-9a-f]+")$/ { key("D"); d = $0; if (d ~ /null$/) d = ""; else { sub(/^"digest": *"sha256:/, "", d); sub(/"$/, "", d) }; next }
    /^"browser_download_url": *"/ { key("B"); u = $0; sub(/^"browser_download_url": *"/, "", u); sub(/"$/, "", u); next }
    END { flush() }'
}

app_running() {
  command -v osascript > /dev/null 2>&1 \
    && [ "$(osascript -e "application id \"$BUNDLE_ID\" is running" 2> /dev/null)" = true ]
}

tmp=
sudo_cmd=
staged=
moved=
cleanup() {
  # An interrupted replacement: put the old app back, drop the half-copied one.
  if [ -n "$moved" ] && [ -e "$moved" ] && [ ! -e "$DEST" ]; then $sudo_cmd mv "$moved" "$DEST" || true; fi
  if [ -n "$staged" ] && [ -e "$staged" ]; then $sudo_cmd rm -rf "$staged" || true; fi
  if [ -n "$tmp" ]; then rm -rf "$tmp"; fi
}

main() {
  trap cleanup EXIT
  trap 'exit 130' INT TERM HUP

  if [ "$(uname -s)" != Darwin ]; then
    [ "$DRY" = 1 ] || fail "этот скрипт только для macOS." "this script is for macOS only."
    info "Не macOS: пробный запуск без установки." "Not macOS: a dry run without installing."
  else
    local major
    major=$(sw_vers -productVersion | cut -d. -f1)
    [ "$major" -ge 13 ] || fail "NEIX требует macOS 13 или новее." "NEIX needs macOS 13 or later."
  fi
  [ "$(id -u)" != 0 ] || fail "запустите без sudo: пароль спросят, только если он нужен." \
    "run it without sudo: the password is asked for only if needed."

  local arch suffix label
  arch=${NEIX_ARCH:-$(uname -m)}
  # A Terminal under Rosetta reports x86_64 on Apple Silicon.
  if [ "$arch" = x86_64 ] && [ -z "${NEIX_ARCH:-}" ] \
    && [ "$(sysctl -n sysctl.proc_translated 2> /dev/null || echo 0)" = 1 ]; then
    arch=arm64
  fi
  case "$arch" in
    arm64 | aarch64) suffix=aarch64 label="Apple Silicon" ;;
    x86_64) suffix=x64 label=Intel ;;
    *) fail "неизвестная архитектура: $arch." "unknown architecture: $arch." ;;
  esac

  local want=${1:-} release_url
  if [ -n "$want" ]; then
    case "$want" in v*) ;; *) want="v$want" ;; esac
    printf '%s' "$want" | grep -qE '^v[0-9]+\.[0-9]+\.[0-9]+([-+][0-9A-Za-z.-]+)?$' \
      || fail "версия должна выглядеть как 0.5.7: $1" "the version should look like 0.5.7: $1"
    release_url="$API/tags/$want"
  else
    release_url="$API/latest"
  fi

  tmp=$(mktemp -d "${TMPDIR:-/tmp}/neix-install.XXXXXX")
  info "Ищу выпуск NEIX на GitHub…" "Looking up the NEIX release on GitHub…"
  fetch -H 'Accept: application/vnd.github+json' -H 'X-GitHub-Api-Version: 2022-11-28' \
    -o "$tmp/release.json" "$release_url" \
    || fail "не удалось получить выпуск ${want:-latest} (нет сети, нет такой версии или лимит API GitHub — попробуйте позже)." \
      "could not get release ${want:-latest} (no network, no such version, or GitHub's API limit — try later)."
  local tag ver name
  tag=$(grep -oE '"tag_name": *"[^"]*"' "$tmp/release.json" | sed -n '1s/.*"\([^"]*\)"$/\1/p')
  [ -n "$tag" ] || fail "в ответе GitHub нет выпуска." "GitHub's answer has no release."
  ver=${tag#v}
  name="NEIX_${ver}_${suffix}.app.tar.gz"
  assets < "$tmp/release.json" > "$tmp/assets"

  local line url digest sums_url expected source
  line=$(awk -v f="$name" '$1 == f { print; exit }' "$tmp/assets")
  [ -n "$line" ] || fail "в выпуске $tag нет сборки для macOS ($label): $name." \
    "release $tag has no macOS build ($label): $name."
  url=$(printf '%s' "$line" | cut -d' ' -f3)
  digest=$(printf '%s' "$line" | cut -d' ' -f2)
  sums_url=$(awk '$1 == "SHA256SUMS" { print $3; exit }' "$tmp/assets")
  info "NEIX $ver для $label" "NEIX $ver for $label: $name"

  if [ -n "$sums_url" ]; then
    fetch -o "$tmp/SHA256SUMS" "$sums_url" \
      || fail "не удалось скачать SHA256SUMS." "could not download SHA256SUMS."
    expected=$(awk -v f="$name" '{ n = $2; sub(/^\*/, "", n) } n == f { print tolower($1); exit }' "$tmp/SHA256SUMS")
    source=SHA256SUMS
    [ -n "$expected" ] || fail "в SHA256SUMS выпуска нет строки для $name." "the release's SHA256SUMS has no line for $name."
  elif [ "$digest" != - ]; then
    expected=$digest
    source="GitHub digest"
  else
    fail "у выпуска $tag нет SHA256SUMS, проверить файл нечем — скачайте dmg со страницы выпуска." \
      "release $tag has no SHA256SUMS, nothing to verify the file with — use the dmg from the release page."
  fi
  is_sha256 "$expected" || fail "неверная контрольная сумма в $source." "a malformed checksum in $source."

  info "Скачиваю…" "Downloading $url"
  curl -fL --proto '=https' --tlsv1.2 --retry 3 --retry-delay 2 --progress-bar -o "$tmp/$name" "$url" \
    || fail "не удалось скачать $name." "could not download $name."
  local actual
  actual=$(sha256 "$tmp/$name")
  if [ "$actual" != "$expected" ]; then
    fail "SHA-256 не совпадает ($source: $expected, файл: $actual). Ничего не установлено." \
      "SHA-256 mismatch ($source: $expected, file: $actual). Nothing was installed."
  fi
  info "SHA-256 совпадает ($source)." "SHA-256 matches ($source): $actual"

  mkdir "$tmp/app"
  tar -xzf "$tmp/$name" -C "$tmp/app" || fail "архив повреждён." "the archive is damaged."
  local app="$tmp/app/NEIX.app"
  if [ ! -f "$app/Contents/Info.plist" ] || [ ! -d "$app/Contents/MacOS" ]; then
    fail "в архиве нет NEIX.app." "the archive has no NEIX.app."
  fi
  if command -v plutil > /dev/null 2>&1; then
    local id
    id=$(plutil -extract CFBundleIdentifier raw -o - "$app/Contents/Info.plist" 2> /dev/null || true)
    [ "$id" = "$BUNDLE_ID" ] || fail "в архиве чужое приложение ($id)." "the archive holds another app ($id)."
  fi

  if app_running; then
    info "Закрываю NEIX (подключение завершится)…" "Quitting NEIX (the connection ends)…"
    if [ "$DRY" = 1 ]; then
      run osascript -e "tell application id \"$BUNDLE_ID\" to quit"
    else
      osascript -e "tell application id \"$BUNDLE_ID\" to quit" > /dev/null 2>&1 || true
      local i=0
      while app_running; do
        i=$((i + 1))
        [ "$i" -le 30 ] || fail "NEIX не закрылся за 30 секунд: закройте его (меню NEIX → Выход) и запустите команду снова." \
          "NEIX did not quit in 30 seconds: quit it (NEIX menu → Quit) and run the command again."
        sleep 1
      done
    fi
  fi

  if [ ! -w /Applications ] || { [ -e "$DEST" ] && [ ! -O "$DEST" ]; }; then
    sudo_cmd=sudo
    info "Для записи в /Applications нужен пароль администратора." \
      "Writing to /Applications needs an administrator password."
  fi
  info "Устанавливаю в ${DEST}…" "Installing to ${DEST}…"
  local new="/Applications/.NEIX.app.installing.$$" old="/Applications/.NEIX.app.previous.$$" had_old=0
  if [ -e "$DEST" ]; then had_old=1; fi
  # The new copy goes next to the old one first, so the switch is two renames on one volume.
  [ "$DRY" = 1 ] || staged=$new
  run $sudo_cmd ditto "$app" "$new"
  # Owned by the user, as a copy from the dmg would be, so updates can replace it later.
  if [ -n "$sudo_cmd" ]; then run sudo chown -R "$(id -u):$(id -g)" "$new"; fi
  if [ "$had_old" = 1 ]; then
    [ "$DRY" = 1 ] || moved=$old
    run $sudo_cmd mv "$DEST" "$old"
  fi
  run $sudo_cmd mv "$new" "$DEST"
  staged=
  moved=
  if [ "$had_old" = 1 ]; then
    run $sudo_cmd rm -rf "$old" \
      || info "Старую копию удалить не удалось: $old" "Could not remove the old copy: $old"
  fi
  if [ "$DRY" = 1 ]; then
    run $sudo_cmd xattr -dr com.apple.quarantine "$DEST"
  else
    $sudo_cmd xattr -dr com.apple.quarantine "$DEST" 2> /dev/null || true
  fi

  info "Открываю NEIX $ver." "Opening NEIX $ver."
  run open "$DEST"
  if [ "$DRY" = 1 ]; then
    info "Пробный запуск: /Applications не тронута." "Dry run: /Applications was not touched."
  else
    info "Готово: NEIX $ver установлен. Дальше он обновляется сам." \
      "Done: NEIX $ver is installed. It updates itself from now on."
  fi
}

# Everything runs from here: a script cut short by the network never runs half-way, and
# commands that read stdin cannot eat the rest of a script piped into bash.
main "$@" < /dev/null
