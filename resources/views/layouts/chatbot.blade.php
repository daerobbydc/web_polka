{{-- Chatbot Widget --}}
<livewire:chatbot />

<style>
    /* Trigger Button Styles */
    .chatbot-trigger {
        background: linear-gradient(135deg, #1e3a8a, #3b82f6);
        color: white;
        border: none;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 25px rgba(30, 58, 138, 0.3);
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .chatbot-trigger:hover {
        transform: translateY(-5px) scale(1.05);
        box-shadow: 0 15px 30px rgba(30, 58, 138, 0.4);
    }

    .trigger-text {
        display: none;
    }

    /* Window Styles */
    .chatbot-window {
        position: absolute;
        bottom: 60px;
        right: 0;
        width: 380px;
        height: 550px;
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 24px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        opacity: 0;
        transform: translateY(20px) scale(0.95);
        pointer-events: none;
        transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
    }

    .chatbot-window.active {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
    }

    /* Header */
    .chatbot-header {
        padding: 20px;
        background: linear-gradient(135deg, rgba(30, 58, 138, 0.9), rgba(59, 130, 246, 0.9));
        color: white;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .header-info {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .bot-avatar {
        position: relative;
        width: 40px;
        height: 40px;
        background: white;
        border-radius: 12px;
        padding: 5px;
    }

    .bot-avatar img {
        width: 100%;
        height: 100%;
        object-fit: contain;
    }

    .status-indicator {
        position: absolute;
        bottom: -2px;
        right: -2px;
        width: 12px;
        height: 12px;
        background: #22c55e;
        border: 2px solid #ffffff;
        border-radius: 50%;
    }

    .bot-name {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
    }

    .bot-status {
        margin: 0;
        font-size: 11px;
        opacity: 0.8;
    }

    .close-btn {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s;
    }

    .close-btn:hover {
        background: rgba(255, 255, 255, 0.3);
    }

    /* Messages */
    .chatbot-messages {
        flex: 1;
        padding: 20px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 15px;
        scroll-behavior: smooth;
    }

    .message {
        max-width: 80%;
        padding: 12px 16px;
        border-radius: 18px;
        font-size: 14px;
        line-height: 1.5;
        position: relative;
    }

    .bot-message {
        align-self: flex-start;
        background: white;
        color: #1e293b;
        border-bottom-left-radius: 4px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    }

    .user-message {
        align-self: flex-end;
        background: #1e3a8a;
        color: white;
        border-bottom-right-radius: 4px;
        box-shadow: 0 4px 12px rgba(30, 58, 138, 0.2);
    }

    /* Typing Indicator */
    .chatbot-loading {
        padding: 0 20px 20px;
    }

    .typing-indicator {
        display: flex;
        gap: 4px;
        background: rgba(255, 255, 255, 0.5);
        padding: 10px 15px;
        border-radius: 15px;
        width: fit-content;
    }

    .typing-indicator span {
        width: 6px;
        height: 6px;
        background: #94a3b8;
        border-radius: 50%;
        animation: typing 1s infinite ease-in-out;
    }

    .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
    .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

    @keyframes typing {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }

    /* Input Area */
    .chatbot-input-area {
        padding: 15px 20px;
        background: white;
        border-top: 1px solid #f1f5f9;
    }

    #chatbotForm {
        display: flex;
        gap: 10px;
    }

    #chatbotInput {
        flex: 1;
        border: 1px solid #e2e8f0;
        padding: 10px 15px;
        border-radius: 12px;
        font-size: 14px;
        outline: none;
        transition: border 0.2s;
    }

    #chatbotInput:focus {
        border-color: #3b82f6;
    }

    .send-btn {
        background: #1e3a8a;
        color: white;
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
    }

    .send-btn:hover {
        background: #1e40af;
        transform: scale(1.05);
    }

    /* Animations */
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .message {
        animation: fadeIn 0.3s ease-out forwards;
    }

    /* Mobile Responsive */
    @media (max-width: 480px) {
        .chatbot-wrapper {
            bottom: 20px;
            right: 20px;
            left: auto; /* Remove full width */
        }
        
        #aiChatbot {
            right: 20px !important;
            bottom: 20px !important;
        }

        .chatbot-trigger {
            width: 50px;
            height: 50px;
            border-radius: 50%;
        }

        .chatbot-window {
            width: calc(100vw - 40px);
            height: 70vh;
            right: 0;
            bottom: 70px;
        }
    }
</style>

