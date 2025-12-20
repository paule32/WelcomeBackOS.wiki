# RFC 959 – File Transfer Protocol (FTP)
## Deutsche Übersetzung mit Randnotizen
*(inoffizielle Übersetzung – Original: RFC 959, Public Domain)*

---

## Hinweise zur Übersetzung
- **Deutsche Terminologie** wird verwendet, der **englische Fachbegriff** steht jeweils in Klammern.
- Randnotizen sind als > **Hinweis:** markiert.
- Diese Übersetzung dient der **Implementierung und dem Verständnis**, nicht als normative Referenz.

---

## 1. Einführung (Introduction)
Das File Transfer Protocol (FTP) ist ein Standard-Netzwerkprotokoll, das für die Übertragung von Dateien zwischen einem Client und einem Server über ein TCP/IP-Netzwerk entwickelt wurde.

> **Hinweis:** FTP trennt **Steuerverbindung (control connection)** und **Datenverbindung (data connection)**, was für Firewalls relevant ist.

---

## 2. Überblick (Overview)
FTP arbeitet nach einem Client-Server-Modell. Der Benutzer stellt eine Steuerverbindung zum Server her und authentifiziert sich. Dateioperationen erfolgen über separate Datenverbindungen.

- Steuerverbindung: TCP Port 21
- Datenverbindung: TCP Port 20 oder dynamisch (PASV)

---

## 3. Datenübertragung (Data Transfer)
Die Datenübertragung erfolgt unabhängig von der Steuerverbindung.

### 3.1 Datenrepräsentation (Data Representation)
- ASCII
- EBCDIC
- Image (Binärmodus)

### 3.2 Datenstruktur (Data Structure)
- File
- Record
- Page

> **Hinweis:** In der Praxis wird fast ausschließlich **Image/Binary** verwendet.

---

## 4. Übertragungsmodi (Transmission Modes)
- Stream Mode
- Block Mode
- Compressed Mode

---

## 5. Steuerverbindung (Control Connection)
Die Steuerverbindung bleibt während der gesamten Sitzung bestehen und überträgt FTP-Kommandos und Antworten.

Antworten bestehen aus **dreistelligen Codes** und optionalem Text.

Beispiel:
```
220 Service ready
```

---

## 6. FTP-Kommandos (FTP Commands)

### 6.1 Zugriffskontrolle (Access Control)
- USER – Benutzername
- PASS – Passwort
- ACCT – Account

### 6.2 Verzeichnisoperationen (Directory Commands)
- CWD – Change Working Directory
- PWD – Print Working Directory
- MKD – Make Directory
- RMD – Remove Directory

### 6.3 Dateioperationen (File Commands)
- RETR – Datei herunterladen (retrieve)
- STOR – Datei hochladen (store)
- DELE – Datei löschen (delete)
- RNFR / RNTO – Datei umbenennen

### 6.4 Verbindungssteuerung
- PORT – Aktiver Modus
- PASV – Passiver Modus
- TYPE – Übertragungstyp

---

## 7. Antwortcodes (Reply Codes)

### Klassen:
- 1xx – Positive vorläufige Antwort
- 2xx – Positive Abschlussantwort
- 3xx – Positive Zwischenantwort
- 4xx – Temporärer Fehler
- 5xx – Permanenter Fehler

Beispiel:
- 226 Closing data connection
- 550 File unavailable

---

## 8. Zustandsdiagramm (State Diagram)
FTP definiert klar getrennte Zustände für:
- Nicht verbunden
- Verbunden
- Authentifiziert
- Übertragung aktiv

> **Hinweis:** Fehlerhafte Zustandsübergänge müssen sauber behandelt werden.

---

## 9. Fehlerbehandlung (Error Handling)
Der Client muss alle Antwortcodes auswerten und entsprechend reagieren.

---

## 10. Sicherheitshinweise (Security Considerations)
FTP überträgt **Benutzernamen und Passwörter im Klartext**.

> **Hinweis:** Für moderne Systeme wird **FTPS** oder **SFTP (nicht FTP!)** empfohlen.

---

## 11. Zusammenfassung (Summary)
RFC 959 definiert ein flexibles, aber aus heutiger Sicht unsicheres Protokoll. Für Betriebssysteme, Emulatoren oder Lernprojekte ist FTP weiterhin relevant.

---

## Quellen
- RFC 959 – File Transfer Protocol
- Internet Engineering Task Force (IETF)

---
*(Ende der deutschen Übersetzung von RFC 959)*
