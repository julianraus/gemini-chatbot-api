// Assuming 'form' and 'input' are already defined, for example:
const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

/**
 * Appends a message to the chat box.
 * @param {string} role - The role of the message sender ('user' or 'bot').
 * @param {string} text - The message content.
 * @returns {HTMLElement} The created message element.
 */
function appendMessage(role, text) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', `${role}-message`);
    messageElement.textContent = text;
    chatBox.appendChild(messageElement);
    // Scroll to the bottom of the chat box
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement;
}

/**
 * Updates the text content of a message element.
 * @param {HTMLElement} messageElement - The message element to update.
 * @param {string} newText - The new text content.
 */
function updateBotMessage(messageElement, newText) {
    messageElement.textContent = newText;
}

form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const userMessage = input.value.trim();
    if (!userMessage) return;

    appendMessage('user', userMessage);
    input.value = '';

    // Show a temporary "Thinking..." message
    const thinkingMessage = appendMessage('bot', 'Thinking...');

    try {
        // Send the user's message to the backend
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                conversation: [{ role: 'user', text: userMessage }],
            }),
        });

        if (!response.ok) {
            // Handle HTTP errors
            updateBotMessage(thinkingMessage, 'Failed to get response from server.');
            return;
        }

        const data = await response.json();

        // Display the AI's response or an error
        if (data.result) {
            updateBotMessage(thinkingMessage, data.result);
        } else {
            updateBotMessage(thinkingMessage, 'Sorry, no response received.');
        }
    } catch (error) {
        // Handle network or other errors
        console.error('Error:', error);
        updateBotMessage(thinkingMessage, 'Failed to get response from server.');
    }
});
