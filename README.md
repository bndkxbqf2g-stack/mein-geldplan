# Mein Geldplan

Lokale Budget-, Lohn- und Prognose-App. Alle eingegebenen Daten werden im Browser auf dem jeweiligen Gerät gespeichert.

## Wichtige Regeln

- Der nächste Lohn wird am letzten Banktag des Monats berechnet. Die Kalenderlogik berücksichtigt bundesweite Feiertage sowie die in Bayern landesweit geltenden Feiertage Heilige Drei Könige, Fronleichnam und Allerheiligen.
- Beim Buchen eines Lohns beginnt ein neuer Lohnzyklus. Die verwalteten Fixkosten werden innerhalb desselben Zyklus nur einmal automatisch abgezogen.
- Bargeld kann jederzeit abgehoben werden. Die Abhebung bleibt ein Giro-zu-Bargeld-Transfer und wird nicht als Verbrauch gezählt. Nach einer Abhebung im laufenden Lohnzyklus wird der kommende Sonntag (oder der frühere Lohntag) zum Budgetanker; dadurch aktualisieren sich Tages- und Wochensatz sofort aus dem verbleibenden Giro. Weitere Abhebungen in späteren Wochen setzen den Anker erneut auf den dann kommenden Sonntag.
- Die Pfändungsprognose verwendet die monatliche Tabelle der Pfändungsfreigrenzenbekanntmachung 2026 nach § 850c ZPO für null bis fünf Unterhaltspflichten. Sie ist nur eine Orientierung und ersetzt keine Lohnabrechnung oder Rechtsberatung.
- Zeitnachweise bleiben lokal; die PDF-Bibliothek wird erst beim PDF-Import vom CDN geladen.
- Die Gehaltsprognose wird aus dem hochgeladenen Zeitnachweis erzeugt. Feste Bezüge, Schicht-/Wechselschichtzulage und Zeitzuschläge werden getrennt ausgewiesen; der Auszahlungsmonat folgt Leistungsmonat + 2 Monate. Gespeicherte ältere Prognosen mit vorhandenem Zeitnachweis werden beim App-Start einmalig auf die aktuellen Rechenregeln aktualisiert, damit Übersicht und Gehaltskontrolle denselben Auszahlungswert verwenden.
- Die Detailprognose für den Auszahlungsmonat November zeigt das reguläre Monatsnetto und die Jahressonderzahlung brutto/netto separat; das Gesamtnetto nutzt dieselbe Monatsprojektion wie „Erwartete Löhne“. Während die Nettosonderzahlung noch berechnet wird, ist der Gesamtbetrag unbekannt (nicht bloß das reguläre Netto). Sobald eine November-Bezügemitteilung vorliegt, wird deren Gesamtüberweisung nicht um eine prognostizierte Sonderzahlung erhöht.
- „Erwartete Löhne“ zeigt je Auszahlungsmonat den gesamten voraussichtlichen Netto-Zahlungseingang: das feste Grundnetto einmalig, alle in diesem Monat fälligen Zuschläge netto sowie belegte offene Netto-Nachzahlungen aus früheren Monaten. Nicht gezahlte Zuschläge werden bis zur tatsächlichen Rückrechnung dem nächsten noch nicht abgerechneten Monat einmalig zugerechnet; eine später erkannte Rückzahlung wird nicht doppelt gezählt.
- In der Kontrollkarte werden erwartete Zuschläge, belegte Rückrechnungen netto (einschließlich einer sicheren periodischen VBL-Aufteilung) und noch offene Nettoansprüche getrennt angezeigt. Soll-Brutto aus Zeitnachweisen ist nicht identisch mit abgerechnetem Brutto einschließlich Rückrechnungen; Durchschnittsentgelte (§21 TV-L) werden nur aus passenden lokal gespeicherten Rückrechnungen je Tag gelernt; eine daraus berechnete Brutto-Schätzung bleibt sichtbar prüfpflichtig. Ohne passenden Ist-Beleg bleibt der Betrag unbeziffert. Eine fehlende VBL-Angabe führt nie zu einer erfundenen Netto-Monatsaufteilung.
- Echte Bezügemitteilungen können anschließend hochgeladen werden. Die App vergleicht Soll und Ist, berechnet offene Netto-Nachzahlungen und führt spätere Rückrechnungen dem betroffenen Prognosemonat zu. Maximal die drei neuesten Prognosen/Checks bleiben gleichzeitig sichtbar. Ein sicher erkannter positiver Überweisungsbetrag wird zugleich für den geplanten Zahltag vorgemerkt; bereits gebuchte und zurückliegende Monate werden nicht doppelt oder rückwirkend eingebucht.
- Jeder passende Soll-/Ist-Abgleich aktualisiert zusätzlich die Payroll-Lernhistorie. Spätere Rückrechnungen aus Folgemonaten werden dem ursprünglichen Zeitnachweis-/Auszahlungsmonat zugerechnet; Teilzahlungen im aktuellen Monat und spätere Rückrechnungen werden für den Komponentenabgleich zusammengeführt. Fehlende, nicht auslesbare Einzelkomponenten gelten dabei nicht als 0,00 €, sondern bleiben unbekannt. Abweichungen werden als Prüfsignal gespeichert. Feste Tarif-, Steuer-, SV- und Pfändungsregeln werden nicht still überschrieben; nach mindestens zwei sauberen, stabilen Soll-/Ist-Monaten darf die App jedoch die zukünftige Auszahlungsprognose um den beobachteten stabilen Nettofehler kalibrieren.

