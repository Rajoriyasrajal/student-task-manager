# **📚 Student Task Manager**

## **1\. Project Title & Goal**

**Student Task Manager** is a simple full-stack Single Page Application (SPA) that allows students to add and view homework tasks dynamically without refreshing the page.

---

## **2\. Setup Instructions**

Follow the steps below to run the project locally:

### **Prerequisites**

* Node.js (v16+ recommended)

* npm

### **Steps to Run**

`# Navigate to project folder`  
`cd project`

`# Install dependencies`  
`npm install`

`# Start the server`  
`node server.js`

### **Open in Browser**

`http://localhost:3000`

---

## **3\. The Logic (How I Thought)**

### **Why did I choose this approach?**

* I used **Node.js with Express** to create a lightweight backend API because it is simple, fast, and suitable for small SPA projects.

* **SQLite** was chosen for storage because it is file-based, requires no separate server, and perfectly fits the requirement of local persistence.

* The frontend is built using **vanilla HTML and JavaScript** to keep the project minimal and easy to understand.

* Tasks are added using **Fetch API**, allowing the list to update dynamically without refreshing the page, fulfilling the SPA requirement.

### **What was the hardest bug I faced, and how did I fix it?**

The hardest issue was ensuring that:

* Tasks were **saved in the database**, and

* The **updated task list appeared immediately** on the UI after adding a task.

Initially, the frontend was not reloading the task list after a successful POST request.  
 I fixed this by:

* Returning a success response from the backend API.

* Calling the task-fetching function again after adding a task, ensuring the UI updates instantly.

---

## **4\. Output Screenshots**

### **🖥️ Webpage Showing Added Tasks**

Below is the screenshot proving that 3 tasks were added successfully and displayed without refreshing the page.

\<img src="screenshots/img1.png" alt="Student Task Manager showing 4 tasks" width="600"/\>

\<img src="screenshots/img2.png" alt="Student Task Manager showing 4 tasks" width="600"/\>

\<img src="screenshots/img3.png" alt="Student Task Manager showing 4 tasks" width="600"/\>

📌 **Note:** Screenshot is embedded directly as required (no external links).

---

## **5\. Future Improvements**

If I had **2 more days**, I would:

* Add **task deletion and editing** functionality.

* Implement **task completion status** (checkbox with strike-through).

* Improve UI using **CSS or a frontend framework**.

* Add **input validation and error handling**.

* Deploy the application online using **Render or Vercel**.

