
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatArea = document.getElementById("chatArea");
const sendBtn = document.getElementById("sendBtn");
const usageInfo = document.getElementById("usageInfo");

let currentMode = "explain";
let conversationHistory = [];

// Switch tutoring modules
document.querySelectorAll(".mode-btn").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".mode-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        currentMode = button.dataset.mode;

        conversationHistory = [];
        chatArea.innerHTML = "";
        usageInfo.textContent = "Token Usage: 0";

        addMessage(
            "assistant",
            "You are now using the " +
            button.textContent.trim() +
            " module. How can I help you?"
        );
    });
});


// Display messages
// Display messages with Markdown formatting
function addMessage(role, content) {

    const message = document.createElement("div");

    message.classList.add("message");

    if (role === "user") {
        message.classList.add("user-message");
        message.textContent = content;
    } else {
        message.classList.add("bot-message");

        const formattedHTML = marked.parse(content);

        message.innerHTML = DOMPurify.sanitize(formattedHTML);
    }

    chatArea.appendChild(message);

    chatArea.scrollTop = chatArea.scrollHeight;
}


// Send message to Flask backend
async function sendMessage(message) {

    if (!message.trim()) return;

    addMessage("user", message);

    const historyForRequest = [...conversationHistory];

    conversationHistory.push({
        role: "user",
        content: message
    });

    userInput.value = "";
    sendBtn.disabled = true;
    sendBtn.textContent = "Thinking...";

    try {

        const response = await fetch("/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                mode: currentMode,
                history: historyForRequest
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        // Display AI response
        addMessage("assistant", data.reply);

        conversationHistory.push({
            role: "assistant",
            content: data.reply
        });

        // Display tokenization and cost analysis
        usageInfo.replaceChildren();

        const heading = document.createElement("strong");
        heading.textContent = "Tokenization & Cost Analysis";
        usageInfo.appendChild(heading);

        const stats = document.createElement("div");

        stats.style.marginTop = "10px";
        stats.style.lineHeight = "1.8";
        stats.style.whiteSpace = "pre-line";

        stats.textContent =
            `API Input Tokens: ${data.input_tokens}\n` +
            `API Output Tokens: ${data.output_tokens}\n` +
            `Total API Tokens: ${data.total_tokens}\n` +
            `User Text Tokens: ${data.user_token_count}\n` +
            `AI Response Tokens: ${data.answer_token_count}\n` +
            `Input Cost: $${data.input_cost.toFixed(8)}\n` +
            `Output Cost: $${data.output_cost.toFixed(8)}\n` +
            `Estimated Total Cost: $${data.total_cost.toFixed(8)}`;

        usageInfo.appendChild(stats);

        // Display individual user input tokens
        const tokenHeading = document.createElement("strong");

        tokenHeading.textContent = "User Input Token Breakdown";
        tokenHeading.style.display = "block";
        tokenHeading.style.marginTop = "18px";

        usageInfo.appendChild(tokenHeading);

        const tokenDisplay = document.createElement("pre");

        tokenDisplay.textContent = JSON.stringify(
            data.user_tokens,
            null,
            2
        );

        tokenDisplay.style.background = "#f1f5f9";
        tokenDisplay.style.color = "#1e293b";
        tokenDisplay.style.padding = "12px";
        tokenDisplay.style.borderRadius = "8px";
        tokenDisplay.style.whiteSpace = "pre-wrap";
        tokenDisplay.style.overflowWrap = "anywhere";
        tokenDisplay.style.textAlign = "left";
        tokenDisplay.style.marginTop = "8px";

        usageInfo.appendChild(tokenDisplay);

    } catch (error) {

        addMessage("assistant", "Error: " + error.message);

    } finally {

        sendBtn.disabled = false;
        sendBtn.textContent = "Send ➤";
        userInput.focus();
    }
}


// Form submission
chatForm.addEventListener("submit", event => {

    event.preventDefault();

    const message = userInput.value.trim();

    if (message) {
        sendMessage(message);
    }
});


// Suggested questions
document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {
        sendMessage(button.dataset.message);
    });

});
