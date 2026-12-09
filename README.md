# ConectaTreina · Biblioteca Digital de Aprendizagem

Protótipo navegável de uma biblioteca digital de aprendizagem para a Central IT.

**[Abrir o protótipo](https://vinriibeiro.github.io/conectatreina/)**

O protótipo abre no navegador, no computador ou no celular, sem instalar nada. Ele abre numa tela de login com o acesso de demonstração já preenchido (é só clicar em **Entrar**) e começa zerado: nenhuma etapa das trilhas vem concluída.

## O que dá para ver

- **Login** de demonstração com a recepção animada da Lia e controle de pausa, no computador e no celular.
- **Início** com boas-vindas, **Começar Ambientação**, etapas clicáveis e atalhos que mudam conforme o tópico selecionado.
- **Guia da Lia**, na abertura e no menu do perfil, para começar uma trilha, buscar materiais ou praticar. Ao abrir o guia, a Lia se apresenta com uma animação. No Início, ela completa o aceno, descansa por 10 segundos e repete. Há um controle de pausa e suporte à preferência por movimento reduzido.
- Cabeçalho com menu **Tópicos**, sino de **Novidades** e menu do perfil (com **Sair**).
- **Minhas trilhas**: Ambientação (4 etapas) e Capacitação Continuada (3 etapas). Concluir uma etapa avança o progresso.
- **Biblioteca** com busca, que ignora acentos, e filtros por categoria, tema, célula, formato e público.
- **Vídeos e tutoriais** com player, legenda e transcrição.
- **Quizzes e jogos**, **Provas e avaliações** (prova simulada).
- **Interação**: mural da turma com desafio de atendimento, post-its por categoria e comentários, além de dúvidas frequentes, calendário, aniversariantes, avaliação de treinamento e sugestão de tema.
- **Pausa para Cuidar**: dicas de bem-estar, escolha de humor que não é guardada e dica da semana.
- **Catálogo e destaques** e **Reiniciar demonstração**, no menu do perfil (canto superior direito).

Nomes, materiais, datas e avaliações são fictícios. O progresso fica salvo só no navegador de quem abre o protótipo.

Para testar o mural, entre no protótipo e abra **Interação → Mural da turma**. O botão **Compartilhar** fornece o link direto para o mural. Post-its e comentários ficam disponíveis durante a sessão de demonstração de cada pessoa.

## Conteúdo do repositório

| Caminho | O que é |
| --- | --- |
| `docs/index.html` | O protótipo publicado (arquivo único, funciona também com dois cliques) |
| `prototipo/` | Código-fonte (React + esbuild), dados editáveis e testes. Veja `prototipo/LEIAME.md` |
| `prototipo/src/midia/conect-treina.png`, `simbolo-conectatreina-v2.svg` | Imagem original da marca e ícone do navegador |

## Atualizar o protótipo

```
cd prototipo
npm install
npm test
npm run build
```

O `npm run build` gera `prototipo/dist/index.html` e atualiza `docs/index.html`. Depois de enviar ao GitHub, a página publicada se atualiza sozinha em alguns minutos.
