# Mini Issue Tracker

A lightweight issue tracker application built with React and Vite. This application allows users to browse issues, filter/search them, view details, and create new issues locally.

## Features

### 📋 Core Functionality
- **Issues List**: Display a list of issues fetched from JSONPlaceholder API
- **Issue Details**: View full information about any issue
- **Create Issue**: Create new issues locally with validation
- **Local Storage**: Persist locally created issues in browser storage

### 🔍 List Features
- **Search**: Search issues by title and description (case-insensitive)
- **Filters**: 
  - Filter by status (Open, In Progress, Closed)
  - Filter by priority (Low, Medium, High)
- **Sorting**:
  - Sort by created date (newest/oldest)
  - Sort by priority (High → Low)
- **Empty States**: Friendly messages when no results match filters

### 🎨 UI/UX
- Modern, responsive design using Tailwind CSS
- Mobile-friendly interface
- Loading states for better user experience
- Error handling with user-friendly messages
- Color-coded badges for status and priority

## Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **React Router DOM 7.11.0** - Client-side routing
- **Tailwind CSS 4.1.18** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js (v24)
- npm 

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd mini-issue-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
mini-issue-tracker/
├── src/
│   ├── api/
│   │   └── issuesApi.js          # API calls to fetch issues
│   ├── components/
│   │   ├── FilterBar.jsx         # Search, filter, and sort controls
│   │   ├── IssueForm.jsx         # Form to create new issues
│   │   ├── IssueList.jsx         # Table component for issues list
│   │   ├── IssueRow.jsx          # Individual issue row component
│   │   └── Loading.jsx           # Loading spinner component
│   ├── pages/
│   │   ├── IssuesPage.jsx        # Main issues list page
│   │   ├── IssueDetailsPage.jsx  # Issue details page
│   │   └── NewIssuePage.jsx      # Create new issue page
│   ├── utils/
│   │   └── issueMapper.js        # Transform API posts to issues format
│   ├── App.jsx                   # Main app component with routing
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## Routes

- `/` - Issues list page
- `/issues/:id` - Issue details page
- `/new` - Create new issue page

## Features Implementation

### Data Management
- On app start, loads saved issues from localStorage
- Merges local issues with API issues (local issues appear at the top)
- "Reset Local Issues" button clears only locally created issues

### Performance Optimizations
- Uses `useMemo` for filtered/sorted results
- Uses `useCallback` for event handlers passed to children
- Component splitting for better code organization

### Accessibility
- Proper labels on all form inputs
- Clear button text
- Semantic HTML structure
- Keyboard navigation support

## API Integration

The application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API to fetch posts and transforms them into issues format:
- `title` → post.title
- `description` → post.body
- `status` → randomly assigned (Open, In Progress, Closed)
- `priority` → randomly assigned (Low, Medium, High)
- `createdAt` → generated timestamp

## Local Storage

Locally created issues are stored in browser's localStorage with the key `localIssues`. The application:
- Automatically loads local issues on page load
- Merges them with API issues
- Updates the list when new issues are created
- Provides a reset function to clear local issues

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created as a technical task for TARQIAA Technology.

## Author

Developed as part of TARQIAA Technology technical assessment.
