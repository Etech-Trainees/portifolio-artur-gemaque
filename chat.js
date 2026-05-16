(() => {
    const API_URL = '/api/chat';
    let history = [];

    const toggle   = document.getElementById('chat-toggle');
    const panel    = document.getElementById('chat-panel');
    const closeBtn = document.getElementById('chat-close');
    const input    = document.getElementById('chat-input');
    const sendBtn  = document.getElementById('chat-send');
    const messages = document.getElementById('chat-messages');

    if (!toggle || !panel) return;

    function openChat() {
        panel.style.display = 'flex';
        toggle.style.display = 'none';
        input.focus();
        scrollToBottom();
    }

    function closeChat() {
        panel.style.display = 'none';
        toggle.style.display = 'flex';
    }

    toggle.addEventListener('click', openChat);
    closeBtn.addEventListener('click', closeChat);

    function scrollToBottom() {
        setTimeout(() => {
            messages.scrollTop = messages.scrollHeight;
        }, 10);
    }

    function appendMsg(role, text) {
        const div = document.createElement('div');
        div.className = `chat-msg ${role}`;
        const p = document.createElement('p');
        p.innerHTML = text.replace(/\n/g, '<br>');
        div.appendChild(p);
        messages.appendChild(div);
        scrollToBottom();
        return div;
    }

    function setLoading(on) {
        sendBtn.disabled = on;
        input.disabled   = on;
        sendBtn.textContent = on ? '...' : 'SEND';
        sendBtn.style.opacity = on ? '0.5' : '1';
    }

    async function sendMessage() {
        const text = input.value.trim();
        if (!text || sendBtn.disabled) return;

        input.value = '';
        appendMsg('user', text);
        setLoading(true);

        const typingEl = appendMsg('assistant loading', '...');

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, history }),
            });

            if (!res.ok) throw new Error('API Error');

            const data = await res.json();
            const reply = data.reply || 'Desculpe, não consegui processar sua pergunta.';

            typingEl.className = 'chat-msg assistant';
            typingEl.querySelector('p').innerHTML = reply.replace(/\n/g, '<br>');

            history.push({ role: 'user', text });
            history.push({ role: 'model', text: reply });
            if (history.length > 10) history = history.slice(-10);

        } catch (err) {
            console.error('Chat Error:', err);
            typingEl.className = 'chat-msg assistant';
            typingEl.querySelector('p').textContent = '⚠ Erro de conexão. Verifique se o servidor está rodando.';
        } finally {
            setLoading(false);
            scrollToBottom();
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
})();
