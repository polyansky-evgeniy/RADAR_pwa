window.RADAR_V1_DATA = {
  "schema": "v1.1",
  "generated_at": "2026-12-21T09:25:03Z",
  "processed": 25,
  "kept": 2,
  "dropped": 23,
  "kept_messages": 2,
  "deduped": 0,
  "events": [
    {
      "id": "github_changelog-4ba1dba42140bc82",
      "event_id": "github-code-scanning-sarif-webhook",
      "source_id": "github_changelog",
      "keep": true,
      "drop_reason": null,
      "signal_type": "platform_update",
      "change_type": "new",
      "stage": "announced",
      "relevance": "systemic",
      "horizon": null,
      "confidence": null,
      "detected_at": "2026-12-21T09:23:48Z",
      "source_updated_at": "2026-12-21T08:46:08Z",
      "source_published_at": "2026-12-21T08:46:08Z",
      "geo": "GLOBAL",
      "url": "https://blog.github.com/changelog/2026-12-21-new-webhook-event-for-sarif-processing-completion/",
      "title": "GitHub добавил webhook о завершении обработки SARIF в code scanning",
      "what_changed": "GitHub выпустил в публичном превью webhook code_scanning_analysis: он отправляет событие completed после окончания обработки SARIF-загрузки, успешной или неуспешной, с URL анализа и санитизированными ошибками. Интеграциям больше не нужно опрашивать API или реагировать на отдельные алерты до завершения загрузки.",
      "source_quote": "The code_scanning_analysis webhook sends a completed event when processing ends, whether it succeeds or fails.",
      "placements": [
        {
          "topic": "digital",
          "subtopic": "ИИ и Софт",
          "severity": "yellow",
          "who_affected": "Разработчики и команды, интегрирующие GitHub code scanning и автоматизирующие обработку SARIF-отчётов",
          "what_to_do": "Настроить webhook и подписаться на событие code_scanning_analysis, чтобы получать completed вместо опроса API",
          "safe_marker": "GitHub: webhook code_scanning_analysis для завершения SARIF (public preview)"
        }
      ]
    },
    {
      "id": "government_rus-edddafaaa3758c69",
      "event_id": "seed-import-quotas-2027",
      "source_id": "government_rus",
      "keep": true,
      "drop_reason": null,
      "signal_type": "verified",
      "change_type": "new",
      "stage": "adopted",
      "relevance": "systemic",
      "horizon": "months_1_12",
      "confidence": null,
      "detected_at": "2026-12-21T09:23:48Z",
      "source_updated_at": "2026-12-21T08:03:26Z",
      "source_published_at": "2026-12-21T08:03:26Z",
      "geo": "RU",
      "url": "https://t.me/government_rus/35022",
      "title": "Правительство установило квоты на ввоз семян из недружественных стран на 2027 год",
      "what_changed": "Установлен нулевой объём ввоза семян пшеницы, ржи, ячменя, кукурузы, соевых бобов, подсолнечника, сахарной свёклы и гороха из недружественных стран. Квота на семена ярового рапса — 0,3 тыс. т, картофеля — 5 тыс. т; решение действует до конца 2027 года.",
      "source_quote": "Установлен нулевой объём для ввоза семян пшеницы, ржи, ячменя, кукурузы, соевых бобов, подсолнечника, сахарной свёклы, гороха.",
      "placements": [
        {
          "topic": "pulse",
          "subtopic": "Пульс дня • 🌍 Мировая экономика",
          "severity": "yellow",
          "who_affected": "Российские агропроизводители и импортёры семян, закупающие посевной материал в недружественных странах",
          "what_to_do": "Проверить действующие контракты и планы закупок семян на 2027 год и заранее переориентироваться на отечественных поставщиков или квоты",
          "safe_marker": "Квоты на ввоз семян из недружественных стран на 2027 год: нулевой объём по ряду культур"
        }
      ]
    }
  ]
};
