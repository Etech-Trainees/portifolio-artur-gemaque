(() => {
    const API_URL = '/api/chat';
    let history = [];

    const toggle   = document.getElementById('chat-toggle');
    const panel    = document.getElementById('chat-panel');
    const closeBtn = document.getElementById('chat-close');
    const input    = document.getElementById('chat-input');
    const sendBtn  = document.getElementById('chat-send');
    const messages = document.getElementById('chat-messages');

    if (!toggle) return; // widget not in DOM

    function openChat() {
        panel.classList.add('active');
        toggle.classList.add('hidden');
        input.focus();
        messages.scrollTop = messages.scrollHeight;
    }

    function closeChat() {
        panel.classList.remove('active');
        toggle.classList.remove('hidden');
    }

    toggle.addEventListener('click', openChat);
    closeBtn.addEventListener('click', closeChat);

    function appendMsg(role, text) {
        const div = document.createElement('div');
        div.className = `chat-msg ${role}`;
        const p = document.createElement('p');
        p.innerHTML = text.replace(/\n/g, '<br>');
        div.appendChild(p);
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
        return div;
    }

    function setLoading(on) {
        sendBtn.disabled = on;
        input.disabled   = on;
        sendBtn.textContent = on ? '…' : '↑';
    }

    async function sendMessage() {
        const text = input.value.trim();
        if (!text || sendBtn.disabled) return;

        input.value = '';
        appendMsg('user', text);
        setLoading(true);

        // Show typing indicator
        const typingEl = appendMsg('assistant loading', '...');

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, history }),
            });

            const data = await res.json();
            const reply = data.reply || 'Desculpe, não consegui responder.';

            // Replace typing indicator with real reply
            typingEl.className = 'chat-msg assistant';
            typingEl.querySelector('p').innerHTML = reply.replace(/\n/g, '<br>');

            history.push({ role: 'user', text });
            history.push({ role: 'model', text: reply });
            if (history.length > 20) history = history.slice(-20);

        } catch {
            typingEl.className = 'chat-msg assistant';
            typingEl.querySelector('p').textContent = '⚠ Erro ao conectar. Verifique a API.';
        } finally {
            setLoading(false);
            messages.scrollTop = messages.scrollHeight;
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
