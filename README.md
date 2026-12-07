# 🤖 AI Python Tutor

### An AI-Powered Learning Assistant for Introductory Python Programming

An interactive Python tutoring application powered by **OpenAI GPT-4o-mini**, designed to help beginners understand Python programming through explanations, code examples, debugging assistance, practice exercises, and personalized feedback.

## 📌 Project Overview

The AI Python Tutor provides a conversational learning experience for students who are beginning to learn Python. It uses a Large Language Model (LLM) to generate educational responses based on the student's selected tutoring module.

The application features a web-based interface built with Flask, HTML, CSS, and JavaScript. Students can interact with the AI through five dedicated tutoring modules designed to support different aspects of learning Python.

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
├── .gitignore
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

**Note:** The `.env` file is created locally by each user to store their OpenAI API key. It is excluded from the GitHub repository for security reasons.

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

### 4. Activate the Virtual Environment

On Windows PowerShell:

```powershell
venv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, you can use Command Prompt instead:

```cmd
venv\Scripts\activate.bat
```

### 5. Install Dependencies

```bash
pip install flask openai python-dotenv tiktoken
```

### 6. Configure the OpenAI API Key

Create a file named `.env` in the project root directory and add:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

Replace the placeholder with your own OpenAI API key.

**Important:** Never upload your `.env` file or share your API key publicly.

### 7. Run the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000/
```

The AI Python Tutor should now be running locally.

## 📊 Tokenization and Cost Analysis

The application includes a tokenization and cost analysis feature that displays:

- API input tokens.
- API output tokens.
- Total API tokens.
- Student input token breakdown.
- AI response token count.
- Estimated input and output costs.

The project uses the `tiktoken` library to demonstrate how text is divided into tokens and calculates estimated API costs using configured model pricing assumptions.

This feature helps demonstrate how LLMs process text and how API usage contributes to the overall cost of an AI-powered application.

## 🧪 Testing and Evaluation

The five tutoring modules were tested using representative beginner-level Python prompts.

The system was evaluated based on three criteria:

1. **Correctness** – Accuracy of generated explanations and code.
2. **Clarity** – Organization and readability of responses.
3. **Educational Usefulness** – Ability to support student understanding and practice.

The tested interactions demonstrated the intended functionality of all five modules, including the identification of common Python errors and the generation of educational feedback.

## ⚠️ Limitations

The Error Debugger analyzes submitted code using the language model. It does not currently execute Python code or independently verify that suggested corrections run successfully.

The accuracy and wording of AI-generated responses may also vary depending on the submitted prompt.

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