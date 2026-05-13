README.md

# Attendance API 

Ett REST API för att hantera studentnärvaro byggt med Node.js, Express, TypeScript och MariaDB.

## Projektbeskrivning

Ett backend-system för att registrera och hantera studentnärvaro på lektioner. Systemet tillåter:
- Registrering av studenter och lektioner
- Närvarotagning med olika statusar (närvarande, frånvarande, sen, ursäktad)
- Statistik och analys av närvaro per student, lektion eller klass
- RESTful API med JSON-format


### Förutsättningar
- Node.js (v18 eller senare)
- MySQL/MariaDB
- npm eller yarn

### Steg 1: Klona/Ladda ner projektet

```bash
cd /din/projekt/mapp
```

### Steg 2: Installera dependencies

```bash
npm install
```

### Steg 3: Skapa databasen

```bash
# Logga in i MySQL/MariaDB
mysql -u root -p

# Skapa databasen
CREATE DATABASE attendance_db;
USE attendance_db;

# Kör SQL-skript för tabeller (se database-schema nedan)
```

### Steg 4: Konfigurera miljövariabler

Skapa en `.env` fil i projektets rot:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ditt_lösenord
DB_NAME=attendance_db
DB_PORT=3306

# Server Configuration
PORT=3000
NODE_ENV=development
```


### Steg 5: Starta servern

**Utvecklingsläge (med auto-reload):**
```bash
npm run dev
```

**Produktion:**
```bash
npm run build
npm start
```

Servern körs nu på: `http://localhost:3000` 🚀

## 📡 API Endpoints

### Root & Health
- `GET /` - API information
- `GET /health` - Hälsokontroll (database status)

### Students
- `GET /api/students` - Hämta alla studenter
- `GET /api/students/:id` - Hämta en specifik student
- `GET /api/students/class/:className` - Hämta studenter från en klass

### Lessons
- `GET /api/lessons` - Hämta alla lektioner
- `GET /api/lessons/:id` - Hämta en specifik lektion

### Attendance
- `GET /api/attendance` - Hämta all närvaro (med JOINs - studentnamn & ämne)
- `GET /api/attendance/student/:studentId` - Närvaro för en student
- `GET /api/attendance/lesson/:lessonId` - Närvaro för en lektion

### Statistics (VG-krav)
- `GET /api/stats/student/:studentId` - Närvarostatistik för student
- `GET /api/stats/lesson/:lessonId` - Närvarostatistik för lektion
- `GET /api/stats/class/:className` - Närvarostatistik för klass

### Exempel Response

**GET /api/students/1**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "firstName": "Emma",
    "lastName": "Andersson",
    "email": "emma.andersson@school.se",
    "className": "TE22A",
    "createdAt": "2026-05-06T10:30:00.000Z",
    "updatedAt": "2026-05-06T10:30:00.000Z"
  }
}
```

**GET /api/stats/student/1**
```json
{
  "success": true,
  "data": {
    "totalLessons": 10,
    "presentCount": 8,
    "absentCount": 1,
    "lateCount": 1,
    "excusedCount": 0,
    "attendanceRate": 80.00
  }
}
```


## 📁 Projektstruktur
attendance-api/
├── src/
│   ├── config/
│   │   └── database.ts          # Databaskoppling med connection pool
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── models/
│   │   ├── studentModel.ts      # Databasåtkomst för studenter
│   │   ├── lessonModel.ts       # Databasåtkomst för lektioner
│   │   └── attendanceModel.ts   # Databasåtkomst för närvaro (med JOINs)
│   ├── controllers/             # (Kommer att skapas)
│   ├── routes/                  # (Kommer att skapas)
│   ├── middleware/              # (Kommer att skapas)
│   ├── utils/                   # (Kommer att skapas)
│   └── server.ts                # Huvudservern med Express
├── dist/                        # Kompilerad JavaScript (skapas vid build)
├── .env                         # Miljövariabler (GIT-IGNORERAS!)
├── .env.example                 # Mall för miljövariabler
├── .gitignore                   # Git ignore-fil
├── package.json                 # NPM dependencies och scripts
├── tsconfig.json                # TypeScript konfiguration
├── seed_data.sql                # Testdata för databasen
└── README.md                    # Denna fil


## Funktionalitet (Projektkrav)

- Server körs utan error
- async/await pattern konsekvent genom hela applikationen
- Fungerande databaskoppling med mysql2 (Promise API)
- Få ut all data från databasen (GET /api/students, /api/lessons, /api/attendance)
- Få fram en delmängd av data (GET /api/students/:id, /api/students/class/:className)
- Få ut meta-data från databasen (COUNT, statistik)
- Felhantering i alla endpoints



## 🔐 Säkerhet

- **SQL Injection-skydd** - Alla queries använder prepared statements med placeholders (`?`)
- **Miljövariabler** - Känslig data i .env (git-ignorerad)
- **CORS** - Konfigurerat för att hantera cross-origin requests
- **Input validering** - TypeScript typer och parsing

## Designbeslut

### Separation of Concerns
- **Models** - Databaslogik isolerad från business logic
- **Types** - Centraliserade TypeScript-definitioner
- **Config** - Databaskonfiguration separerad

### DRY (Don't Repeat Yourself)
- Återanvändbara modeller 
- Konsistent felhantering
- Shared database connection pool

### Modern Patterns
- **ESM modules** (import/export)
- **async/await** 
- **Prepared statements** för säkerhet
- **Connection pooling** för performance

## 🧪 Testning

Testa API:et med:
- **Webbläsare** - För GET-requests
- **Postman** - För alla HTTP-metoder
- **curl** - Kommandoradsverktyg
- **Thunder Client** (VS Code extension)

Exempel med curl:
```bash
# Hämta alla studenter
curl http://localhost:3000/api/students

# Hämta statistik för student 1
curl http://localhost:3000/api/stats/student/1
```

## 👨‍💻 Utvecklare

YabTec

## 📚 Resurser

- [Express dokumentation](https://expressjs.com/)
- [TypeScript dokumentation](https://www.typescriptlang.org/)
- [mysql2 dokumentation](https://github.com/sidorares/node-mysql2)
- [Node.js dokumentation](https://nodejs.org/)





