document.addEventListener('DOMContentLoaded', () => {
    // Seletores de Elementos
    const userInput = document.getElementById('user-input');
    const systemPromptInput = document.getElementById('system-prompt');
    const btnGenerate = document.getElementById('btn-generate');
    const btnClear = document.getElementById('btn-clear');
    const btnConfig = document.getElementById('btn-config');
    const btnSaveConfig = document.getElementById('save-config');
    const btnCopy = document.getElementById('btn-copy');
    const configPanel = document.getElementById('config-panel');
    const resultContainer = document.getElementById('result-container');
    const outputText = document.getElementById('output-text');
    const loader = document.getElementById('loader');
    const btnText = btnGenerate.querySelector('.btn-text');

    // Inicialização
    systemPromptInput.value = localStorage.getItem('pm_system_prompt') || CONFIG.DEFAULT_SYSTEM_PROMPT;

    // --- Funções de Interface ---

    const toggleLoader = (isLoading) => {
        if (isLoading) {
            loader.classList.remove('hidden');
            btnText.textContent = 'PROCESSANDO...';
            btnGenerate.disabled = true;
            btnGenerate.style.opacity = '0.7';
        } else {
            loader.classList.add('hidden');
            btnText.textContent = 'GERAR PROMPT MESTRE';
            btnGenerate.disabled = false;
            btnGenerate.style.opacity = '1';
        }
    };

    const showResult = (text) => {
        outputText.textContent = text;
        resultContainer.classList.remove('hidden');
        resultContainer.classList.add('visible');
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    // --- Lógica da API ---

    async function callOpenRouter(prompt) {
        const sysPrompt = systemPromptInput.value || CONFIG.DEFAULT_SYSTEM_PROMPT;
        
        // Verifica se a chave da API foi inserida
        if (!CONFIG.OPENROUTER_API_KEY || CONFIG.OPENROUTER_API_KEY === "SUA_CHAVE_API_AQUI") {
            throw new Error("Chave da API do OpenRouter não configurada. Por favor, edite o arquivo config.js");
        }

        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${CONFIG.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "model": CONFIG.MODEL,
                    "messages": [
                        { "role": "system", "content": sysPrompt },
                        { "role": "user", "content": prompt }
                    ],
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error("API Error Response:", errorData);
                throw new Error(errorData.error?.message || `Erro HTTP: ${response.status}`);
            }

            const data = await response.json();
            return data.choices[0].message.content;

        } catch (error) {
            console.error("Erro ao chamar a API do OpenRouter:", error);
            // Lança o erro novamente para ser pego pelo bloco catch no event listener
            throw error;
        }
    }

    // --- Event Listeners ---

    // Gerar Prompt
    btnGenerate.addEventListener('click', async () => {
        const text = userInput.value.trim();
        
        if (!text) {
            alert('Por favor, descreva o que você deseja criar.');
            return;
        }

        toggleLoader(true);
        resultContainer.classList.remove('visible');
        
        try {
            const result = await callOpenRouter(text);
            showResult(result);
        } catch (error) {
            showResult(`Ocorreu um erro ao gerar o prompt:\n\n${error.message}\n\nVerifique sua chave de API no arquivo config.js e a conexão com a internet.`);
        } finally {
            toggleLoader(false);
        }
    });

    // Limpar
    btnClear.addEventListener('click', () => {
        userInput.value = '';
        resultContainer.classList.remove('visible');
        setTimeout(() => {
            resultContainer.classList.add('hidden');
            outputText.textContent = '';
        }, 300);
    });

    // Copiar
    btnCopy.addEventListener('click', () => {
        const text = outputText.textContent;
        if (!text) return;

        navigator.clipboard.writeText(text).then(() => {
            const originalHTML = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="fas fa-check"></i> Copiado!';
            btnCopy.disabled = true;
            
            setTimeout(() => {
                btnCopy.innerHTML = originalHTML;
                btnCopy.disabled = false;
            }, 2000);
        });
    });

    // Configurações
    btnConfig.addEventListener('click', () => {
        configPanel.classList.toggle('visible');
    });

    btnSaveConfig.addEventListener('click', () => {
        localStorage.setItem('pm_system_prompt', systemPromptInput.value);
        alert('Configuração de System Prompt salva com sucesso!');
        configPanel.classList.remove('visible');
    });
});
