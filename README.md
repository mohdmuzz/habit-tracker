# Habit Tracker System (Django + React + MySQL)

This is a simple habit tracking web application built using Django REST Framework, MySQL, and ReactJS.  
It allows users to create habits, mark them as completed, and track their progress with daily streaks.  
The goal of this project is to learn full-stack development by connecting a Python backend with a React frontend.

---

## Features

### Backend (Django + DRF)
- User authentication using JWT
- Add, view, and track habits
- Log daily completions
- View habit statistics and streaks
- MySQL database for data storage

### Frontend (React)
- Login page using JWT token
- Dashboard to view habits and streaks
- Add Habit form with name, description, and frequency
- Mark habits as completed for the day
- Protected routes (only accessible after login)

---

## Technologies Used

| Part | Technology |
|------|-------------|
| Backend | Django REST Framework |
| Frontend | ReactJS |
| Database | MySQL (XAMPP) |
| Authentication | JWT (SimpleJWT) |
| Tools | Thunder Client / Postman |

---

## How to Run the Project

### 1. Prerequisites
- Python 3.x installed  
- Node.js and npm installed  
- XAMPP installed and running (for MySQL)  
- Git installed

---

### 2. Setting up the Backend (Django)

```bash
# Move to project folder
cd path_to_your_project

# Create a virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install django djangorestframework djangorestframework-simplejwt mysqlclient

# Apply migrations
python manage.py makemigrations
python manage.py migrate

# Create a superuser (optional)
python manage.py createsuperuser

# Run the backend
python manage.py runserver


#Setting up the Database

Open XAMPP Control Panel → Start Apache and MySQL

Open phpMyAdmin → Create a new database:
habit_tracker

#Update settings.py in your Django project:
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'habit_tracker',
        'USER': 'root',
        'PASSWORD': '',
        'HOST': '127.0.0.1',
        'PORT': '3306',
    }
}

#Setting up FrontEnd (React):
# Go to frontend folder
cd frontend

# Install node modules
npm install

# Start the React app
npm start

Frontend runs at: http://localhost:3000

#Folder Structure
Habit-Tracker/
 ┣ config/             # Django project settings
 ┣ habits/             # Main app with models and views
 ┣ frontend/           # React frontend folder
 ┣ manage.py
 ┣ requirements.txt
 ┗ README.md


Author

Mohammed Muzzammil S
Vth Sem BTech IT, BSACIST
Project built as part of internship.

Project Status

✅ Backend connected with MySQL
✅ Frontend integrated with APIs
✅ JWT Authentication working
✅ All API endpoints tested
✅ Ready for submission and viva

#Outcome

1) This project successfully demonstrates:

2) How to build a Django REST API

3) How to connect MySQL database

4) How to build a React frontend

5) How to integrate authentication and CRUD features