# Privacy policy / Политика конфиденциальности

You can use NEIX without creating a NEIX account. Connection history, settings and keys are stored encrypted on your device. Network operations disclose your connection address to the destination. A provider may require its own account. The provider and NEIX services have different roles.

## Device and service data

* NEIX generates a random device identifier (HWID) for device counting and subscription limits. It is required for subscription requests. The subscription server receives the requested link, HWID, installation marker, platform, OS version, device model and User-Agent. Restoring a backup with subscriptions on an empty installation can transfer the HWID. The local installation marker is separate.
* A Premium check can send the subscription domain, HWID, installation marker, client version and platform to the NEIX API (api.neix.cc) or the provider's configured panel. The check uses the domain rather than the full subscription URL. Loading provider artwork, notices, routing profiles or geodata can also contact their publishers. A remote routing profile may be refreshed on an interval you approve.
* General NEIX notices are fetched even without subscriptions. Allowing test notices adds a derived device identifier. Optional presence updates tell the panel whether the client or the provider's VPN is active. Support feedback and Connect permissions are separate. A linked cabinet can receive sign-in confirmations and inbox receipts. Revoke the binding in Connect.
* Android provider notifications depend on system permission and the selected provider. Registration uses device and installation identifiers, the domain, a delivery token and channel details. Google Firebase, a UnifiedPush distributor or the visible NEIX Direct service may deliver the signal. NEIX fetches the message separately and may send delivery, opening and action receipts. You can disable the notification category in Android settings. Personal Connect alerts require separate permission.
* When you choose WebDAV, the selected storage service receives the login credentials and an encrypted backup. Use HTTPS. HTTP does not protect the login credentials. You decide whether to share a support report. Review it before sending, especially if you included detailed logs.

Optional UDP diagnostics contact public STUN or DNS servers.

## Other connections and checks

| Where | When | What is sent |
|---|---|---|
| The VPN servers and subscription addresses **you** add | when you connect, ping servers or refresh subscriptions (and on the refresh interval you set) | what the protocol needs; for subscriptions an HTTP request with NEIX's User-Agent (or the one you set) and the device headers subscription panels count devices by (a random device ID made by NEIX, the OS and model) |
| `api.github.com`, `github.com` (this project's releases) | twice a day while “Check for updates automatically” is on (you can turn it off); the download only when you press “Update” | an ordinary HTTPS request with `NEIX/<version>` as User-Agent |
| `github.com`, `cdn.jsdelivr.net` (the roscomvpn and runetfreedom geo databases) | when routing needs them and when they are out of date | an ordinary HTTPS request |
| `www.gstatic.com/generate_204` (or the address you set) | while connected, through the VPN: whether traffic passes | an empty request |
| `1.1.1.1`, `8.8.8.8` (DNS over HTTPS) | only when a subscription, update or geo host cannot be resolved the usual way | the host name |
| `ya.ru`, `vk.com`, `www.gosuslugi.ru`, `www.google.com`, `www.cloudflare.com` | only when the connection fails: whether the network lets through only approved sites (“white lists”) | ordinary HTTPS requests |
| `www.cloudflare.com/cdn-cgi/trace`, `speed.cloudflare.com` | IP checks, diagnostics, speed tests and optional WARP checks | ordinary HTTPS requests |
| Cloudflare WARP, including `api.cloudflareclient.com` | after you [accept Cloudflare's terms](https://www.cloudflare.com/application/terms/) and allow WARP in NEIX DPI, registration starts only when you choose Connect WARP. Detailed checks can reuse an existing endpoint | IP address, public key, time of acceptance and technical client details for registration, test requests, tunnel health checks and the selected services’ traffic |

You can revoke permission in experimental settings. Forgetting the device deletes its WARP key,
endpoint and WARP results from NEIX. The registration remains with Cloudflare.

---

## Данные устройства и сервисы

Для работы NEIX не требуется учётная запись NEIX. Провайдер может требовать свой аккаунт. Ключи, история подключений и настройки хранятся на устройстве в зашифрованном виде. При сетевом обращении получатель видит адрес соединения.

* Для учёта устройств и проверки лимита подписки NEIX создаёт случайный обязательный HWID. Сервер подписки при загрузке получает запрошенную ссылку, HWID, маркер установки, платформу, версию ОС, модель устройства и User-Agent. При восстановлении копии с подписками на пустой установке может переноситься HWID. Маркер установки хранится отдельно.
* Для проверки Premium панель NEIX (api.neix.cc) или панель провайдера может получить домен подписки, HWID, маркер, версию клиента и платформу. Для проверки используется домен без полного адреса подписки. При загрузке изображений, объявлений, маршрутов и геобаз клиент также обращается к их источникам. Удалённый профиль маршрутов может обновляться отдельно по согласованному расписанию.
* Общие объявления NEIX загружаются даже без подписок. Для тестовых объявлений с вашего разрешения передаётся производный идентификатор устройства. При добровольной передаче статуса панель узнаёт об активности клиента и подключении к VPN провайдера. Обратная связь для поддержки и права Connect запрашиваются отдельно. В привязанном кабинете доступны подтверждения входа и прочтения сообщений. Отозвать привязку можно в Connect.
* Уведомления провайдера на Android зависят от системного разрешения и выбранного профиля. При регистрации передаются идентификаторы устройства и установки, домен, токен и данные канала доставки. Сигнал может доставить Google Firebase, дистрибьютор UnifiedPush или видимая служба NEIX Direct. Клиент отдельно получает сообщение и может передавать квитанции о показе, открытии и переходе. Категорию можно отключить в Android. Личные уведомления Connect требуют отдельного согласия.
* При использовании WebDAV выбранное хранилище получает данные для входа и зашифрованную резервную копию. Используйте HTTPS. При HTTP данные для входа передаются без шифрования. Вы сами решаете, кому отправить отчёт. Перед отправкой проверьте его, особенно если включили подробный журнал.

В таблице выше перечислены и другие обращения. Клиент проверяет обновления через GitHub, загружает геобазы, проверяет соединение, DNS, доступность сайтов и скорость. При включённой проверке UDP отправляются запросы STUN или DNS. Если вы приняли [условия Cloudflare](https://www.cloudflare.com/application/terms/)
и разрешили WARP в NEIX DPI, регистрация начинается только по кнопке «Подключить WARP». Подробный подбор может использовать уже готовую точку. Cloudflare
видит IP, получает открытый ключ, технические данные клиента и время согласия, проверочные
запросы и трафик выбранных сервисов через WARP. В настройках экспериментов можно отозвать
разрешение. «Забыть устройство» удаляет из NEIX ключ, адрес и результаты WARP. Регистрация
у Cloudflare сохранится.
