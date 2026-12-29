# BahnRecht — Fahrgastrechte leicht gemacht

> **Dein Geld. Dein Recht. In 60 Sekunden.**

BahnRecht hilft Bahnreisenden in Deutschland dabei, ihre gesetzlichen Fahrgastrechte geltend zu machen. Verspätungen erfassen, Anschreiben generieren, Geld zurückholen — kostenlos, offline und ohne Registrierung.

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Unterst%C3%BCtzen-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/tn3dobjekte)

---

## 🚀 App starten

**👉 [bahnrecht.html öffnen](https://tn3d-objekte.github.io/Bahnrecht/bahnrecht.html)**

---

## Als App installieren

### Android
1. Link oben in **Chrome** öffnen
2. Unten erscheint **„Zum Startbildschirm hinzufügen"**
3. Tippen → Fertig ✅

### iPhone / iPad
1. Link oben in **Safari** öffnen
2. Teilen-Button tippen (Viereck mit Pfeil)
3. **„Zum Home-Bildschirm"** wählen → Hinzufügen ✅

---

## Was BahnRecht kann

- 📸 Screenshot aus der DB Navigator App hochladen — OCR erkennt Verspätung automatisch
- ✨ Optional: Screenshot-Auslesen (auf Wunsch mit direktem Speichern im Verlauf) und E-Mail-Entwurf per Claude oder ChatGPT (eigener API-Schlüssel, standardmäßig aus)
- 📋 Alle Tickettypen: D-Ticket, Zeitkarte, Einzelticket
- 📄 Fertiges Anschreiben mit gesetzlicher Grundlage generieren
- 📊 Sammelantrag für mehrere Fälle und mehrere Monate mit Übersichtstabelle
- 💾 Verlauf mit Statustracking (Ausstehend → Beantragt → Erstattet)
- 🔒 Einträge nur lokal gespeichert — kein Konto, keine Cloud, kein Tracking
- 🔄 Auto-Update abschaltbar (Profil → App-Updates)

---

## Dein gesetzlicher Anspruch

| Verspätung | Erstattung |
|---|---|
| ≥ 60 Minuten | 25 % des Fahrpreises |
| ≥ 120 Minuten | 50 % des Fahrpreises |
| Zugausfall | 100 % |
| D-Ticket 1. Kl. | 2,25 € je Fall (max. 378 €/Jahr in BW) |
| D-Ticket 2. Kl. | 1,50 € je Fall (max. 189 €/Jahr) |

Gesetzliche Grundlage: Art. 19 Fahrgastrechte-VO (EU) 2021/782 (Entschädigung), Art. 18 (Erstattung) · § 11 EVO

---

## Datenschutz

Deine Einträge, Profildaten und Screenshots werden nur auf deinem Gerät gespeichert (localStorage) und an keinen Server geschickt. Es gibt kein Konto und kein Tracking. Die Texterkennung läuft lokal im Browser. Ausnahme: der freiwillige KI-Assistent (siehe unten).

Technisch bedingt baut die App aber Verbindungen auf, bei denen deine IP-Adresse an den jeweiligen Anbieter geht:

- **GitHub Pages** (Hosting) — bei jedem Start mit Internet
- **unpkg.com** — Bibliothek pdf-lib fürs DB-Formular, bei jedem Start
- **cdn.jsdelivr.net** — Texterkennung (Tesseract.js + Sprachdaten), nur bei Nutzung
- **api.anthropic.com / api.openai.com** — nur mit eingeschaltetem KI-Assistenten: Screenshots und wenige Angaben für den E-Mail-Entwurf; Name, Adresse und IBAN aus dem Profil werden nicht gesendet

Auto-Update: Standardmäßig lädt die App beim Start die aktuelle Version von GitHub. Unter Profil → App-Updates lässt sich das abschalten; dann startet sie aus der gespeicherten Kopie und aktualisiert nur auf Knopfdruck.

---

## ☕ Unterstützen

BahnRecht ist und bleibt kostenlos. Wenn dir die App gefällt und du die Weiterentwicklung unterstützen möchtest, freue ich mich über einen Kaffee:

[![Buy Me A Coffee](https://www.buymeacoffee.com/assets/img/custom_images/yellow_img.png)](https://www.buymeacoffee.com/tn3dobjekte)

---

## Lizenz

**Creative Commons BY-NC-ND 4.0**

Copyright © 2026 TN 3D-OBJEKTE — BahnRecht

✅ Kostenlose Nutzung erlaubt · ✅ Teilen erlaubt · ✅ Presse erlaubt  
❌ Kein kommerzieller Einsatz · ❌ Keine Modifikationen · ❌ Keine Umbenennung

„BahnRecht" und das BR-Logo sind urheberrechtlich geschützt.

Kontakt & Lizenzanfragen: [github.com/TN3D-Objekte](https://github.com/TN3D-Objekte)

[Vollständiger Lizenztext (CC BY-NC-ND 4.0)](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.de)
