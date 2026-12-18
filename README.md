# 8-Step Loan Application Form System

A responsive, multi-step loan application web application built using React and TypeScript. The system provides a structured and user-friendly process for collecting loan applicant information, validating details, uploading documents, calculating loan estimates, and reviewing applications.

## Project Overview

The 8-Step Loan Application Form System simplifies the loan application process by dividing it into eight manageable steps. It helps users enter their information progressively, save application drafts, review their details, and complete the application with a digital signature.

## Technologies Used

- **Frontend:** React.js, TypeScript
- **Build Tool:** Vite
- **State Management:** React Context API
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **Styling:** CSS
- **Browser Storage:** LocalStorage
- **Digital Signature:** HTML5 Canvas
- **Icons:** Lucide React

## Key Features

- **Eight-Step Application Process:** Covers loan details, personal information, KYC, address, employment, co-applicant details, document uploads, and final review.
- **Form Validation:** Validates user inputs and supports conditional form fields.
- **Draft Saving:** Saves application progress in browser storage with a 72-hour expiry.
- **Dynamic EMI Calculation:** Calculates estimated monthly installments and applicable fees.
- **Document Upload:** Supports uploading required applicant documents.
- **Digital Signature:** Allows applicants to provide signatures using a signature pad.
- **Application Review:** Provides a final summary of entered application details.
- **Responsive Interface:** Designed for a user-friendly experience across screen sizes.

## Application Workflow

1. Loan Details
2. Personal Information
3. KYC Details
4. Address Information
5. Employment Details
6. Co-Applicant Information
7. Document Upload
8. Review and E-Signature

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Clone the Repository

```bash
git clone https://github.com/9353377/Loan-Application-Form-System.git
```

### Navigate to the Project Folder

```bash
cd Loan-Application-Form-System/frontend
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Build for Production

```bash
npm run build
```

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── forms/
│   ├── hooks/
│   ├── pages/
│   ├── schemas/
│   ├── services/
│   ├── types/
│   └── utils/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Learning Outcomes

Through this project, I gained practical experience in:

- Building multi-step React applications.
- Managing application state using Context API.
- Implementing form validation and conditional rendering.
- Working with TypeScript and reusable components.
- Implementing browser-based data persistence.
- Creating dynamic calculations and digital signature functionality.

## Author

**Mayuri Annappa Tangadi**

Computer Science and Engineering Student

GitHub: [9353377](https://github.com/9353377)

---

*This project was developed as a practical frontend development project to demonstrate modern React and TypeScript application development.*
