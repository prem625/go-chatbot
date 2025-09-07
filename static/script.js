// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Add a message to the chat
function addMessage(message, isUser = false) {
    const messageWrapper = document.createElement('div');
    messageWrapper.classList.add('message-wrapper');
    messageWrapper.classList.add(isUser ? 'user-wrapper' : 'bot-wrapper');
    
    const avatar = document.createElement('div');
    avatar.classList.add('message-avatar');
    avatar.innerHTML = isUser ? '<i class="fas fa-user"></i>' : '<i class="fas fa-chart-line"></i>';
    
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
    
    const messageContent = document.createElement('div');
    messageContent.classList.add('message-content');
    
    // Use markdown parsing for bot messages
    if (!isUser && typeof marked !== 'undefined') {
        messageContent.innerHTML = marked.parse(message);
    } else {
        messageContent.textContent = message;
    }
    
    const messageTime = document.createElement('div');
    messageTime.classList.add('message-time');
    messageTime.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Add message actions for bot messages
    if (!isUser) {
        const messageActions = document.createElement('div');
        messageActions.classList.add('message-actions');
        messageActions.innerHTML = `
            <button class="action-btn" onclick="copyMessage(this)" title="Copy message">
                <i class="fas fa-copy"></i>
            </button>
        `;
        messageDiv.appendChild(messageActions);
    }
    
    messageDiv.appendChild(messageContent);
    messageDiv.appendChild(messageTime);
    
    messageWrapper.appendChild(avatar);
    messageWrapper.appendChild(messageDiv);
    
    chatMessages.appendChild(messageWrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const typingWrapper = document.createElement('div');
    typingWrapper.classList.add('message-wrapper', 'bot-wrapper');
    typingWrapper.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.classList.add('message-avatar');
    avatar.innerHTML = '<i class="fas fa-chart-line"></i>';
    
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('typing-indicator');
    typingDiv.innerHTML = `
        AI is thinking
        <div class="typing-dots">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    
    typingWrapper.appendChild(avatar);
    typingWrapper.appendChild(typingDiv);
    
    chatMessages.appendChild(typingWrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Send message to the server
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Disable send button
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    
    // Add user message to chat
    addMessage(message, true);
    userInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    try {
        // Send message to the server
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: message })
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        
        // Remove typing indicator
        removeTypingIndicator();
        
        // Add bot response
        addMessage(data.response);
        
    } catch (error) {
        console.error('Error:', error);
        removeTypingIndicator();
        addMessage('Sorry, something went wrong. Please try again later.');
    } finally {
        // Re-enable send button
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
        userInput.focus();
    }
}

// Handle Enter key press
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Copy message functionality
function copyMessage(button) {
    const messageContent = button.closest('.message').querySelector('.message-content');
    const text = messageContent.textContent || messageContent.innerText;
    
    navigator.clipboard.writeText(text).then(() => {
        button.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-copy"></i>';
        }, 2000);
    });
}

// Clear chat functionality
function clearChat() {
    if (confirm('Are you sure you want to clear the chat history?')) {
        chatMessages.innerHTML = `
            <div class="message-wrapper bot-wrapper">
                <div class="message-avatar">
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="message bot-message">
                    <div class="message-content">
                        Welcome to CryptoMentor! I'm your personal trading teacher specializing in cryptocurrency and general trading strategies. I can help you learn technical analysis, risk management, market psychology, and trading fundamentals. What trading topic would you like to explore today?
                    </div>
                    <div class="message-time">Just now</div>
                </div>
            </div>
        `;
    }
}

// Theme toggle functionality
let isDarkMode = false;
function toggleTheme() {
    isDarkMode = !isDarkMode;
    const themeIcon = document.querySelector('.header-btn i.fa-moon, .header-btn i.fa-sun');
    
    if (isDarkMode) {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
    } else {
        document.body.classList.remove('dark-theme');
        themeIcon.className = 'fas fa-moon';
    }
}

// Focus the input field when the page loads
document.addEventListener('DOMContentLoaded', () => {
    userInput.focus();
    
    // Add click event to send button
    sendBtn.addEventListener('click', sendMessage);
    
    // Load theme preference
    const savedTheme = localStorage.getItem('chatbot-theme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }
});

// Save theme preference
window.addEventListener('beforeunload', () => {
    localStorage.setItem('chatbot-theme', isDarkMode ? 'dark' : 'light');
});
