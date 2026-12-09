# Protótipo ConectaTreina

Protótipo navegável em React, conforme o [PDR](../PDR_ConectaTreina.md).

## Abrir

Abra `dist/index.html` com dois cliques. É um arquivo único, com React, estilos, dados e marca embutidos, e funciona sem servidor e sem internet. Ele abre na tela de login com as credenciais de demonstração preenchidas. Depois do login, o Início mostra o botão **Começar Ambientação**, o **Guia da Lia** e os atalhos por tópico. Na primeira visita, as trilhas aparecem com progresso zerado. O e-mail de demonstração fica em `CONFIG.perfilDemo`, em `src/dados.js`.

## Editar o conteúdo

Todo o conteúdo está em `src/dados.js`:

| Estrutura | O que define |
| --- | --- |
| `CONTEUDOS` | Os materiais. Cada um tem `id`, `titulo`, `descricao`, `categoria`, `tema`, `celula`, `formato`, `publico`, `versao`, `atualizadoEm`, `responsavel` e `recurso`. |
| `TRILHAS` | As trilhas e suas etapas. As etapas apontam para os conteúdos pelo `conteudoId`. |
| `ATIVIDADES` | Quiz, jogo, prova e prática. |
| `DESTAQUES` | Dúvida, Novidade do mês, Espaço interativo e fila editorial (a novidade aparece no Início; tudo aparece no sino de Novidades do cabeçalho). São os textos que ficavam entre colchetes no slide 9. |
| `FAQS`, `EVENTOS`, `ANIVERSARIANTES` | Conteúdo da tela de Interação. |
| `MURAL` | Desafio, categorias e post-its fictícios que aparecem no mural da turma. |
| `CUIDADOS`, `HUMORES`, `DICAS_SEMANAIS`, `PAUTA_BEM_ESTAR` | Conteúdo do Pausa para Cuidar. A dica exibida é a mais recente cuja `semanaInicio` já passou. |
| `PROGRESSO_INICIAL` | O estado em que a demonstração abre. |

Para alterar um título, uma versão ou um destaque, edite `src/dados.js` e gere o arquivo novamente. Todas as telas leem o mesmo item. Durante a apresentação, a tela **Catálogo e destaques** faz a mesma troca ao vivo. Essa troca fica só no navegador, e **Reiniciar demonstração** a desfaz.

Os tópicos do Início e do cabeçalho, incluindo suas cores e destinos relacionados, ficam em `src/topicos.js`.

## Gerar e verificar

```
npm install
npm test        # checa o catálogo, as referências, a busca e as trilhas
npm run build   # gera dist/index.html
```

## O que fica guardado no navegador

Ficam guardados só o progresso fictício (etapas concluídas e vídeos vistos), as edições feitas no catálogo, as preferências do player e a escolha de pausar as animações da Lia. A escolha de humor do Pausa para Cuidar existe apenas enquanto aquela tela está aberta. Ela não vai para o armazenamento, para o endereço da página nem para a rede.

O endereço `#mural` abre o mural após o login. Durante a sessão, as publicações e os comentários acompanham a pessoa ao navegar pelo protótipo. Ao recarregar a página, sair ou reiniciar a demonstração, o mural volta aos post-its de exemplo.
