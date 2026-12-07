# 🤖 AI Python Tutor

### An AI-Powered Learning Assistant for Introductory Python Programming

An interactive Python tutoring application powered by **OpenAI GPT-4o-mini**, designed to help beginners understand Python programming through explanations, code examples, debugging assistance, practice exercises, and personalized feedback.

## 📌 Project Overview

The AI Python Tutor provides a conversational learning experience for students who are beginning to learn Python. It uses a Large Language Model (LLM) to generate educational responses based on the student's selected tutoring module.

The application features a web-based interface built with Flask, HTML, CSS, and JavaScript.

## ✨ Core Features

The application includes five tutoring modules:

| Module | Description |
|---|---|
| 📚 Concept Explainer | Explains Python programming concepts in simple, beginner-friendly language. |
| 💻 Code Example Generator | Generates Python code examples with step-by-step explanations. |
| 🔧 Error Debugger | Identifies common programming errors, explains their causes, and suggests corrections. |
| 📝 Exercise Creator | Generates beginner-level Python exercises with instructions and hints. |
| ⭐ Feedback Provider | Evaluates student answers and provides constructive feedback and suggestions. |

## 🛠️ Technologies Used

- **Python** – Backend programming language.
- **Flask** – Web application framework.
- **OpenAI API (GPT-4o-mini)** – AI-powered response generation.
- **HTML5** – Frontend structure.
- **CSS3** – User interface styling.
- **JavaScript** – Frontend interactions and API communication.
- **tiktoken** – Tokenization and token analysis.
- **python-dotenv** – Environment variable management.

## 📂 Project Structure

```text
AI_Python_Tutor/
│
├── app.py
├── .env
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md
```

**Note:** The `.env` file contains the private API key and is excluded from the GitHub repository.

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Hassankhan402/AI-Python-Tutor.git
```

### 2. Navigate to the Project Directory

```bash
cd AI-Python-Tutor
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

### 4. Install Dependencies

```bash
pip install flask openai python-dotenv tiktoken
```

### 5. Configure the OpenAI API Key

Create a `.env` file in the project root directory and add:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Replace the placeholder with your own API key. Never upload this file or share your API key publicly.

### 6. Run the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000/
```

## 📊 Tokenization and Cost Analysis

The application includes a tokenization and cost analysis feature that displays:

- API input tokens.
- API output tokens.
- Total API tokens.
- Student input token breakdown.
- AI response token count.
- Estimated input and output costs.

The project uses the `tiktoken` library to demonstrate how text is divided into tokens and calculates estimated API costs using configured model pricing assumptions.

## 🧪 Testing and Evaluation

The five tutoring modules were tested using representative beginner-level Python prompts.

The system was evaluated based on:

1. **Correctness** – Accuracy of generated explanations and code.
2. **Clarity** – Organization and readability of responses.
3. **Educational Usefulness** – Ability to support student understanding and practice.

The tested interactions demonstrated the intended functionality of all five modules.

## ⚠️ Limitations

The Error Debugger analyzes submitted code using the language model. It does not currently execute Python code or independently verify that suggested corrections run successfully.

## 🚀 Future Improvements

Potential enhancements include:

- Safe Python code execution.
- Student progress tracking.
- Long-term learning history.
- Personalized exercises based on student performance.
- Support for additional Python programming topics.

## 👨‍💻 Author

**Hassan Khan**

Developed as an academic project for introductory Python programming using Large Language Models (LLMs).