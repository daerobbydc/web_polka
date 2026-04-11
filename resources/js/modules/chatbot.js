/**
 * AI Chatbot Module
 * Handles interaction with Gemini AI via Laravel backend
 */

import { animate } from 'animejs';

export function initChatbot() {
    const trigger = document.getElementById('chatbotTrigger');
    const window = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('closeChatbot');
    const form = document.getElementById('chatbotForm');
    const input = document.getElementById('chatbotInput');
    const messagesContainer = document.getElementById('chatbotMessages');
    const loading = document.getElementById('chatbotLoading');

    if (!trigger || !window) return;

    let isOpen = false;
    let chatHistory = []; // Format: {role: 'user'|'model', content: 'text'}

    // Toggle Chatbot
    trigger.addEventListener('click', () => {
        isOpen = !isOpen;
        if (isOpen) {
            window.classList.add('active');
            input.focus();
            // Animate window entrance
            animate(window, {
                translateY: [20, 0],
                opacity: [0, 1],
                scale: [0.95, 1],
                duration: 400,
                easing: 'easeOutQuart'
            });
        } else {
            closeChat();
        }
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeChat();
    });

    function closeChat() {
        isOpen = false;
        animate(window, {
            translateY: [0, 20],
            opacity: [1, 0],
            scale: [1, 0.95],
            duration: 300,
            easing: 'easeInQuart',
            complete: () => window.classList.remove('active')
        });
    }

    // Handle Form Submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const message = input.value.trim();
        if (!message) return;

        // Add user message to UI
        addMessage(message, 'user');
        input.value = '';

        // Show loading
        loading.style.display = 'block';
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        try {
            const response = await fetch('/api/chatbot/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    message: message,
                    history: chatHistory.slice(-10) // Send last 10 messages for context
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Add AI response to history and UI
                addMessage(data.message, 'bot');
                chatHistory.push({ role: 'user', content: message });
                chatHistory.push({ role: 'model', content: data.message });
            } else {
                addMessage(data.error || 'Terjadi kesalahan. Coba lagi nanti.', 'bot');
            }
        } catch (error) {
            console.error('Chatbot Error:', error);
            addMessage('Koneksi terputus. Pastikan Anda terhubung ke internet.', 'bot');
        } finally {
            loading.style.display = 'none';
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    });

    /**
     * Add a message to the chat window
     * @param {string} text - The message text
     * @param {'user'|'bot'} sender - The sender type
     */
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        // Simple markdown-like bold support
        const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                 .replace(/\n/g, '<br>');
        
        messageDiv.innerHTML = formattedText;
        messagesContainer.appendChild(messageDiv);
        
        // Animate message apparition
        animate(messageDiv, {
            translateY: [10, 0],
            opacity: [0, 1],
            duration: 400,
            easing: 'easeOutCubic'
        });

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}