## Daten

Unter **Mehr** können alle lokalen Daten als JSON-Datei gesichert und später wiederhergestellt werden. Vor dem Zurücksetzen, Löschen der Home-Bildschirm-App/PWA oder einer Neuinstallation unbedingt eine Sicherung erstellen. Die Finanzdaten liegen sonst nur im lokalen Browser-/PWA-Speicher und können beim Entfernen der Installation verloren gehen.

## Version v0.18.0
Ab v0.18.0 startet ein Budgetzyklus erst mit einer tatsächlich gebuchten Lohnzahlung. Das erwartete Lohndatum allein aktiviert keinen neuen Zyklus. Die aktuelle Version steht sichtbar in der Kopfzeile hinter „Privat auf diesem Gerät“.


### v0.20.0
Die Lohntermin-Kalenderlogik berücksichtigt die landesweiten gesetzlichen Feiertage in Bayern.

### v0.21.1
Zeitnachweis-Import: positionsbasierte PDF-Zeilenrekonstruktion, sichere Stundenextraktion, Datumsbereich-Erkennung und robuste Lohncode-Prüfung. Eine echte UKW-Zeitnachweis-PDF bleibt für die abschließende Praxisvalidierung erforderlich.

### Statistik
Der Verlauf trennt echte Ausgaben, Bargeldabhebungen und Sparreservierungen. Abhebungen sind Transfers und werden nicht als Verbrauch gezählt; rückgängig gemachte Sparraten werden aus der Sparstatistik entfernt.


## Datenintegrität (v0.28.0)
Beim Start werden lokale Alt-Daten defensiv auf Schema 3 migriert. Ungültige Datumswerte werden nicht als Datum interpretiert. Backups tragen App- und Schema-Version und werden vor dem Restore validiert.


## Datenintegrität aktuell
Aktueller lokaler Datenschema-Stand: 7. Backups verwenden Sicherungsversion 7 und enthalten auch die Payroll-Lernhistorie.

- Die Fixkostenansicht zeigt reguläre Monatsfixkosten, den nächsten Lohnzyklus und einmalige Anpassungen kompakt in Karten; Einzelanpassungen sind einklappbar.

- In der Übersicht ersetzt eine vorhandene Bezügemitteilung die reine September-/Monatsprognose durch die tatsächliche Auszahlung. Zukünftige Monate können eine stabile lernende Auszahlungskalibrierung verwenden.
