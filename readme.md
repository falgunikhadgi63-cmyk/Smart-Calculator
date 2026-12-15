🧮 Smart Calculator

A Smart Web-Based Calculator with Scientific Functions and Calculation History

Developed By: Falguni Khadgi

---

📌 Project Overview

Smart Calculator is a web-based calculator developed using HTML, CSS, JavaScript, Python Flask, and SQLite.

It performs basic and scientific mathematical calculations. It also provides Dark and Light themes, keyboard support, and a calculation history feature that stores previous calculations in an SQLite database.

✨ Features

- Basic Arithmetic Operations (+, −, ×, ÷)
- Scientific Calculations
- Square (x²)
- Square Root (√)
- Pi (π)
- Percentage Calculation
- Dark Mode and Light Mode
- Keyboard Support
- Calculation History
- Refresh History
- Clear History
- SQLite Database Integration
- Attractive and User-Friendly Interface

🛠️ Technologies Used

Technology| Purpose
HTML| Webpage Structure
CSS| Styling and Design
JavaScript| Calculator Functionality
Python| Backend Development
Flask| Backend API
SQLite| Storing Calculation History

📂 Project Structure

SMART_CALCULATOR/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backed/
│   ├── app.py
│   └── calculator.db
│
└── README.md

⚙️ Installation and Setup

Step 1: Install Python

Install Python on your system.

Step 2: Install Required Libraries

Open the VS Code terminal and run:

pip install flask flask-cors

Step 3: Run the Backend

Open the project root folder in the terminal and execute:

python .\backed\app.py

The backend will start at:

http://127.0.0.1:5000

Step 4: Run the Frontend

1. Open the "frontend" folder.
2. Right-click on "index.html".
3. Select Open with Live Server.
4. The Smart Calculator will open in your browser.

Important: Keep the backend terminal running while using the calculator.

🗄️ Database

SQLite is used to store calculation history.

The database stores:

- Calculation ID
- Mathematical Expression
- Calculation Result
- Date and Time

🎯 Project Objective

The main objective of this project is to develop a user-friendly calculator application that performs mathematical calculations and maintains calculation history using a Python Flask backend and SQLite database.

🚀 Future Improvements

- More advanced scientific functions
- Improved user interface
- Better calculation history management
- Additional mathematical operations

👩‍💻 Developer

Name: Falguni Khadgi

Project Title: Smart Calculator

Domain: Web Development

Technologies: HTML, CSS, JavaScript, Python, Flask, SQLite

---

⭐ Thank you for visiting my Smart Calculator project!