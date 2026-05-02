# Examination Platform — Complete Project Documentation

## 1. Project Overview

### What is the Project?

The **Examination Platform** is a full-stack, AI-proctored online examination system built as a modern web application. It enables educational institutions, teachers, and students to conduct and attend secure online exams with real-time AI-powered proctoring (monitoring). The platform supports three distinct exam types — **MCQ (Multiple Choice Questions)**, **Subjective (Written Answers)**, and **DSA Coding Challenges** — complete with an integrated code editor, live camera/microphone surveillance, tab-switch detection, and rich analytics dashboards.

### Problem Statement

Traditional online examination systems are vulnerable to cheating and lack intelligent monitoring. There is a need for a secure, modern, and scalable platform that:
- Provides **real-time AI proctoring** during exams (camera, microphone, tab-switch tracking).
- Supports **multiple exam formats** including MCQ, subjective, and coding questions.
- Offers **rich analytics** for both teachers and students to track academic performance.
- Implements **role-based access control** so that admins (teachers) and students have separate workflows.
- Features a **classroom management system** where teachers can create classrooms, share invite codes, and manage students.

### Key Features

| Feature                          | Description                                                                                     |
|----------------------------------|-------------------------------------------------------------------------------------------------|
| **Role-Based Authentication**    | Separate login flows for Admin (Teacher) and Student with secure JWT-based sessions.            |
| **Classroom Management**         | Teachers create classrooms with auto-generated 6-character invite codes; students join via code. |
| **Multi-Format Exam Creation**   | Build MCQ, subjective, or DSA coding exams with a rich question builder interface.              |
| **AI Proctoring System**         | Live camera and microphone feed, tab-switch detection, and behavioral analytics during exams.   |
| **Integrated Code Editor**       | Monaco Editor (same editor as VS Code) embedded for DSA coding exams.                           |
| **Auto-Grading (MCQ)**           | MCQ exams are automatically graded upon submission.                                             |
| **Performance Analytics**        | Interactive charts (Area, Bar, Line) showing score trends, concept mastery, and class rankings. |
| **Exam Analytics (Admin)**       | Teachers can view class-wide score distributions, top performers, and proctoring security logs. |
| **Course Materials**             | Teachers can upload and share notes/study materials within classrooms.                          |
| **Responsive UI**                | Modern, premium UI with Shadcn/UI components, animations, and a clean light-themed design.      |

---

## 2. Technology Stack

### Frontend

| Technology          | Purpose                                                              |
|---------------------|----------------------------------------------------------------------|
| **Next.js 14**      | React-based full-stack framework with App Router (used for SSR, routing, and API routes) |
| **React 18**        | UI component library for building interactive user interfaces        |
| **TypeScript**      | Static type safety across the entire codebase                        |
| **Tailwind CSS 3**  | Utility-first CSS framework for rapid, responsive styling            |
| **Shadcn/UI**       | Pre-built accessible UI component library (Button, Card, Dialog, Tabs, Table, etc.) |
| **Radix UI**        | Headless UI primitives powering Shadcn components (Dialog, Select, Tabs, Avatar, etc.) |
| **Lucide React**    | Modern, clean SVG icon library                                       |
| **Framer Motion**   | Animation library for smooth UI transitions                          |
| **Recharts**        | Chart library for interactive data visualization (AreaChart, BarChart, LineChart) |
| **Monaco Editor**   | VS Code's code editor, embedded for DSA coding exams                 |

### Backend

| Technology          | Purpose                                                              |
|---------------------|----------------------------------------------------------------------|
| **Next.js API Routes** | Server-side RESTful API endpoints (built into the Next.js app)    |
| **NextAuth.js**     | Authentication with Credentials Provider, JWT session strategy       |
| **MongoDB**         | NoSQL database for persistent data storage                           |
| **Mongoose**        | ODM (Object Data Modeling) library for MongoDB schema management     |
| **bcryptjs**        | Password hashing for secure credential storage                       |
| **jose**            | JWT (JSON Web Token) operations for session management               |

### Dev Tools & Configuration

| Tool                | Purpose                                                              |
|---------------------|----------------------------------------------------------------------|
| **PostCSS**         | CSS transformation pipeline (powers Tailwind CSS)                    |
| **Autoprefixer**    | Automatically adds vendor prefixes for CSS compatibility             |
| **ESLint**          | Code linting and style enforcement                                   |
| **TypeScript Compiler** | Type checking across the entire application                      |

---

