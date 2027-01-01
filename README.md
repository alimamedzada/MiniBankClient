# 💻 MiniBank Client — Web Frontend

A lightweight, decoupled web client for the **MiniBank** internet banking system, built with **HTML5**, **CSS3**, **Bootstrap 5.3**, and **Vanilla JavaScript (`fetch`)**, served via a minimal **Spring Boot 4.1.1 (Java 21 / Gradle)** static host on port `8081` (`/minibankrestclient`).

> 🔗 **Backend API:** This client connects to the [MiniBankRestApi](https://github.com/alimamedzada/MiniBankRestApi) Spring Boot REST backend running at `http://localhost:8080/minibankrest`.

---

## ✨ Key Features

- **Authentication & Hybrid Google OAuth2 Flow**
  - Local registration (`register.html`) and login (`login.html`) with **8+ character** password validation and **JWT** persistence (`MBtoken` in `localStorage`).
  - Google OAuth2 sign-in redirect token capture and automatic session cleanup / redirect on `401` or `403` responses.
  - Dynamic **Set Local Password** vs. **Change Password** flow on `profile.html` driven by the backend `hasLocalPassword` flag — Google OAuth2 users are not asked for a current password until they create one.
- **Account Management**
  - Accounts overview (`accounts.html`) with total balance summary and Checking / Savings account cards.
  - Dedicated account details view (`account-detail.html`) and quick transfer modal.
  - **Open New Account** (`open-new-account.html`) with a dynamic **Fund From Account** selector that appears when an optional initial deposit greater than `0.00` is entered.
- **Idempotent Money Transfers**
  - Full transfer page (`money-transfer.html`) supporting both **Between My Accounts** (dropdown selector) and **To Another Person** (IBAN input) modes.
  - Dashboard Quick Transfer (`customer.html`) and account-level transfer modal.
  - Sends UUID `Idempotency-Key` headers (`crypto.randomUUID()`) with disabled-button double-submit protection to prevent duplicate transfers.
- **Transaction History & PDF Statement Export**
  - Filter transactions by `keyword`, `type` (`OUTGOING`, `INCOMING`, `INTERNAL`, `ALL`), and a custom English datepicker (`assets/js/datepicker.js`).
  - Download filtered bank statements as PDF files using authenticated `fetch` + `Blob` + `Content-Disposition` handling.
- **UI/UX & Frontend Security**
  - Custom Bootstrap-styled toast notifications (`assets/js/toast.js`) replacing native browser `alert()` dialogs, with cross-page flash message support.
  - XSS-safe DOM rendering using `textContent` and `document.createElement` instead of unsafe `innerHTML` for dynamic data.
  - Shared `navbar.html` loaded with `{ cache: "no-store" }` so navigation updates appear immediately.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 / CSS3 | Page structure and custom styling |
| Vanilla JavaScript (ES6+) | API communication (`fetch`), DOM rendering, `crypto.randomUUID()` |
| Bootstrap 5.3 + Bootstrap Icons | Responsive layout, components, and icons |
| Java 21 + Spring Boot 4.1.1 + Gradle | Lightweight static file host (`server.port=8081`, context path `/minibankrestclient`) |

> No heavy frontend build tools or SPA frameworks are used — the client runs directly as static HTML, CSS, and vanilla JavaScript.

---

## 🏗️ Pages & Project Structure

```text
MiniBankClient/
├── README.md
└── MiniBankWebAppByUsingRestClient/
    ├── build.gradle
    ├── settings.gradle
    ├── gradlew / gradlew.bat
    └── src/main/
        ├── java/com/company/MiniBankWebAppByUsingRestClient/
        │   └── MiniBankClientApplication.java
        └── resources/
            ├── application.properties             ← Port 8081 & /minibankrestclient context path
            └── static/
                ├── index.html                     ← Landing page
                ├── login.html                     ← Local + Google OAuth2 sign-in
                ├── register.html                  ← New customer registration (8+ char password)
                ├── customer.html                  ← Main dashboard & Quick Transfer
                ├── accounts.html                  ← Accounts overview & total net worth
                ├── account-detail.html            ← Account details & transfer modal
                ├── open-new-account.html          ← Open Checking/Savings with optional funding
                ├── money-transfer.html            ← Internal & external transfers
                ├── transaction-history.html       ← Filterable history & PDF statement export
                ├── profile.html                   ← Profile info & Set/Change Password
                ├── navbar.html                    ← Shared navigation bar
                └── assets/
                    ├── css/
                    │   ├── customer.css
                    │   └── login.css
                    └── js/
                        ├── datepicker.js          ← Custom English datepicker component
                        └── toast.js               ← Custom toast notification system
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 21+**
- The backend API ([MiniBankRestApi](https://github.com/alimamedzada/MiniBankRestApi)) running at `http://localhost:8080/minibankrest`

### 1. Clone the repository

```bash
git clone https://github.com/alimamedzada/MiniBankClient.git
```

### 2. Run the client

```bash
cd MiniBankClient/MiniBankWebAppByUsingRestClient
./gradlew bootRun
```

*(On Windows PowerShell/CMD, use `.\gradlew.bat bootRun`.)*

### 3. Open in your browser

Visit `http://localhost:8081/minibankrestclient`

---

## 📁 Related Repositories

| Repository | Description |
|---|---|
| [MiniBank](https://github.com/alimamedzada/MiniBank) | v1 — Console application |
| [MiniBankWebApp](https://github.com/alimamedzada/MiniBankWebApp) | v2 — JDBC + Servlet/JSP |
| [MiniBankWebAppByUsingSpringMVC](https://github.com/alimamedzada/MiniBankWebAppByUsingSpringMVC) | v3 — Spring MVC |
| [MiniBankRestApi](https://github.com/alimamedzada/MiniBankRestApi) | v4 — Spring Boot REST API ✅ |
| [MiniBankClient](https://github.com/alimamedzada/MiniBankClient) | v5 — JavaScript frontend client ✅ |

---

## 👤 Author

**Ali Mamedzada**
- GitHub: [@alimamedzada](https://github.com/alimamedzada)
- Email: alimamedzada@gmail.com

---

## 📄 License

This project is open source and available for educational purposes.
