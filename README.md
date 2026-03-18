# Note Saver App

## Overview
Note Saver is a web application built with React and Vite that allows users to register, log in, and save their notes. The application utilizes Supabase as the backend to store user data and notes securely.

## Features
- User registration and login
- Create, edit, and delete notes
- View a list of saved notes
- Responsive design

## Technologies Used
- React
- Vite
- Supabase
- TypeScript

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd note-saver-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```
   or
   ```
   yarn install
   ```

### Configuration
1. Set up a Supabase project at [Supabase.io](https://supabase.io).
2. Create a `.env` file in the root of the project and add your Supabase URL and API key:
   ```
   VITE_SUPABASE_URL=<your-supabase-url>
   VITE_SUPABASE_ANON_KEY=<your-anon-key>
   ```

### Running the Application
To start the development server, run:
```
npm run dev
```
or
```
yarn dev
```
Open your browser and navigate to `http://localhost:3000` to view the application.

### Usage
- Register a new account to start saving notes.
- Log in with your credentials to access your notes.
- Use the note form to create or edit notes.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.