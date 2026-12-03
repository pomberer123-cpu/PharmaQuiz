PHARMAQUIZ LIVE
1. Node.js (Version 18 oder neuer) auf einem Computer installieren.
2. ZIP entpacken, Terminal im Ordner öffnen, node server.js ausführen.
3. Am Lehrercomputer http://localhost:3000 öffnen. Raum erstellen.
4. Schüler müssen im selben Netzwerk sein und http://IP-DES-LEHRERCOMPUTERS:3000 öffnen. Die lokale IP findet man unter Windows mit ipconfig, unter macOS in den Netzwerkeinstellungen. Firewall muss Port 3000 erlauben; Schul-WLAN kann Gerätekommunikation blockieren.
5. Alternativ auf einem Node.js-Hostingdienst bereitstellen (Startbefehl node server.js). Dann öffentliche URL teilen. Kein Hosting ist enthalten.
Räume und Ergebnisse liegen nur im Arbeitsspeicher; Neustart des Servers löscht sie. Keine Konten, keine dauerhafte Speicherung. Für private Unterrichtsrunden gedacht, nicht für ungeschützten öffentlichen Dauerbetrieb. Namen können Pseudonyme sein. Einzelspielermodus: solo.html direkt öffnen.

Version 2.1: Freiwillige Profilbilder beim Beitritt (128 x 128 Pixel, JPEG). Die Spielleitung kann Bilder in Lobby und Rangliste entfernen. Bilder werden nur im RAM gehalten; ein Serverneustart löscht sie. Keine Fotos ohne Zustimmung hochladen. Für alle Teilnehmer im Raum sichtbar.

Version 2.2: 45 Live-Fragen, je 15 pro Schwierigkeitsgrad. Host wählt Schwierigkeit und Anzahl vor Raumerstellung. Gemischt erlaubt bis zu 45 Fragen. Zufällige Auswahl ohne Wiederholung. Einzelspieler unverändert.

Version 2.3: Auflösung → Scoreboard → nächste Frage. Finale mit animiertem Podest, Konfetti und synthetischer Fanfare (Host, falls Browser Audio erlaubt). Vollbild browserabhängig. Bei Gleichstand bleibt die Reihenfolge der Beitritte maßgeblich.
