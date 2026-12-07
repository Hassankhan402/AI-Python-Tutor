
import tiktoken
import os
from flask import Flask, render_template, request, jsonify
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=api_key) if api_key else None

MODEL = "gpt-4o-mini"

# API pricing per 1 million tokens
INPUT_PRICE = 0.15
OUTPUT_PRICE = 0.60

# Tokenizer
encoding = tiktoken.encoding_for_model(MODEL)


TUTOR_PROMPT = """
You are an AI Tutor for Introductory Python Programming.

Your audience is beginner Python students.

Your job is to:
1. Explain Python concepts simply.
2. Generate Python code examples with explanations.
3. Debug code and explain errors.
4. Create practice exercises.
5. Evaluate student answers and give constructive feedback.

Use simple language and encourage students to learn.
Never just give an answer without explaining the reasoning.
Keep responses organized with headings when appropriate.
"""


MODULE_PROMPTS = {
    "explain": """
Explain the Python concept requested by the student.
Use a simple definition, an explanation, and an example.
""",

    "example": """
Generate a Python code example for the student.
Include the complete code and explain it line by line.
""",

    "debug": """
Debug the student's Python code.
Identify the error, explain why it happens,
and provide corrected code.
""",

    "exercise": """
Create a short Python programming exercise.
Include the difficulty level and clear instructions.
Do not reveal the answer immediately.
""",

    "feedback": """
Evaluate the student's submitted Python answer.
Explain what is correct, identify mistakes,
and suggest improvements.
Be constructive and encouraging.
"""
}


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    if not client:
        return jsonify({
            "error": "API key missing. Please configure your .env file."
        }), 500

    data = request.get_json()

    user_message = data.get("message", "").strip()
    mode = data.get("mode", "explain")
    history = data.get("history", [])

    if not user_message:
        return jsonify({"error": "Please enter a message."}), 400

    if mode not in MODULE_PROMPTS:
        return jsonify({"error": "Invalid tutoring mode."}), 400

    messages = [
        {
            "role": "system",
            "content": TUTOR_PROMPT + "\n\n" + MODULE_PROMPTS[mode]
        }
    ]

    # Keep recent conversation context
    for item in history[-10:]:
        if item.get("role") in ["user", "assistant"]:
            messages.append({
                "role": item["role"],
                "content": str(item.get("content", ""))
            })

    messages.append({
        "role": "user",
        "content": user_message
    })

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=messages,
            temperature=0.7
        )

        answer = response.choices[0].message.content or ""

        usage = response.usage

        input_tokens = usage.prompt_tokens
        output_tokens = usage.completion_tokens

        # Calculate estimated API cost
        input_cost = (input_tokens / 1_000_000) * INPUT_PRICE
        output_cost = (output_tokens / 1_000_000) * OUTPUT_PRICE

        total_cost = input_cost + output_cost

        # Demonstrate tokenization
        user_token_ids = encoding.encode(user_message)
        answer_token_ids = encoding.encode(answer)

        user_token_count = len(user_token_ids)
        answer_token_count = len(answer_token_ids)

        # Convert token IDs into readable token pieces
        user_tokens = [
            encoding.decode_single_token_bytes(token).decode(
                "utf-8", errors="replace"
            )
            for token in user_token_ids
        ]

        answer_tokens = [
            encoding.decode_single_token_bytes(token).decode(
                "utf-8", errors="replace"
            )
            for token in answer_token_ids
        ]

        return jsonify({
            "reply": answer,
            "mode": mode,

            "input_tokens": input_tokens,
            "output_tokens": output_tokens,
            "total_tokens": usage.total_tokens,

            "user_token_count": user_token_count,
            "answer_token_count": answer_token_count,

            "user_tokens": user_tokens,
            "answer_tokens": answer_tokens,

            "input_cost": round(input_cost, 8),
            "output_cost": round(output_cost, 8),
            "total_cost": round(total_cost, 8)
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
