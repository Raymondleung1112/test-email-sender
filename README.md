# IntakeMailer

IntakeMailer is a professional project intake request application built with Next.js, ShadCN UI, and Tailwind CSS. It streamlines the process of creating structured project requests and generating email drafts for PMOs or project leads.

## Local Development

To run this project locally on your computer, follow these steps:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) and npm installed on your machine.

### 2. Setup
Clone or download the project files to your local machine.

### 3. Installation
Open your terminal in the project directory and install the dependencies:
```bash
npm install
```

### 4. Running the Development Server
Start the development server:
```bash
npm run dev
```
The app will be available at [http://localhost:9002](http://localhost:9002) (or the port specified in your console).

## Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/components`: Reusable UI components (ShadCN).
- `src/lib`: Utility functions, including email generation logic.
- `src/firebase`: Firebase configuration and hooks (if enabled).
- `src/ai`: Genkit AI flow definitions.

## Deployment

### Production Build
To create an optimized production build, run:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run start
```

### Firebase App Hosting
This project is configured for Firebase App Hosting. The configuration is managed via `apphosting.yaml`. To deploy, you can connect your GitHub repository to Firebase App Hosting in the [Firebase Console](https://console.firebase.google.com/).

## Environment Variables
If you use AI features (Genkit), ensure you set your `GOOGLE_GENAI_API_KEY` in a `.env.local` file:
```env
GOOGLE_GENAI_API_KEY=your_api_key_here
```
