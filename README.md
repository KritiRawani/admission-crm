#  Admission CRM System

A full-stack **Admission Management System** built using the MERN stack (MongoDB, Express.js, React, Node.js) with real-world business logic for handling student admissions.

---

##  Features

###  Applicant Management

* Create applicants with details (name, email, category, marks, quota)
* View applicants in a structured table
* Search applicants by name/email
* Filter applicants by quota
* Pagination for large data

---

###  Seat Allocation System

* Allocate seats based on quota (KCET, COMEDK, Management)
* Prevent over-allocation (quota limit check)
* Track filled seats dynamically

---

###  Dashboard Analytics

* Total intake vs filled seats
* Remaining seats
* Quota-wise distribution
* Pending documents
* Fee pending count

---

###  Admission Workflow

* Document verification system
* Fee payment tracking
* Admission confirmation with unique admission number

---

###  Smart Admin Controls

* Verify Documents
* Mark Fee as Paid
* Confirm Admission
* Conditional button disabling based on status

---

###  Advanced Table Features

* Sorting (name, marks, quota)
* Server-side filtering
* Search functionality
* Pagination
* Status badges (Docs, Fee, Seat)

---

###  UI/UX

* Responsive UI using Tailwind CSS
* Clean admin dashboard layout
* Toast notifications for actions
* Loading states for better UX

---

##  Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS
* Axios
* React Router DOM
* React Hot Toast

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

---

##  Key Concepts Implemented

* RESTful API design
* MVC architecture
* Business logic separation (Services Layer)
* Server-side pagination, filtering, sorting
* Real-world admission workflow handling

---

##  Project Structure

```
backend/
 ├── models/
 ├── controllers/
 ├── routes/
 └── server.js

frontend/
 ├── src/
 │   ├── pages/
 │   ├── components/
 │   ├── api/
 │   └── App.jsx
```

---

##  Installation & Setup

###  Backend

```bash
cd backend
npm install
npm install dotenv
npx nodemon server.js
```

---

###  Frontend

```bash
cd frontend
npm install
npm install tailwindcss @tailwindcss/vite
import tailwindcss from '@tailwindcss/vite'
tailwindcss(),
@import "tailwindcss";
npm run dev
```

---


##  API Endpoints

### Applicant

* `POST /api/applicant/create`
* `GET /api/applicant/all`
* `POST /api/applicant/allocate`
* `POST /api/applicant/confirm`
* `PATCH /api/applicant/docs/:id`
* `PATCH /api/applicant/fee/:id`

---

### Program

* `POST /api/program/create`
* `GET /api/program/all`

---

### Dashboard

* `GET /api/dashboard`

---

##  Screenshots

> ![Dashboard](image.png)
> ![Program](image-1.png)
> ![Applicant](image-2.png)
> ![Allocate](image-3.png)
> ![Applicant List](image-4.png)

---

##  Future Improvements

* Authentication (Admin Login)
* Role-based access control
* Export data (CSV/PDF)
* Email notifications
* Deployment (Vercel + Render + MongoDB Atlas)

---

##  Author

**Kriti Rawani**

---

##  Project Highlights

* Real-world business logic implementation
* Full CRUD + workflow system
* Clean UI with Tailwind
* Production-level features (sorting, filtering, pagination)

---

### 🔹 MongoDB Setup

Make sure MongoDB is installed and running locally.

#### Local MongoDB
- Install MongoDB Community Server
- Start MongoDB service

Default connection:
```bash
mongodb://127.0.0.1:27017/admissionCRM

> 🚀 This project demonstrates strong full-stack development skills and real-world system design.
