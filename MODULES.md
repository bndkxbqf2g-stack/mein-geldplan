# Module 01–30
Budget, Cycle, Salary, UI, Insolvenz.

- `lib/payslip.js`: Parser und Prognose-vs.-Ist-Vergleich für Bezügemitteilungen, inklusive belegtem §21-Durchschnitt und VBL-Information je Rückrechnung.
- `lib/payroll-settlement.js`: Reiner, belegbasierter Netto-Nachzahlungsabgleich je Leistungsmonat (Gesetzliches Netto minus VBL) gegen die gesamte Nachverrechnung; keine Schätzung bei fehlenden Angaben. Die Kontrollkarte trennt gezahlt und noch offen.

### `lib/salary-ui.js`
Der Import einer echten Bezügemitteilung übernimmt den sicher erkannten Überweisungsbetrag automatisch in die Lohnvormerkung für den geplanten Zahltag; die Budget-UI startet den vorhandenen idempotenten Buchungsablauf.
Verantwortlich für den Gehaltsprognose-Fluss Zeitnachweis → erkannte Zeitlohnarten → Brutto/Netto → Auszahlungsmonat. Bei November-Zeitnachweisen zeigt die Detailansicht die zusätzliche Jahressonderzahlung brutto und netto sowie den vollständigen Monatswert aus `expectedSalaryForPayoutMonth` (`history-ui.js`) an. Eine bereits belegte Gesamtüberweisung wird nicht doppelt um Bonusnetto erhöht. Ältere gespeicherte Forecast-Modelle werden aus ihren gespeicherten Zeitnachweispositionen einmalig mit den aktuellen Regeln neu aufgebaut, bevor Übersicht und Payroll-Check rendern. `salary-payslip-ui.js` ergänzt den Upload echter Bezügemitteilungen und stößt Soll-/Ist-, Rückrechnungs-, offenen Nettoabgleich sowie die kontrollierte Payroll-Lernhistorie an. §21-Tagesraten werden in `payroll-learning.js` aus passenden Ist-Rückrechnungen gewonnen und in `salary.js` als vorläufige steuerpflichtige Brutto-Schätzung verarbeitet; ohne passende Belege bleibt der Betrag unbekannt. Berechnungen bleiben in `salary.js` / `salary-net-effects.js`, PDF-Parsing in `pdf.js` / `payslip.js`.

### `lib/budget-ui.js`
Budget-, Bargeld- und Buchungs-UI; Fachlogik bleibt in Budget/Cycle/Storage.

### `lib/savings-ui.js`
UI für Sparpositionen und Sparraten.

### `lib/ui.js`
Kleine gemeinsame DOM-/Format-/Navigation-Helfer.


### `lib/fixed-costs.js` / `lib/fixed-costs-ui.js`
Kleine, getrennte Fixkostenlogik und Verwaltung. Die Lohnbuchung liest ausschließlich die gespeicherte Summe. Die UI verwendet kompakte Karten, eine dreiteilige Zusammenfassung und einklappbare einmalige Anpassungen für den nächsten Lohnzyklus.

### `lib/history-ui.js`
Übersicht, Kontoverlauf, Monatsvergleich und Abhebungsanzeige. Die Kachel „Erwartete Löhne“ fasst mehrere Leistungsmonate desselben Auszahlungsmonats als eine Nettozahlung zusammen: feste Nettobasis einmalig, variable Nettoeffekte addiert und belegte offene Nachzahlungen einmalig in den nächsten noch nicht abgerechneten Monat übernommen. Keine eigene Steuer-/Tarifberechnung.

### `lib/maintenance-ui.js`
Backup/Restore, Service-Worker-Registrierung und Updateprüfung.
## Step 16
- `tests/simulation.test.js`: kompletter Monatszyklus als Integrations-/Simulationstest
- `lib/cycle.js`: `isWithdrawalDay()` kennzeichnet reguläre Wochenabschnitte; Bargeldabhebungen sind nicht auf Sonntage beschränkt.


### Versionierung
`config/version.js` enthält die sichtbare App-Version. Die Version wird in der Kopfzeile angezeigt. Ein Test stellt sicher, dass HTML- und Service-Worker-Version dazu passen.

### Zyklusaktivierung
Der aktive Budgetzyklus wird in `budget-ui.js` aus der letzten tatsächlichen `salary`-Transaktion abgeleitet. `cycle.js` liefert weiterhin reine Datums-/Abschnittsberechnungen und startet selbst keinen produktiven Zyklus.

- `lib/cycle.js`: enthält ab v0.20.0 den vollständigen landesweiten bayerischen Feiertagskalender für die Lohntermin-Berechnung.

- `lib/pdf.js` (v0.21.1): rekonstruiert PDF-Zeilen anhand der PDF.js-Koordinaten, erkennt eindeutige Zeiträume und extrahiert Stunden nur aus sicheren/prüfbaren Mustern.

### `lib/statistics.js`
Reine Statistikfunktionen für Monatswerte, Transaktionssummen und Sparentwicklung. Keine DOM- oder Storage-Abhängigkeit.

- `lib/theme-ui.js` – Theme-Modus (System/Hell/Dunkel), Meta-Theme-Color und Header-Schalter.

- `lib/storage.js`: Schema-7-Migration, defensive Normalisierung und Datumsvalidierung; speichert Budget, Prognosen, Bezügemitteilungen und Payroll-Lernhistorie lokal.
- `lib/maintenance-ui.js`: Backup v7 inklusive Payroll-Lernhistorie, Validierung und rückrollbarer Restore.
- `lib/payroll-learning.js`: kontrollierter Soll-/Ist-Lernabgleich. Komponenten aus aktueller Abrechnung und passenden späteren Rückrechnungen werden zusammengeführt; Beobachtungen erhöhen die Vertrauensstufe. Tarif-, Steuer-, SV- und Pfändungsregeln werden nicht automatisch überschrieben.
- `lib/payroll-learning-calibration.js`: leitet aus sauberen, brutto-stimmigen Soll-/Ist-Monaten eine konservative Netto-Auszahlungskalibrierung ab. Erst ab zwei stabilen Beobachtungen wird sie auf zukünftige Prognosen angewandt; Monate mit Rückrechnung, Brutto- oder Komponentenfehlern werden ausgeschlossen.


### `lib/payroll-control.js` / `lib/payroll-control-ui.js`
Periodenbezogene Gehaltskontrolle. Verknüpft gespeicherte Zeitnachweis-Prognosen mit tatsächlichen Bezügemitteilungen und späteren Rückrechnungsperioden. Offene Ansprüche bleiben dem ursprünglichen Abrechnungsmonat zugeordnet. Keine Budgetwirkung.
