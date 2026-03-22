# Lettergram — Frontend

A web application for sending and managing personal letters to your contacts.
Built with a focus on clean architecture, global state management, and professional development workflows.

> 🚧 Active development — authentication and letter CRUD are fully functional.

## Tech Stack

| Category | Technology |
|---|---|
| Language | TypeScript |
| Framework | React 18 |
| State management | Redux Toolkit |
| Routing | React Router v6 |
| Styling | Styled Components |
| HTTP client | Axios |
| Auth | JWT (jwt-decode) |
| Testing | Jest + React Testing Library + MSW |
| Git hooks | Husky |
| CI/CD | GitHub Actions |
| Code quality | SonarQube |

## Getting Started

### Prerequisites

- Node >= 18
- npm >= 8

### Installation
```bash
git clone https://github.com/rodo08/lettergram-front
cd lettergram-front
npm install
```

### Environment variables

Copy `.env.example` and fill in your values:
```bash
cp .env.example .env
```

### Development
```bash
npm start
```

### Run tests
```bash
npm test                    # run tests
npm run test:coverage       # with coverage report
```

## Project Structure
```
src/
├── components/
│   ├── App/
│   ├── Button/
│   ├── CreateForm/
│   ├── DetailLetterCard/
│   ├── Header/
│   ├── Layout/
│   ├── LetterCardList/
│   └── Modal/
├── hooks/
│   ├── useLetter/
│   └── useUser/
├── pages/
│   ├── CreateLetterPage/
│   ├── Home/
│   ├── LetterCardListPage/
│   ├── NotFound/
│   └── RegisterPage/
├── redux/                  # Store and slices
├── styles/                 # Global styles and theme
└── types/                  # Shared TypeScript types
```

## Features

- User authentication (login & registration)
- Create, read and delete letters
- Global state management with Redux Toolkit
- Theme support via Styled Components
- API mocking in tests with MSW

## Related

- [Lettergram Backend](https://github.com/rodo08/lettergram-back)
