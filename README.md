# Focus Flow 🌱

Um timer Pomodoro simples que faz uma plantinha crescer a cada sessão de foco concluída.

## Como funciona

- **Foco 25min**: sessão de trabalho concentrado.
- **Pausa curta**: 5 minutos de descanso.
- **Pausa longa**: 15 minutos de descanso.

A cada sessão de foco concluída, sua plantinha ganha um novo estágio de crescimento (caule, folhas e, por fim, uma flor). Depois que ela floresce, uma nova plantinha começa a crescer. O progresso é salvo no `localStorage` do navegador.

## Como rodar

Não há dependências ou build. Basta abrir o `index.html` diretamente no navegador:

```bash
open index.html
```

Ou sirva a pasta com qualquer servidor estático, por exemplo:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Estrutura

- `index.html` — marcação e SVG da plantinha
- `style.css` — estilos e tema claro/escuro
- `script.js` — lógica do timer e da evolução da plantinha