## 3. System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          CLIENT (Browser)                               │
│                                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Landing  │  │  Login / │  │Dashboard │  │ Exam     │  │Analytics │ │
│  │  Page    │  │ Register │  │(Admin /  │  │Interface │  │Dashboard │ │
│  │          │  │          │  │ Student) │  │(Proctored│  │(Charts)  │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐│
│  │           Shared Layout: Sidebar + Header + DashboardLayout        ││
│  └─────────────────────────────────────────────────────────────────────┘│
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐│
│  │      Proctoring Layer: Camera + Mic + Tab-Switch Detection         ││
│  └─────────────────────────────────────────────────────────────────────┘│
└──────────────────────┬──────────────────────────────────────────────────┘
                       │ HTTP (REST API Calls)
                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    NEXT.JS API ROUTES (Server-Side)                     │
│                                                                         │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────────────────┐│
│  │  /api/auth/    │  │ /api/classrooms│  │  /api/exams               ││
│  │  - [...nextauth]│ │  - POST/GET    │  │  - POST (create exam)     ││
│  │  - register    │  │  - [id]/notes  │  │  - GET  (list exams)      ││
│  └────────────────┘  │  - join        │  └────────────────────────────┘│
│                      └────────────────┘                                 │
│  ┌────────────────┐  ┌────────────────────────────────────────────────┐│
│  │/api/submissions│  │  /api/analytics                                ││
│  │ - POST (submit)│  │  - GET (student trend / class-wide / per-exam)││
│  └────────────────┘  └────────────────────────────────────────────────┘│
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐│
│  │          Authentication Middleware (NextAuth + JWT)                 ││
│  │          Database Connection Pool (Mongoose Caching)               ││
│  └─────────────────────────────────────────────────────────────────────┘│
└──────────────────────┬──────────────────────────────────────────────────┘
                       │ Mongoose ODM
                       ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       MONGODB DATABASE                                  │
│                                                                         │
│  ┌──────────┐  ┌──────────────┐  ┌──────────┐  ┌────────────────────┐ │
│  │  Users   │  │  Classrooms  │  │  Exams   │  │   Submissions      │ │
│  │          │  │              │  │          │  │  (answers +        │ │
│  │ • name   │  │ • name       │  │ • title  │  │   proctoring logs) │ │
│  │ • email  │  │ • code       │  │ • type   │  │                    │ │
│  │ • password│ │ • adminId    │  │ • classId│  │ • examId           │ │
│  │ • role   │  │ • students[] │  │ • questions│ │ • studentId        │ │
│  │(admin/   │  │ • materials[]│  │ • duration│  │ • score/maxScore   │ │
│  │ student) │  │              │  │ • startTime│ │ • proctoringLogs   │ │
│  └──────────┘  └──────────────┘  │ • endTime │  └────────────────────┘ │
│                                  └──────────┘                           │
└─────────────────────────────────────────────────────────────────────────┘
```

### Architecture Pattern

The project follows a **Monolithic Full-Stack** architecture using the **Next.js App Router**:

- **Frontend and Backend coexist** in a single Next.js application.
- **Server-side API routes** (`/app/api/...`) handle all database operations.
- **Client components** (`"use client"`) handle interactivity, state management, and proctoring.
- **Server components** (e.g., the dashboard redirect page) handle server-side logic like session validation.
- **Session management** uses JWT tokens via NextAuth, propagated through React's context (`SessionProvider`).

---

## 4. Database Schema (MongoDB Models)

### User Model
```
{
  name:      String (required)          — Full name
  email:     String (required, unique)  — Login email
  password:  String (required)          — bcrypt hashed password
  role:      Enum ['admin', 'student']  — Determines dashboard and permissions
  createdAt: Date                       — Account creation timestamp
}
```

### Classroom Model
```
{
  name:        String (required)         — Classroom name (e.g., "Advanced Mathematics")
  description: String                    — Brief overview of the class
  code:        String (required, unique) — Auto-generated 6-char hex code for student invites
  adminId:     ObjectId → User           — Reference to the teacher who created the classroom
  students:    [ObjectId → User]         — Array of enrolled student references
  materials:   [{                        — Embedded array of course material documents
    title:     String,
    content:   String,                   — Text content or URL to file
    createdAt: Date
  }]
  createdAt:   Date
}
```

### Exam Model
```
{
  title:       String (required)         — Exam title (e.g., "DSA Quiz #3")
  description: String                    — Optional exam description
  classId:     ObjectId → Classroom      — Reference to the parent classroom
  type:        Enum ['mcq', 'subjective', 'dsa'] — Determines the exam interface
  questions:   [{
    questionText: String (required),     — The question prompt
    options:      [String],              — MCQ answer options (4 options)
    correctAnswer: String,               — Correct answer for MCQ auto-grading
    testCases:    [{                     — DSA test cases
      input:          String,
      expectedOutput: String
    }],
    points:       Number (default: 1)    — Points awarded for correct answer
  }]
  duration:    Number (required)         — Exam duration in minutes
  startTime:   Date (required)           — Scheduled start time
  endTime:     Date (required)           — Scheduled end time
  isProctored: Boolean (default: true)   — Whether AI proctoring is enabled
  createdAt:   Date
}
```

### Submission Model
```
{
  examId:     ObjectId → Exam            — Reference to the exam taken
  studentId:  ObjectId → User            — Reference to the student who submitted
  answers:    [{
    questionIndex: Number,               — Index of the question answered
    answerText:    String,               — Student's answer (text, option, or code)
    isCorrect:     Boolean               — Populated after grading
  }]
  proctoringLogs: {
    tabSwitches:      Number (default: 0) — Count of tab-switch violations
    faceMissingCount: Number (default: 0) — Count of face-not-detected events
    multipleFacesCount: Number (default: 0) — Count of multiple-faces-detected events
    cameraOffCount:   Number (default: 0) — Count of camera-off events
    micOffCount:      Number (default: 0) — Count of microphone-off events
  }
  score:      Number (default: 0)        — Achieved score
  maxScore:   Number                     — Maximum possible score
  status:     Enum ['pending', 'graded'] — Grading status
  submittedAt: Date
}
```

### Entity Relationship Diagram

```
┌──────────┐       ┌──────────────┐       ┌──────────┐       ┌──────────────┐
│   User   │──1:N──│  Classroom   │──1:N──│   Exam   │──1:N──│  Submission  │
│          │       │              │       │          │       │              │
│ (admin)  │───────│ adminId      │       │ classId  │       │ examId       │
│ (student)│──M:N──│ students[]   │       │          │       │ studentId    │
└──────────┘       │ materials[]  │       │questions[]│      │ answers[]    │
                   └──────────────┘       └──────────┘       │ proctorLogs  │
                                                             └──────────────┘
```

---

## 5. Application Data Flow

### 5.1 Authentication Flow

```
User (Browser)                    API Route                      MongoDB
     │                               │                              │
     │── POST /api/auth/register ───▶│                              │
     │   {name, email, password,     │── bcrypt.hash(password) ────▶│
     │    role}                      │── User.save() ──────────────▶│ ✓ New User Created
     │◀── 201 OK ───────────────────│                              │
     │                               │                              │
     │── POST /api/auth/[...nextauth]│                              │
     │   (signIn with credentials)   │── User.findOne({email}) ───▶│
     │                               │── bcrypt.compare() ─────────│
     │                               │── Generate JWT Token ────────│
     │◀── Set Session Cookie ────────│                              │
     │                               │                              │
     │── GET /dashboard ────────────▶│                              │
     │   (Server Component)          │── getServerSession() ────────│
     │                               │── Check role ────────────────│
     │◀── Redirect to /dashboard/    │                              │
     │    admin OR /dashboard/student │                              │
```

### 5.2 Classroom Creation & Join Flow

```
ADMIN (Teacher):
     │── POST /api/classrooms ──────▶ Validates admin session
     │   {name, description}         │── crypto.randomBytes(3) → 6-char hex code
     │                               │── Classroom.save() ──────────▶ MongoDB
     │◀── 201 {classroom + code} ────│

STUDENT:
     │── POST /api/classrooms/join ──▶ Validates student session
     │   {code: "A1B2C3"}            │── Classroom.findOne({code}) ─▶ MongoDB
     │                               │── Check if already enrolled
     │                               │── classroom.students.push(studentId)
     │                               │── classroom.save() ──────────▶ MongoDB
     │◀── 200 "Joined successfully" ─│
```

### 5.3 Exam Lifecycle Flow

```
STEP 1: Teacher Creates Exam
Admin ──▶ /classroom/[id]/create-exam ──▶ POST /api/exams
         Configure: title, type (mcq/subjective/dsa), duration,
         schedule window, questions (with options/test cases)
         ──▶ Exam saved to MongoDB

STEP 2: Student Takes Exam
Student ──▶ /exam/[id] ──▶ Fetch exam data
         │
         ├── Initialize Proctoring:
         │   ├── Request camera + microphone access (getUserMedia API)
         │   ├── Display live video feed in sidebar
         │   ├── Attach visibilitychange event listener (tab-switch detection)
         │   └── Start countdown timer (exam.duration * 60 seconds)
         │
         ├── Answer Questions:
         │   ├── MCQ: Click option buttons → store selected answer
         │   ├── Subjective: Type in textarea → store answer text
         │   └── DSA: Write code in Monaco Editor → store code string
         │
         ├── Navigation:
         │   ├── Question map sidebar (click to jump to any question)
         │   ├── Previous / Next question buttons
         │   └── Progress bar shows completion percentage
         │
         └── Submit:
             ├── Manual: Click "Finish Assessment" button
             └── Auto: Timer hits 0 → automatic submission
                  │
                  ▼
             POST /api/submissions
             {examId, answers[], proctoringLogs{tabSwitches}}
                  │
                  ├── If MCQ: Auto-grade by comparing answers to correctAnswer
                  ├── Calculate score and maxScore
                  ├── Set status to "graded" (MCQ) or "pending" (subjective/DSA)
                  └── Save Submission to MongoDB

STEP 3: Teacher Reviews Results
Admin ──▶ /classroom/[id]/exam/[examId]/analytics
         │
         ├── GET /api/analytics?examId=...
         │   └── Fetch all submissions with populated student data
         │
         ├── View:
         │   ├── Class Score Distribution (color-coded bar chart)
         │   ├── Submissions Ledger (table with scores + pass/fail status)
         │   ├── Top Performer highlight card
         │   └── Security Brief (list of students with tab-switch violations)
```

### 5.4 Analytics Data Flow

```
STUDENT VIEW (/analytics):
Browser ──▶ GET /api/analytics?studentId=... ──▶ Submission.find({studentId})
                                                  .populate("examId", "title type")
                                                  .sort({submittedAt: 1})
         ◀── Array of submissions with exam title ─┘
         ──▶ Transform to chart data: {name, score%, date}
         ──▶ Render: Growth Trajectory (AreaChart) + Concept Mastery (BarChart)
         ──▶ Calculate: Average Accuracy, Total Assessments, Consistency

ADMIN VIEW (/classroom/[id] → Performance Tab):
Browser ──▶ GET /api/analytics?classId=... ──▶ Exam.find({classId})
                                               ──▶ Submission.find({examId: {$in: examIds}})
                                                    .populate("studentId", "name email")
         ◀── Aggregated student data: {name, email, totalExams, totalScore, totalMaxScore}
         ──▶ Render: Student performance table with mastery scores and progress bars
```

---

## 6. Project Folder Structure

```
emaination platform/
│
├── app/                              # Next.js App Router (pages & API)
│   ├── layout.tsx                    # Root layout (font, metadata, SessionProvider)
│   ├── page.tsx                      # Landing/hero page
│   ├── globals.css                   # Global styles + Tailwind + CSS variables
│   │
│   ├── login/
│   │   └── page.tsx                  # Login form page
│   ├── register/
│   │   └── page.tsx                  # Registration form with role selector
│   │
│   ├── dashboard/
│   │   ├── page.tsx                  # Server-side redirect based on user role
│   │   ├── admin/
│   │   │   └── page.tsx              # Admin dashboard (manage classrooms)
│   │   └── student/
│   │       └── page.tsx              # Student dashboard (view enrolled classes)
│   │
│   ├── classroom/
│   │   └── [id]/
│   │       ├── page.tsx              # Classroom details (Notes, Exams, Analytics, People tabs)
│   │       ├── create-exam/
│   │       │   └── page.tsx          # Exam creation builder (admin only)
│   │       └── exam/
│   │           └── [examId]/
│   │               └── analytics/
│   │                   └── page.tsx  # Per-exam analytics (admin view)
│   │
│   ├── exam/
│   │   └── [id]/
│   │       └── page.tsx              # Live exam interface with proctoring
│   │
│   ├── analytics/
│   │   └── page.tsx                  # Student performance analytics dashboard
│   │
│   └── api/                          # RESTful API endpoints
│       ├── auth/
│       │   ├── [...nextauth]/
│       │   │   └── route.ts          # NextAuth config (Credentials provider + JWT)
│       │   └── register/
│       │       └── route.ts          # User registration endpoint
│       ├── classrooms/
│       │   ├── route.ts              # Create classroom (POST) / List classrooms (GET)
│       │   ├── join/
│       │   │   └── route.ts          # Student join classroom by code
│       │   └── [id]/
│       │       └── notes/
│       │           └── route.ts      # Upload course material to classroom
│       ├── exams/
│       │   └── route.ts              # Create exam (POST) / List exams by classId (GET)
│       ├── submissions/
│       │   └── route.ts              # Submit exam answers + proctoring logs (POST)
│       └── analytics/
│           └── route.ts              # Flexible analytics endpoint (by student/exam/class)
│
├── models/                           # Mongoose database schemas
│   ├── User.ts                       # User model (name, email, password, role)
│   ├── Classroom.ts                  # Classroom model (name, code, students, materials)
│   ├── Exam.ts                       # Exam model (questions, type, duration, schedule)
│   └── Submission.ts                 # Submission model (answers, score, proctoringLogs)
│
├── components/                       # Reusable React components
│   ├── Providers.tsx                 # NextAuth SessionProvider wrapper
│   ├── layout/
│   │   ├── DashboardLayout.tsx       # Sidebar + Header wrapper for dashboard pages
│   │   ├── Sidebar.tsx               # Navigation sidebar (Home, Classrooms, Results)
│   │   └── Header.tsx                # Top header with search, notifications, avatar
│   └── ui/                           # Shadcn/UI component library
│       ├── avatar.tsx, badge.tsx, button.tsx, card.tsx,
│       │   dialog.tsx, input.tsx, label.tsx, progress.tsx,
│       │   select.tsx, table.tsx, tabs.tsx, textarea.tsx
│
├── lib/                              # Utility functions
│   ├── db.ts                         # MongoDB connection with connection pooling
│   └── utils.ts                      # Tailwind CSS merge utility (cn function)
│
├── types/
│   └── next-auth.d.ts                # TypeScript type extensions for NextAuth session
│
├── public/                           # Static assets (favicon, images)
├── package.json                      # Dependencies and scripts
├── tailwind.config.ts                # Tailwind CSS configuration with custom theme
├── postcss.config.mjs                # PostCSS pipeline configuration
├── tsconfig.json                     # TypeScript compiler configuration
└── next.config.mjs                   # Next.js configuration
```

---

## 7. User Roles and Workflows

### Admin (Teacher) Workflow

1. **Register** → Select "Teacher" role → Account created.
2. **Login** → Redirected to `/dashboard/admin`.
3. **Create Classroom** → Enter name + description → Auto-generated 6-char invite code.
4. **Share Code** → Copy/share the classroom code with students.
5. **Manage Classroom** → Click "Manage" → View Notes, Exams, Analytics, and People tabs.
6. **Upload Notes** → Add course materials for students.
7. **Create Exam** → Use the question builder to create MCQ/Subjective/DSA exams with scheduling.
8. **View Exam Analytics** → See class score distribution, top performers, and proctoring violation logs.
9. **View Classroom Analytics** → See aggregated student performance with mastery scores.

### Student Workflow

1. **Register** → Select "Student" role → Account created.
2. **Login** → Redirected to `/dashboard/student`.
3. **Join Classroom** → Enter 6-character invite code → Enrolled in classroom.
4. **Access Classroom** → Click "Enter Classroom" → View Notes, Exams, and own performance.
5. **Take Exam** → Click "Take Examination" → Proctored exam interface launches.
   - Camera + microphone are activated.
   - Tab-switch detection starts logging.
   - Timer begins countdown.
   - Answer all questions → Submit (or auto-submit on timer expiry).
6. **View Analytics** → Check personal performance trends, average accuracy, and growth trajectory.

---

## 8. AI Proctoring System (Detailed)

The proctoring system operates on the client-side during live exams:

### Monitoring Capabilities

| Monitor                | Implementation                                                       |
|------------------------|----------------------------------------------------------------------|
| **Camera Surveillance** | `navigator.mediaDevices.getUserMedia({video: true})` — live video feed displayed in sidebar with "LIVESTREAM PROCTORING" indicator |
| **Microphone Monitoring** | `navigator.mediaDevices.getUserMedia({audio: true})` — audio stream captured alongside video |
| **Tab-Switch Detection** | `document.addEventListener("visibilitychange")` — increments counter each time user leaves the exam tab |
| **Full-Screen Tracking** | `document.fullscreenElement` check — status displayed as "Active" or "Disabled" |
| **Behavioral Analytics** | Tab violation counter displayed in real-time with escalating visual warnings (bouncing icon, "Critical Alert" badge at >5 violations) |

### Proctoring Data Logged Per Submission

```json
{
  "tabSwitches": 3,
  "faceMissingCount": 0,
  "multipleFacesCount": 0,
  "cameraOffCount": 0,
  "micOffCount": 0
}
```

### Security Indicators in Exam Interface

- **Green status badges** → Camera "Live", Microphone "Live"
- **Orange status badge** → Full Screen "Disabled"
- **Red violation counter** → Real-time tab-switch count with animated warning
- **Critical Alert badge** → Auto-triggers when tab violations exceed 5
- **Important Message** panel → Warns students that all activity is being logged

---

## 9. API Endpoints Reference

| Method | Endpoint                          | Auth Required | Role     | Description                              |
|--------|-----------------------------------|:------------:|----------|------------------------------------------|
| POST   | `/api/auth/register`              | No           | —        | Register a new user (name, email, password, role) |
| POST   | `/api/auth/[...nextauth]`         | No           | —        | Login with email + password (NextAuth)   |
| GET    | `/api/classrooms`                 | Yes          | Both     | List classrooms (admin: owned, student: enrolled) |
| POST   | `/api/classrooms`                 | Yes          | Admin    | Create a new classroom with auto-generated code |
| POST   | `/api/classrooms/join`            | Yes          | Student  | Join a classroom using 6-char invite code |
| POST   | `/api/classrooms/[id]/notes`      | Yes          | Admin    | Upload a note/material to a classroom    |
| GET    | `/api/exams?classId=...`          | Yes          | Both     | List all exams for a specific classroom  |
| POST   | `/api/exams`                      | Yes          | Admin    | Create a new exam (title, type, questions, schedule) |
| POST   | `/api/submissions`                | Yes          | Student  | Submit exam answers + proctoring logs    |
| GET    | `/api/analytics?studentId=...`    | Yes          | Both     | Get performance trend for a specific student |
| GET    | `/api/analytics?examId=...`       | Yes          | Admin    | Get all submissions for a specific exam  |
| GET    | `/api/analytics?classId=...`      | Yes          | Admin    | Get aggregated classroom-wide performance |

---

## 10. Key Design Decisions

1. **Monolithic Architecture**: Frontend and backend are in one Next.js application for simplicity, fast deployment, and reduced infrastructure overhead.

2. **JWT-Based Sessions**: Stateless authentication using JWTs stored in cookies, avoiding the need for server-side session storage.

3. **MongoDB (NoSQL)**: Chosen for flexible schema design — exam questions are embedded documents with varying structures based on exam type (MCQ options vs. DSA test cases).

4. **Client-Side Proctoring**: Camera/mic monitoring and tab-switch detection run entirely in the browser to avoid latency. Proctoring data is submitted along with exam answers.

5. **Auto-Grading for MCQ**: MCQ answers are graded server-side on submission by comparing against stored correct answers. Subjective and DSA answers remain "pending" for manual review.

6. **Classroom Invite Codes**: 6-character hex codes generated using `crypto.randomBytes(3)` provide simple, shareable, and unique classroom identifiers.

7. **Shadcn/UI Component System**: Pre-built, accessible, and customizable components ensure consistent UI design while maintaining flexibility through Tailwind CSS utility classes.

---

## 11. How to Run the Project

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local instance or MongoDB Atlas)

### Environment Variables (`.env.local`)
```
MONGODB_URI=mongodb://localhost:27017/exam_platform
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

### Commands
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## 12. Future Enhancements (Scope for Improvement)

- **Face Detection with AI**: Integrate TensorFlow.js or a face-detection API to detect face absence or multiple faces in the camera feed.
- **Code Execution Engine**: Add a sandboxed code execution environment to auto-grade DSA coding submissions against test cases.
- **Real-Time Notifications**: Implement WebSocket-based notifications for exam reminders and grade releases.
- **File Upload for Notes**: Add actual file upload (PDF, images) with cloud storage (AWS S3 / Cloudinary).
- **Plagiarism Detection**: Compare subjective answers across submissions for similarity scoring.
- **Rating & Feedback**: Allow students to rate exams and provide feedback to teachers.
- **Mobile Responsiveness**: Optimize the exam interface for tablet and mobile devices.
- **Export Reports**: Allow admins to export analytics data as PDF or CSV reports.

---

*Built with Next.js 14, React 18, TypeScript, MongoDB, Tailwind CSS, Shadcn/UI, and NextAuth.js.*
