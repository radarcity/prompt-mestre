# PROMPT MESTRE

## Gerador de Prompts Premium com IA

Bem-vindo ao **PROMPT MESTRE**, uma plataforma web desenvolvida para transformar suas ideias simples em prompts profissionais, altamente estruturados e otimizados para modelos de Inteligência Artificial. Com um design moderno, responsivo e focado na experiência do usuário, o PROMPT MESTRE utiliza a potência do modelo `anthropic/claude-3.5-sonnet` via OpenRouter para entregar resultados de alta qualidade.

--- 

### 🚀 Funcionalidades

*   **Geração de Prompts Inteligente**: Converta descrições curtas em prompts detalhados e eficazes.
*   **Personalização do System Prompt**: Ajuste o comportamento da IA para atender às suas necessidades específicas.
*   **Interface Intuitiva**: Design clean e premium, com foco na usabilidade mobile-first.
*   **Cópia Rápida**: Copie o prompt gerado para a área de transferência com um único clique.
*   **Feedback Visual**: Indicadores de carregamento e mensagens claras para uma experiência suave.

### 🛠️ Tecnologias Utilizadas

*   **HTML5**: Estrutura semântica do conteúdo.
*   **CSS3**: Estilização moderna com variáveis CSS, flexbox, grid e efeitos de vidro (glassmorphism).
*   **JavaScript (ES6+)**: Lógica de interação, chamadas à API e manipulação do DOM.
*   **OpenRouter API**: Para integração com modelos de IA (especificamente `anthropic/claude-3.5-sonnet`).
*   **Font Awesome**: Biblioteca de ícones.
*   **Google Fonts**: Fontes `Inter` e `Outfit` para tipografia premium.

--- 

### ⚙️ Como Rodar Localmente

Para configurar e executar o projeto em sua máquina local, siga os passos abaixo:

1.  **Clone o Repositório**:
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd prompt-mestre
    ```

2.  **Configuração da Chave da API**:
    Este projeto utiliza a API do OpenRouter. Você precisará de uma chave de API para que a funcionalidade de geração de prompts funcione.
    
    *   Abra o arquivo `config.js` na raiz do projeto.
    *   Localize a linha `OPENROUTER_API_KEY: "SUA_CHAVE_API_AQUI"` e substitua `"SUA_CHAVE_API_AQUI"` pela sua chave real do OpenRouter. A chave fornecida na solicitação inicial já foi inserida no `config.js` gerado, mas é importante saber onde alterá-la se necessário.
    
    > **Segurança da API**: Para ambientes de produção, é altamente recomendável não expor sua chave de API diretamente no código frontend. Considere implementar um backend simples (Node.js, Python, etc.) ou uma função serverless (AWS Lambda, Google Cloud Functions) para intermediar as chamadas à API do OpenRouter, protegendo assim sua chave.

3.  **Abra no Navegador**:
    Após configurar a chave, basta abrir o arquivo `index.html` em seu navegador web preferido. Não é necessário um servidor web para o desenvolvimento local, pois o projeto é puramente frontend.

    *   Navegue até a pasta `prompt-mestre`.
    *   Clique duas vezes no arquivo `index.html` ou arraste-o para a janela do seu navegador.

--- 

### 🌐 Como Hospedar no GitHub Pages

O GitHub Pages é uma ótima opção gratuita para hospedar sites estáticos como o PROMPT MESTRE.

1.  **Crie um Repositório GitHub**:
    *   Faça login no GitHub e crie um novo repositório (ex: `prompt-mestre`).
    *   **Não** inicialize o repositório com um README, `.gitignore` ou licença.

2.  **Envie seu Código para o GitHub**:
    No terminal, dentro da pasta `prompt-mestre` do seu projeto local:
    ```bash
    git init
    git add .
    git commit -m "Initial commit: Projeto Prompt Mestre"
    git branch -M main
    git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
    git push -u origin main
    ```
    *Substitua `SEU_USUARIO` e `SEU_REPOSITORIO` pelos seus dados.*

3.  **Ative o GitHub Pages**:
    *   No seu repositório GitHub, vá em `Settings` (Configurações).
    *   No menu lateral esquerdo, clique em `Pages`.
    *   Em `Source`, selecione `Deploy from a branch`.
    *   Em `Branch`, selecione `main` (ou a branch que você usou) e a pasta `/ (root)`.
    *   Clique em `Save`.

4.  **Acesse seu Site**:
    O GitHub Pages levará alguns minutos para publicar seu site. O endereço estará disponível na mesma seção `Pages` (geralmente `https://SEU_USUARIO.github.io/SEU_REPOSITORIO/`).

--- 

### ⚠️ Considerações de Segurança para Chaves de API em Produção

Conforme mencionado, expor chaves de API diretamente no frontend não é seguro para aplicações em produção. Para o PROMPT MESTRE, que é um projeto estático, a chave é armazenada em `config.js` para simplicidade de demonstração e execução local. 

Para um ambiente de produção seguro, considere as seguintes abordagens:

*   **Backend Proxy**: Crie um servidor backend que receba as requisições do seu frontend, adicione a chave de API e encaminhe para o OpenRouter. O frontend se comunica apenas com seu backend.
*   **Funções Serverless (FaaS)**: Utilize serviços como AWS Lambda, Google Cloud Functions ou Vercel Functions. Sua função serverless atuaria como um proxy seguro, mantendo a chave de API em variáveis de ambiente.

--- 

### 🧑‍💻 Criado por Ninja IA

Este projeto foi desenvolvido com o objetivo de demonstrar a criação de uma aplicação web moderna e funcional, integrando IA para um propósito específico. Sinta-se à vontade para explorar, modificar e aprimorar!
