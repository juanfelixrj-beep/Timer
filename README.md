# Timer - Cronômetro Web

Um projeto simples e elegante de cronômetro desenvolvido com HTML, CSS e JavaScript vanilla. A aplicação oferece uma interface intuitiva e responsiva para medir o tempo de forma precisa.

## 📋 Descrição do Projeto

Este é um **cronômetro digital (stopwatch)** que permite aos usuários:
- Iniciar e pausar a contagem do tempo
- Visualizar o tempo decorrido com precisão de centésimos de segundo
- Resetar o contador para zero

O projeto foi desenvolvido com tecnologias web fundamentais (sem frameworks externos) para fins educacionais e de portabilidade máxima.

## 🎯 Funcionalidades

### Iniciar/Pausar
- Clique no botão **"Start"** para iniciar a contagem
- O botão muda para **"Stop"** durante a contagem
- Clique em **"Stop"** para pausar o cronômetro
- Você pode retomar a contagem a partir do ponto em que parou

### Resetar
- Clique no botão **"Reset"** para zerrar o cronômetro
- Retorna o tempo para 0.00 segundos
- O estado pausa automaticamente ao resetar

### Precisão
- Atualização a cada 10 milissegundos (0.01 segundos)
- Exibição com duas casas decimais (centésimos de segundo)

## 📁 Estrutura do Projeto

```
Timer/
├── index.html          # Estrutura HTML da aplicação
├── style.css          # Estilos e layout da interface
├── script.js          # Lógica e interatividade (JavaScript)
└── preview/           # Pasta com arquivos de preview/visualização
```

### Arquivo `index.html`
Contém a estrutura markup da aplicação:
- Importação da fonte "Inter" do Google Fonts
- Um container centralizado que ocupa toda a viewport
- Um elemento de conteúdo com título, display de tempo e botões
- Ligação com os arquivos CSS e JavaScript

**Elementos principais:**
- `#counting` - Elemento que exibe o tempo atual
- `#actions` - Botão para iniciar/pausar
- `#reset` - Botão para resetar o cronômetro

### Arquivo `style.css`
Define toda a aparência visual da aplicação:

**Esquema de cores:**
- Fundo principal: Cinza escuro (rgb(122, 122, 122))
- Botão de ação: Laranja vibrante (#ff9900)
- Botão reset: Cinza escuro (rgb(69, 69, 69))
- Display: Cinza claro (rgb(148, 148, 148))

**Layout:**
- Usa Flexbox para centralizar o container
- Grid para organizar elementos dentro do content
- Altura 100vh e largura 100vw para ocupar toda a tela
- Sombra preta para profundidade (box-shadow)

**Estilização dos botões:**
- Largura: 150px
- Altura: 50px
- Sem borda (border: none)
- Bordas arredondadas (border-radius: 5px)
- Cursor muda para pointer ao passar sobre eles

### Arquivo `script.js`
Implementa toda a lógica funcional do cronômetro:

**Variáveis principais:**
- `btn_actions` - Referência ao botão de iniciar/pausar
- `btn_reset` - Referência ao botão de reset
- `counter` - Elemento que exibe o tempo
- `counting` - Flag que indica se o cronômetro está ativo
- `count` - Valor numérico do tempo (em segundos)

**Funções:**
- `render_count()` - Atualiza a exibição do tempo (não utilizada atualmente)
- `make_count()` - Incrementa o contador a cada 10ms e atualiza a tela recursivamente

**Fluxo de execução:**
1. Ao clicar em "Start", a função `make_count()` é chamada em loop
2. A variável `count` aumenta em 0.01 a cada iteração
3. O tempo é exibido com 2 casas decimais
4. Um `setTimeout` de 10ms controla a velocidade de atualização
5. Quando "Stop" é clicado, o loop para mas o valor é preservado
6. "Reset" limpa o contador e para a contagem

## 🚀 Como Usar

### Demo Online
Você pode testar a aplicação online em: [https://timer-wznd.onrender.com](https://timer-wznd.onrender.com)

### Abrir a aplicação localmente
1. Abra o arquivo `index.html` em um navegador web moderno
2. Você verá a interface do cronômetro com display em 0.00

### Operar o cronômetro
1. **Iniciar:** Clique no botão "Start" (laranja)
2. **Pausar:** Clique no botão "Stop" (que substitui "Start" durante a contagem)
3. **Resumir:** Clique em "Start" novamente para continuar de onde parou
4. **Resetar:** Clique no botão "Reset" (cinza) para zerrar tudo

## 💻 Tecnologias Utilizadas

- **HTML5** - Estrutura da aplicação
- **CSS3** - Styling e layout com Flexbox/Grid
- **JavaScript Vanilla (ES6)** - Lógica e manipulação do DOM
- **Google Fonts** - Tipografia (fonte Inter)

## 🎨 Design e UX

A interface foi projetada com foco em:
- **Clareza** - Elementos bem definidos e espaçamento adequado
- **Acessibilidade** - Botões grandes e facilmente clicáveis
- **Responsividade** - Ocupa 100% da viewport
- **Visual apelativo** - Cores contrastantes e sombras para profundidade

## Screenshot

![Image](preview/image.png)

## 📋 Especificações Técnicas

| Aspecto | Detalhe |
|---------|---------|
| **Precisão** | 0.01 segundos (centésimos) |
| **Intervalo de atualização** | 10 milissegundos |
| **Fonte padrão** | Inter (Google Fonts) |
| **Tamanho de fonte** | 20px (padrão) |
| **Dimensões do container** | 500px × 400px |
| **Viewport** | 100vw × 100vh |

## 🔄 Fluxo de Funcionamento

```
Página Carregada
      ↓
[Contador em 0.00]
      ↓
Usuário clica "Start"
      ↓
counting = true
      ↓
make_count() é chamada
      ↓
count += 0.01 a cada 10ms
      ↓
Display atualiza com formato .toFixed(2)
      ↓
setTimeout chama make_count() novamente
      ↓
Usuário clica "Stop" OU "Reset"
      ↓
counting = false (loop para)
Reset também retorna count a 0.00
```

## 🐛 Notas Técnicas

- A função `make_count()` usa recursão com `setTimeout` em vez de `setInterval` para melhor controle
- A verificação `if(!counting)` no início de `make_count()` permite pausar o cronômetro
- O método `.toFixed(2)` garante exatamente 2 casas decimais na exibição
- O método `.toString()` converte o número para string para exibição no DOM

## 📝 Possíveis Melhorias Futuras

- Adicionar suporte a laps/voltas
- Converter para modo de timer regressivo
- Adicionar som de alarme
- Exportar histórico de tempos
- Suporte a temas (claro/escuro)
- Persistência de dados com localStorage
- Responsividade melhorada para dispositivos móveis

## 📄 Licença

Este é um projeto de código aberto para fins educacionais.

---

**Desenvolvido como um projeto de prática em desenvolvimento web.**
