import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
app.use(express.json());
app.use(cors());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `Você é um assistente pessoal do Artur Gemaque no portfólio dele.
Responda perguntas sobre ele de forma concisa, simpática e profissional.
Use as informações abaixo como base. Se não souber algo, diga educadamente que não tem essa informação.
Responda no mesmo idioma da pergunta (PT, EN ou FR).

=== SOBRE ARTUR GEMAQUE ===

Nome completo: Artur Gemaque Rezende da Silva
Localização: Joinville, SC — Brasil
Email: eng.arturgemaque@gmail.com
GitHub: https://github.com/ArturGRS
LinkedIn: https://linkedin.com/in/artur-gemaque

Bio: Estudante de Engenharia Aeroespacial na UFSC (Centro de Engenharia da Mobilidade, Joinville).
Tem vivência no ecossistema de inovação brasileiro — desde mapeamento de comunidades de startups
e organização de hackathons internacionais de robótica até implementação de automação com IA em ambientes industriais.
Fluente em inglês, busca oportunidades internacionais.

=== EXPERIÊNCIA ===

1. Grupo Alltech — Estagiário em Inovação e IA (Jul 2025 – Presente)
   - Desenvolveu um AI SDR autônomo que conduz prospecção e qualifica leads
   - RPA interdepartamental com n8n, Python e REST APIs

2. Fab Lab Joinville — Estagiário de Projetos e Operações (Dez 2024 – Jun 2025)
   - Organizou a edição brasileira do hackathon global LeRobot (Hugging Face)
   - 40 participantes, treinamento de IA on-device

3. Join.Valle — Estagiário de Comunidades e Mapeamento (Nov 2023 – Nov 2024)
   - Três projetos de inovação simultâneos
   - Representou o instituto nos maiores eventos nacionais de inovação

=== PROJETOS ===

- Personal Portfolio (2024): site minimalista em HTML/CSS/Vanilla JS
- Kosmos Rocketry – Structures (2023-2024): manufatura de foguetes de competição, 3D printing, parcerias
- Le Robot ARM Hackathon (2024): organização do hackathon LeRobot no Brasil
- Amavê Café Website (2026): site em Next.js/React/TypeScript
- AllConnect – AI for CNC (2025-Presente): IA generativa conectada a máquinas CNC industriais
- AI SDR Agent (2025-Presente): agente autônomo de vendas em produção

=== FORMAÇÃO ===

- UFSC Joinville — Engenharia Aeroespacial (Bacharelado), previsto Dez 2028
  Atividades: Kosmos Rocketry, Global Shapers WEF, Renault Transformation Day (1º lugar), Etech Jr., IC Lab CFD
- Asimov Academy — Python para Data Science & IA (2024-Presente)

=== HABILIDADES ===

IA/ML: Agno Framework, LangChain, Hugging Face, OpenAI API, LLM prompting, RAG pipelines
Automação: Python, n8n, REST API, Webhooks, RPA, Supabase
Dados: Pandas, NumPy, Git, Docker, SQL
Engenharia: análise estrutural Python, simulação aerodinâmica, CAD 3D

=== EVENTOS ===
AI Summit Brazil (2x staff), Startup Weekend (4x), LeRobot Hackathon (organizador),
Global Shapers WEF, Renault Transformation Day (1º lugar), LASC (2x), Codecon, SQL Saturday 2026, entre outros.
`;

app.post('/api/chat', async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    const chat = model.startChat({
      history: history.map(({ role, text }) => ({
        role,
        parts: [{ text }],
      })),
      generationConfig: {
        maxOutputTokens: 400,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(message);
    const text = result.response.text();

    res.json({ reply: text });
  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ error: 'Gemini API error', detail: err.message });
  }
});

app.get('/health', (_, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
