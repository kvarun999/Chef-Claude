# 🍳 Chef Claude - AI Recipe Assistant

Chef Claude is a full-stack recipe suggestion app powered by **React** (frontend), **Node.js + Express** (backend), and the **Hugging Face Inference API**.  
Users can enter the ingredients they have, and the app will generate a recipe suggestion in **Markdown format**.

---

## 🚀 Features

- Enter a list of ingredients
- Get an AI-generated recipe using **Mistral (Mixtral-8x7B-Instruct)**
- Simple and clean UI built with React
- Secure backend proxy to keep API key safe
- Recipes formatted in Markdown for easy display

---

## 🛠️ Tech Stack

- **Frontend:** React + Vite
- **Backend:** Node.js, Express
- **AI Model:** Hugging Face Inference API (`mistralai/Mixtral-8x7B-Instruct-v0.1`)
- **Styling:** (CSS / Tailwind – whichever you prefer)

---

## 📂 Project Structure

```
chef-claude/
│── client/       # React frontend
│── server/       # Express backend
│── .gitignore
│── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd chef-claude
```

### 2. Install dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd ../client
npm install
```

---

### 3. Add environment variables

Create a `.env` file inside the **server/** folder:

```
HF_API_KEY=your_huggingface_api_key_here
```

---

### 4. Run the project

#### Start backend

```bash
cd server
npm run dev
```

Backend runs at 👉 `http://localhost:5000`

#### Start frontend

```bash
cd client
npm run dev
```

Frontend runs at 👉 `http://localhost:5173`

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you’d like to change.

---

## 📜 License

This project is licensed under the **MIT License**.
