# Clinic Queue Management System

## Overview
The Clinic Queue Management System is a web application designed to digitize patient registration and queue handling for hospitals and clinics. This system replaces traditional paper tokens and manual registers, allowing patients to receive digital queue numbers while enabling staff and doctors to efficiently manage patient flow.

## Features
- **User Authentication**: Secure login for users.
- **Dashboard**: Overview of total patients, waiting patients, completed patients, current and next tokens, recent activity, and quick actions.
- **Patient Registration**: Form for registering new patients with automatic queue token generation.
- **Queue Management**: Display of waiting queue, current token, next token, and completed queue with search and filter options.
- **Doctor Panel**: Interface for doctors to manage current patients, call the next patient, skip, mark as completed, and view the queue list.
- **Admin Panel**: Tools for administrators to manage patient data, including search, filter, delete, and refresh functionalities.

## Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6)
- **API**: Fetch API for all server interactions

## Folder Structure
```
frontend/
├── index.html
├── login.html
├── dashboard.html
├── register.html
├── queue.html
├── doctor.html
├── admin.html
├── css/
│   ├── style.css
│   ├── dashboard.css
│   └── responsive.css
├── js/
│   ├── api.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── register.js
│   ├── queue.js
│   ├── doctor.js
│   ├── admin.js
│   └── utils.js
├── assets/
│   ├── icons/
│   └── images/
└── README.md
```

## Setup Instructions
1. Clone the repository to your local machine.
2. Open the `frontend` folder in your preferred code editor.
3. Ensure your backend server is running locally on `http://localhost:8080`.
4. Open `index.html` in a web browser to access the application.

## Contribution
Feel free to contribute to the project by submitting issues or pull requests. Your feedback and suggestions are welcome!

## License
This project is licensed under the MIT License. See the LICENSE file for more details.