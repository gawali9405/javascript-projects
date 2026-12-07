# Quiz Application

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Open Trivia DB](https://img.shields.io/badge/API-Open%20Trivia%20DB-blue)

## Overview

Quiz Application is a responsive, browser-based quiz experience built with HTML, CSS, and vanilla JavaScript. It allows a student to enter basic registration information, answer 10 multiple-choice questions, navigate between questions, and review an automatically calculated result.

Questions are retrieved dynamically from the Open Trivia Database API. The application uses browser storage to carry student details and completed quiz results between pages, with no backend or build process required.

## Table of Contents

- [Project Preview](#project-preview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Application Workflow](#application-workflow)
- [API Reference](#api-reference)
- [Browser Storage](#browser-storage-details)
- [Requirements](#requirements)
- [Installation and Setup](#installation-and-setup)
- [How to Run the Project](#how-to-run-the-project)
- [How to Use the Application](#how-to-use-the-application)
- [Browser Compatibility](#browser-compatibility)
- [Project Demo](#project-demo)
- [Future Improvements](#future-improvements)
- [Known Limitations](#known-limitations)
- [Author Information](#author-information)
- [License](#license)

## Project Preview

The screenshots below show the project's existing home, quiz, and result pages. All images are stored in the project repository.

### Home Page

![Quiz Application home page](screenshots/home-page.png)

### Quiz Page

![Quiz Application quiz page](screenshots/quiz-page.png)

### Result Page

![Quiz Application result page](screenshots/result-page.png)

## Key Features

### Student Registration

- Required student ID and full-name fields
- Required course selection
- Required department selection
- HTML form validation before the quiz can start

### Quiz Functionality

- 10 multiple-choice questions fetched from Open Trivia Database
- Four answer choices per question
- Randomized answer-choice order
- Previous and Next navigation
- Selected answers retained while moving between questions
- Submit confirmation before result calculation

### Timer and Progress Tracking

- Quiz countdown timer initialized to 09:59
- Timer displayed in the quiz header
- Timer does not automatically submit or stop the quiz at zero
- Current question number and total question count
- Range-based progress indicator
- Percentage label updated for each question

### Result and Performance Analysis

- Total question count
- Correct-answer count
- Wrong-answer count
- Unanswered-answer count
- Percentage and fraction-based score
- Correct answers, selected incorrect answers, and unanswered questions counted separately
- Performance feedback for scores below 50%, between 50% and 79%, and between 80% and 100%
- Question-by-question review showing the selected answer and correct answer
- Visual correct, wrong, and unanswered statuses
- Retry and return-to-home actions

### Responsive Design

- Desktop, tablet, and mobile CSS layouts
- Responsive header and navigation elements
- Responsive score cards, question review, and action buttons

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Defines the structure of the home, quiz, and result pages |
| CSS3 | Provides layout, component styling, animations, and responsive breakpoints |
| Vanilla JavaScript | Handles form submission, API requests, quiz navigation, timer, scoring, and results |
| Open Trivia Database API | Supplies the quiz questions and answer options |
| Browser `localStorage` | Stores the student ID and name |
| Browser `sessionStorage` | Temporarily stores the completed quiz result |
| Font Awesome 7.3.1 | Supplies interface icons |
| Google Fonts | Loads the Poppins font family |

The project has no framework or package manager configuration and does not require a build step.

## Project Architecture

```text
Quiz_Application/
├── index.html                 # Student registration and application entry page
├── README.md                  # Project documentation
├── assets/
│   └── images/
│       ├── hero.png           # Home-page education illustration
│       ├── herobg.png         # Home-page hero background
│       └── trophy.png         # Trophy illustration
├── screenshots/
│   ├── home-page.png          # Home-page preview
│   ├── quiz-page.png          # Quiz-page preview
│   └── result-page.png        # Result-page preview
├── css/
│   ├── header.css             # Shared header styles
│   ├── style.css              # Home-page styles
│   ├── quiz.css               # Quiz-page styles
│   └── result.css             # Result-page styles
├── js/
│   ├── main.js                # Student form and localStorage handling
│   ├── questions.js           # API fetching, quiz state, navigation, timer, and scoring
│   └── result.js              # Result rendering and question review
└── pages/
    ├── quiz.html              # Quiz interface
    └── result.html            # Result and answer-review interface
```

### Important Files

| File | Responsibility |
| --- | --- |
| `index.html` | Displays the hero section and validated student registration form |
| `js/main.js` | Stores the student ID and name and navigates to the quiz page |
| `pages/quiz.html` | Provides the question, options, progress, timer, and navigation markup |
| `js/questions.js` | Requests questions, renders answers, tracks responses, and prepares the result |
| `pages/result.html` | Provides the score summary, feedback, review, retry, and home sections |
| `js/result.js` | Reads and validates the saved result, then renders the final analysis |
| `css/header.css` | Defines styles shared by the application headers |

## Application Workflow

1. The user opens `index.html`.
2. The application displays the student registration form and validates required fields.
3. The user enters a student ID and name and selects a course and department.
4. Submission in `js/main.js` saves the student ID and name in `localStorage`.
5. The browser navigates to `pages/quiz.html`.
6. `js/questions.js` sends a request to Open Trivia Database for 10 multiple-choice questions.
7. The API response is stored in the current page's JavaScript state.
8. HTML entities in each question and answer are decoded before rendering.
9. The answer choices are combined and randomized.
10. The user selects answers, returns to previous questions, or continues to later questions.
11. Selected answers remain available in memory while navigating backward and forward.
12. The countdown timer begins when the quiz page loads and continues independently of answer navigation.
13. On the final question, **Submit** displays a confirmation dialog.
14. After confirmation, the application counts matching answers as correct; the stored wrong count is calculated as the remaining questions, including unanswered questions.
15. The calculated result is serialized and saved as `quizResult` in `sessionStorage`.
16. The browser navigates to `pages/result.html`.
17. `js/result.js` reads the saved result and student name, calculates the result categories, and renders the answer review.
18. The user can choose **Try Again**, which removes the stored result and opens the quiz again, or **Back to Home**, which removes the stored result and returns to the entry page.

### Browser Storage Details

| Storage | Key | Content | Lifetime |
| --- | --- | --- | --- |
| `localStorage` | `studentId` | Student ID entered on the home page | Persists in the browser until removed or cleared |
| `localStorage` | `studentName` | Student name entered on the home page | Persists in the browser until removed or cleared |
| `sessionStorage` | `quizResult` | Total questions, stored correct/wrong counts, stored percentage, questions, selected answers, and correct answers | Persists for the browser-tab session until removed or the tab is closed |

`localStorage` values are used for the student name on the result page. The quiz page's static placeholder name is not replaced by `js/questions.js`, and the course and department selections are validated but are not stored or sent to another page.

The result page recalculates its displayed totals from `quizResult.questions`:

- Correct: the selected answer matches the correct answer
- Wrong: an answer was selected but does not match the correct answer
- Unanswered: no answer was selected
- Percentage: `Math.round((correctAnswers / totalQuestions) * 100)`

## API Reference

### Open Trivia Database

The quiz requests 10 multiple-choice questions from:

```text
https://opentdb.com/api.php?amount=10&type=multiple
```

| Parameter | Value | Purpose |
| --- | --- | --- |
| `amount` | `10` | Requests 10 questions |
| `type` | `multiple` | Requests multiple-choice questions |

The JavaScript response flow is:

```javascript
const response = await fetch(
  "https://opentdb.com/api.php?amount=10&type=multiple",
);
const data = await response.json();
const questions = data.results;
```

Each returned question is used to combine `incorrect_answers` and `correct_answer` into an answer list. The list is shuffled in the browser before it is rendered.

## Requirements

- A current desktop or mobile web browser
- Internet access for Open Trivia Database, Google Fonts, and Font Awesome
- A local web server is recommended to avoid browser restrictions on local file loading

No package installation, database, API key, environment file, framework, or build tool is required.

## Installation and Setup

### Option 1: Download the Project

1. Download or clone the repository.
2. Open the `Quiz_Application` folder in Visual Studio Code or another code editor.

```powershell
git clone https://github.com/gawali9405/javascript-projects.git
cd javascript-projects\Quiz_Application
```

### Option 2: VS Code Live Server

1. Open `Quiz_Application` in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Open `index.html`.
4. Right-click inside the editor and select **Open with Live Server**, or use the Live Server status-bar button.
5. Open the local address shown by Live Server.

## How to Run the Project

### Using Python HTTP Server

From the `Quiz_Application` folder:

```powershell
python -m http.server 5500
```

Then open:

```text
http://localhost:5500/
```

Stop the server with `Ctrl+C`.

### Using the VS Code Live Server

Open `index.html` and select **Open with Live Server** as described above.

### Running Without a Server

It is possible to open `index.html` directly in a browser, but a local web server is recommended because the application makes an external API request and uses navigation between multiple HTML pages.

## How to Use the Application

1. Enter a student ID and full name.
2. Select a course and department.
3. Select **Start Quiz**.
4. Read the displayed question and select one answer.
5. Use **Previous** to revisit earlier questions.
6. Use **Next** to continue.
7. On the final question, select **Submit**.
8. Confirm submission in the browser dialog.
9. Review the score, feedback, and question-by-question answer details.
10. Select **Try Again** for another quiz attempt or **Back to Home** to return to registration.

## Browser Compatibility

The project uses standard HTML, CSS, JavaScript, `fetch`, `localStorage`, and `sessionStorage`. Its styles include media queries for desktop, tablet, and mobile layouts.

| Browser | Compatibility Status |
| --- | --- |
| Google Chrome | Expected compatible; no formal test record is included |
| Mozilla Firefox | Expected compatible; no formal test record is included |
| Microsoft Edge | Expected compatible; no formal test record is included |
| Safari | Expected compatible; no formal test record is included |

Use a current browser version with JavaScript and browser storage enabled. An internet connection is required for API questions and externally loaded fonts and icons.

## Project Demo

A live demo URL is not specified in the project. Deployment is not configured in the repository.

## Future Improvements

The following are potential enhancements, not implemented project features:

- Automatically submit or disable the quiz when the countdown reaches zero
- Persist course and department selections
- Add API error handling and loading states
- Provide an offline question fallback
- Add category or difficulty selection
- Add a backend for student records and persistent score history
- Add automated unit, integration, and end-to-end tests
- Add visual test coverage and browser compatibility reports
- Add verified deployment to a static hosting platform

## Known Limitations

- Quiz questions depend on the availability of Open Trivia Database.
- The application does not include a fallback question list.
- The result page does not work without a valid `quizResult` value in `sessionStorage`.
- Direct navigation to the result page redirects to the home page with an alert.
- The timer starts from 599 seconds but does not currently stop or submit the quiz automatically at zero.
- The stored `wrongAnswers` value is `totalQuestions - correctAnswers` and therefore includes unanswered questions; the result page recalculates wrong answers as only selected answers that are incorrect.
- Answer navigation is stored in page memory and is lost if the quiz page is refreshed.
- Course and department selections are not saved or included in the result.
- No formal automated test suite or test coverage is included.
- The API may return a different set of questions for each quiz attempt.

## Author Information

- GitHub: [gawali9405](https://github.com/gawali9405)
- Repository: [gawali9405/javascript-projects](https://github.com/gawali9405/javascript-projects)
- Additional author name or contact details: Not specified in the project

## License

No license file or license notice is included in this project. A license is therefore not specified.
