# Privacy policy / Политика конфиденциальности

You can use NEIX without creating a NEIX account. Connection history, settings and keys are stored encrypted on your device. Network operations disclose your connection address to the destination. A provider may require its own account. The provider and NEIX services have different roles.

## Device and service data

* NEIX generates a random device identifier (HWID) for device counting and subscription limits. It is required for subscription requests. The subscription server receives the requested link, HWID, installation marker, platform, OS version, device model and User-Agent. Restoring a backup with subscriptions on an empty installation can transfer the HWID. The local installation marker is separate.
* A Premium check can send the subscription domain, HWID, installation marker, client version and platform to the NEIX API (api.neix.cc) or the provider's configured panel. The check uses the domain rather than the full subscription URL. Loading provider artwork, notices, routing profiles or geodata can also contact their publishers. A remote routing profile may be refreshed on an interval you approve.
* General NEIX notices are fetched even without subscriptions. Allowing test notices adds a derived device identifier. Optional presence updates tell the panel whether the client or the provider's VPN is active. Support feedback and Connect permissions are separate. A linked cabinet can receive sign-in confirmations and inbox receipts. Revoke the binding in Connect.
* If you enable both presence and quality reporting, NEIX can send a connection result for the selected Premium subscription to `api.neix.cc/v1/quality` at most once per server per hour. This includes a temporary token, the server’s index in the provider’s catalog, network type, protocol, result, connection time, available latency and whether this was a reconnection. NEIX can associate the token with the installation. Quality records use a daily identifier specific to the domain and server and are kept for about 14 days. Provider reports include only groups with at least five devices in one UTC day for the same server, network type, protocol and configuration version. Providers can use these results to adjust automatic selection and temporarily hide unavailable servers.
* If you send diagnostics to your provider, the report can include your message, subscription domain, platform, app version, network type, error category, recent success time, profile and check results. If you also link the report to this device, NEIX verifies the installation marker and proof. Support can see its local device ID and up to five recent connection attempts for this subscription. Separate one-time configuration feedback includes the HWID, domain, configuration revision and connection result.
* Android provider notifications depend on system permission and the selected provider. Registration uses device and installation identifiers, the domain, a delivery token and channel details. Google Firebase, a UnifiedPush distributor or the visible NEIX Direct service may deliver the signal. NEIX fetches the message separately and may send delivery, opening and action receipts. You can disable the notification category in Android settings. Personal Connect alerts require separate permission.
* When you choose WebDAV, the selected storage service receives the login credentials and an encrypted backup. Use HTTPS. HTTP does not protect the login credentials. You decide whether to share a support report. Review it before sending, especially if you included detailed logs.

Optional UDP diagnostics contact public STUN or DNS servers. During a manual server check in Auto mode, a successful HTTP check can trigger an additional DNS request for `example.com` through the tested server to `1.1.1.1` on UDP port 53. This timing check runs independently of the optional UDP diagnostic.

If you enable external routing lists, NEIX fetches the lists from their sources on request or on the schedule you set. When checking or installing updates, NEIX can request the signed rollout policy from `api.neix.cc/v1/update-policy`. The request contains no HWID or installation marker. NEIX determines the update group on your device.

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
* Если включены и передача статуса, и отчёты о качестве, NEIX может отправлять результат подключения для выбранной Premium-подписки на `api.neix.cc/v1/quality` не чаще раза в час для каждого сервера. Передаются временный токен, номер сервера в каталоге провайдера, тип сети, протокол, результат, время подключения, доступный замер задержки и признак переподключения. NEIX может сопоставить токен с установкой. Для учёта качества используется отдельный идентификатор на каждый день, домен и сервер. Записи хранятся около 14 дней. В отчёт провайдера попадают группы от пяти устройств за сутки по UTC при совпадении сервера, типа сети, протокола и версии конфигурации. Провайдер может использовать результаты для автоматического выбора сервера и временного скрытия недоступных серверов.
* Если вы отправляете диагностику провайдеру, в отчёт могут войти ваше сообщение, домен подписки, платформа, версия приложения, тип сети, категория ошибки, время последнего успешного подключения, профиль и результаты проверок. Если дополнительно привязать отчёт к устройству, NEIX сверит маркер установки и подтверждение. Поддержка увидит идентификатор устройства в своём кабинете и до пяти последних попыток подключения по этой подписке. Отдельный разовый отзыв о конфигурации содержит HWID, домен, версию конфигурации и результат подключения.
* Уведомления провайдера на Android зависят от системного разрешения и выбранного профиля. При регистрации передаются идентификаторы устройства и установки, домен, токен и данные канала доставки. Сигнал может доставить Google Firebase, дистрибьютор UnifiedPush или видимая служба NEIX Direct. Клиент отдельно получает сообщение и может передавать квитанции о показе, открытии и переходе. Категорию можно отключить в Android. Личные уведомления Connect требуют отдельного согласия.
* При использовании WebDAV выбранное хранилище получает данные для входа и зашифрованную резервную копию. Используйте HTTPS. При HTTP данные для входа передаются без шифрования. Вы сами решаете, кому отправить отчёт. Перед отправкой проверьте его, особенно если включили подробный журнал.

При ручной проверке серверов в режиме «Авто» после успешной HTTP-проверки клиент может дополнительно запросить DNS-запись `example.com` через проверяемый сервер у `1.1.1.1` по UDP на порту 53. Этот замер работает независимо от отдельной настройки проверки UDP.

Внешние списки маршрутизации загружаются с подключённых вами источников вручную или по заданному расписанию. При проверке или установке обновлений NEIX может запросить подписанные правила выдачи на `api.neix.cc/v1/update-policy`. В этом запросе нет HWID и маркера установки. Приложение определяет группу обновления на устройстве.

В таблице выше перечислены и другие обращения. Клиент проверяет обновления через GitHub, загружает геобазы, проверяет соединение, DNS, доступность сайтов и скорость. При включённой проверке UDP отправляются запросы STUN или DNS. Если вы приняли [условия Cloudflare](https://www.cloudflare.com/application/terms/)
и разрешили WARP в NEIX DPI, регистрация начинается только по кнопке «Подключить WARP». Подробный подбор может использовать уже готовую точку. Cloudflare
видит IP, получает открытый ключ, технические данные клиента и время согласия, проверочные
запросы и трафик выбранных сервисов через WARP. В настройках экспериментов можно отозвать
разрешение. «Забыть устройство» удаляет из NEIX ключ, адрес и результаты WARP. Регистрация
у Cloudflare сохранится.
