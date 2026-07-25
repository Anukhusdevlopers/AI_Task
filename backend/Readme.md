# 🚀 Task Queue System (Node.js + Redis + React)

> 🚀 Built a scalable background job processing system using Redis queue and worker architecture.

---

## 📌 Overview

This project demonstrates a **task processing system with background workers**, where user-submitted tasks are processed asynchronously using a Redis queue.

The system is designed to reflect real-world backend architecture concepts such as:
- Job queues
- Worker processes
- Async processing
- Scalable system design

---

## ✨ Features

- 🔐 JWT-based Authentication
- 📝 Task Creation API
- ⚙️ Background Job Processing (Worker)
- 🔄 Redis Queue Integration (Upstash)
- 📊 Task Status Tracking (`pending → success`)
- 📜 Task Logs & Output Storage
- 🌐 Swagger API Documentation
- ⚛️ React Frontend Integration

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- Redis (Upstash)
- Swagger

### Frontend
- React.js
- Fetch API

---

## ⚙️ System Workflow

1. User creates a task via API / Frontend  
2. Task is stored in MongoDB with `pending` status  
3. Task is pushed into Redis Queue  
4. Worker continuously polls queue  
5. Task is processed based on operation:
   - uppercase
   - lowercase
   - reverse
   - wordcount  
6. Result is saved back to DB  

---


## ⚠️ Challenges & Limitations

During the development of this project, a few practical challenges were encountered:

- 🐳 Docker setup could not be completed due to local system configuration limitations  
- 🌐 Intermittent internet connectivity issues affected dependency installation and testing  
- ⚙️ Limited system resources impacted performance during concurrent task processing  

Despite these constraints:

> ✅ The core system (API + Redis Queue + Worker + Frontend integration) is fully functional and tested locally.

---

## 💡 Improvements & Next Steps

Given a more stable environment, the following improvements are planned:

- 🐳 Complete Docker containerization for easy deployment  
- ⚡ Replace polling with WebSockets for real-time updates  
- 📊 Improve frontend UI/UX with better state management  
- ☁️ Deploy full system on cloud (AWS / Render / Vercel)  
- 🔁 Add retry mechanism & failure handling in worker  

---

## 🤝 Communication Note

If any part of the implementation needs clarification or further enhancement:

> I would be happy to walk through the system design, demonstrate the working, or extend the functionality during a discussion or interview.

---