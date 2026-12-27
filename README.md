<p align="center"><img src="screenshots/hero.png" alt="NEIX — VPN-клиент на ядре Xray для Windows, Android, Linux и macOS" width="100%"></p>

# NEIX

**Свободный интернет. Без лишнего.** Бесплатный VPN-клиент на ядре Xray для Windows, Android,
Linux и macOS: добавьте подписку своего провайдера — и одно нажатие защищает весь компьютер или
телефон. Без рекламы, без регистрации, без наших серверов: NEIX — только клиент.

**[Скачать последнюю версию →](https://github.com/dizzzable/neix/releases/latest)**

<p align="center"><img src="screenshots/gallery.png" alt="Главная, серверы, маршруты и оформление NEIX на телефоне" width="100%"></p>

## Что умеет

- **Подписки провайдеров** — ссылки, Remnawave, полные JSON-конфиги Xray, Clash/mihomo, WireGuard;
  трафик, срок и объявления провайдера прямо в приложении.
- **Протоколы Xray** — VLESS (REALITY, XHTTP, Vision), VMess, Trojan, Shadowsocks и Shadowsocks 2022,
  Hysteria2, WireGuard.
- **Весь трафик или только нужное** — TUN для всех приложений (игры и UDP тоже), системный прокси
  или только прокси; раздельное туннелирование по приложениям.
- **Маршруты** — «Россия напрямую», «только заблокированное», свои правила по сайтам и приложениям.
- **Надёжность** — kill switch, автовыбор живого сервера, раздача VPN через точку доступа на Android.
- **Приватность** — ключи и ссылки шифруются на устройстве, для учёта устройств используется обязательный HWID. [Данные и настройки](docs/privacy.md).
- **Оформление** — «стекло» или Material 3, двенадцать акцентов, светлая и тёмная тема.
- **Сам обновляется** — подписанные обновления с этой страницы.

<p align="center">
  <img src="screenshots/desktop-home.png" alt="NEIX на Windows" width="49%">
  <img src="screenshots/desktop-material.png" alt="NEIX в стиле Material 3" width="49%">
</p>

## Где работает

| Система | Что скачать |
|---|---|
| Windows 10/11 (x64) | `NEIX_…_x64-setup.exe` |
| Android 7+ (телефоны, планшеты, ТВ) | `NEIX_…_android_universal.apk` |
| Linux (x64) | `.deb`, `.rpm` или `.AppImage` |
| macOS 13+ (Apple Silicon и Intel) | `.dmg` или [одной командой в Терминале](#macos) |

Все файлы — на странице [релизов](https://github.com/dizzzable/neix/releases). Сборки подписаны; NEIX
обновляется сам и принимает только обновления, подписанные нашим ключом.

## macOS

Сборки для Mac подписаны без платного сертификата Apple, поэтому dmg, скачанный в браузере, при
первом запуске macOS останавливает: «Не удалось проверить, что NEIX не содержит вредоносного ПО».
Проще всего поставить NEIX одной командой в Терминале:

```sh
curl -fsSL https://raw.githubusercontent.com/dizzzable/neix/main/install-macos.sh | bash
```

[Скрипт](install-macos.sh) берёт с этой страницы последний выпуск для вашего Mac (Apple Silicon
или Intel), сверяет SHA-256 архива (по `SHA256SUMS` выпуска или по контрольной сумме, которую
публикует GitHub) и при несовпадении ничего не ставит, закрывает запущенный NEIX, кладёт его в
«Программы» (пароль администратора спросит, только если без него туда не записать) и открывает.
Файлы, скачанные через `curl`, macOS не помечает карантином — предупреждения не будет. Нужная
версия: `… | bash -s -- 0.5.7`. Дальше NEIX обновляется сам.

Или dmg вручную: перетащить NEIX в «Программы», попробовать открыть, затем «Системные настройки» →
«Конфиденциальность и безопасность» → внизу «Всё равно открыть». То же в Терминале:
`xattr -dr com.apple.quarantine /Applications/NEIX.app`.

## Логотип и иконки

Знак NEIX, надпись и все 27 иконок приложения в SVG — в папке [brand/](brand/), там же
правила: использовать можно, чтобы указать на NEIX (обзоры, инструкции, «Подключайтесь через
NEIX» у провайдера), но не как логотип своего продукта.

## Лицензия

NEIX бесплатен; исходный код приложения закрыт. Условия — в
[LICENSE.md](LICENSE.md). NEIX построен на открытых компонентах, их список и лицензии — в приложении:
**О NEIX → Лицензии сторонних компонентов**. Ядро — наш форк [Xray-core](https://github.com/XTLS/Xray-core)
(MPL-2.0); его исходники с нашими изменениями приложены к каждому релизу (`xray-core-src-….tar.gz`).

---

<details>
<summary><b>English</b></summary>

**NEIX** is a free VPN client built on the Xray core for Windows, Android, Linux and macOS. Add your
provider's subscription and one tap protects the whole device — TUN for every app, system proxy,
split tunneling, rule-based routing, kill switch, automatic server choice, signed self-updates. No
ads, no sign-up, no servers of ours: NEIX is only a client.
[Download the latest release](https://github.com/dizzzable/neix/releases/latest). Free of charge; the
application's source is closed ([LICENSE.md](LICENSE.md)). The engine is our fork of
Xray-core (MPL-2.0); its source ships with every release (`xray-core-src-….tar.gz`).
The NEIX mark, wordmark and all 27 app icons are in [brand/](brand/) as SVG, with the rules for
using them (to refer to NEIX, not as your own product's logo).

**macOS.** The Mac builds are not signed with a paid Apple certificate, so a dmg downloaded in a
browser is stopped on first launch ("Apple could not verify NEIX is free of malware"). Install
with one Terminal command instead:

```sh
curl -fsSL https://raw.githubusercontent.com/dizzzable/neix/main/install-macos.sh | bash
```

[The script](install-macos.sh) takes the latest release for your Mac (Apple Silicon or Intel),
checks the archive's SHA-256 (against the release's `SHA256SUMS` or the checksum GitHub publishes)
and installs nothing on a mismatch, quits a running NEIX, puts it into Applications (asking for
the administrator password only if it cannot write there otherwise) and opens it. macOS does not
quarantine files fetched with `curl`, so there is no warning. A given version:
`… | bash -s -- 0.5.7`. NEIX updates itself from then on. Or install the dmg by hand: drag NEIX
to Applications, try to open it, then System Settings → Privacy & Security → "Open Anyway" — or
run `xattr -dr com.apple.quarantine /Applications/NEIX.app`.

</details>
