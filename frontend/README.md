# Clinix-AI - Your Health Assistant

Clinix-AI is a simple, fast and user-friendly web application that helps users check symptoms, find hospitals near them, and book appointments in just 2 minutes.

Live Demo: [Your GitHub Pages Link Here]

---

## Features

- AI Symptom Check: Type your symptom like Fever, Headache, Cough and get instant guidance.
- Find Hospitals: Search hospitals by city, area and speciality.
- Easy Booking: Book an appointment in 2 minutes and get a Booking ID instantly.
- Quick Replies: One-tap buttons for common health problems.
- User Login: Login and view your booking history.
- Hospital Database: Real hospital data stored in SQLite Database.
- Real AI Chat: Smart AI guidance for symptoms.
- SMS / WhatsApp Confirmation: Get booking confirmation on your phone.
- Mobile Friendly: Works perfectly on mobile, tablet and desktop.

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python + Flask
- Database: SQLite (in backend/database.py)
- Deployment: GitHub Pages

## Project Structure - Total 15 Files

Clinix-AI/
  frontend/
    index.html
    hospitals.html
    booking.html
    css/style.css
    js/hospitals.js
    js/chat.js - New Version
    js/app.js
    README.md
  backend/
    app.py
    config.py
    database.py
    requirements.txt
    routes/hospitals.py
    routes/bookings.py
    models/booking.py
  .gitignore

## How To Run Locally

1. Clone this repository: git clone https://github.com/your-username/Clinix-AI.git
2. Frontend: Open frontend/index.html in your browser.
   Or use Live Server in VS Code for best experience.
3. Backend: Go to backend folder, run pip install -r requirements.txt and python app.py.

## How To Use

1. Home Page: Type your symptom in chat or click a quick reply.
2. Hospitals Page: Search by city like Guntur, Vijayawada, Hyderabad.
3. Booking Page: Select hospital, fill name, phone, date, time slot and confirm.
4. You will get a Booking ID like CLX1234.

## Note

This application provides general health information only. It is not a replacement for professional medical advice.
In case of emergency, call 108.

## Author

Built by Vasu Kumar
Andhra Pradesh, India
