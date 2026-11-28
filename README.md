# Nexo

Protótipo local do tema Código de Sobrevivência: monitoramento visual de água e energia em Santa Aurora, uma cidade fictícia.

## Abrir

No Windows, dê dois cliques em `Abrir Nexo.cmd`, ou abra `index.html` no navegador. Não há instalação, bibliotecas externas, mapas remotos ou necessidade de internet. A fonte Public Sans está incluída em `assets`, com sua licença OFL.

Opcionalmente, com Node.js instalado, execute `node server.mjs` nesta pasta e abra http://127.0.0.1:4173.

## Roteiro para apresentação

A aplicação começa em uma home com a estética Deep Sea Oasis da referência fornecida. Clique em Explorar a solução para entrar no centro de operações. O link Início ou a marca Nexo retorna à home.

A revisão mais recente clareia as superfícies para azul-gelo e verde suave. A entrada na solução, inclusive pelo link direto `#operacao`, revela o mapa com nuvens se abrindo por aproximadamente 1,45 s; Escape pula a transição. O robozinho fica em uma caixinha na lateral direita, e o chat é contido no inspetor.

1. Comece na rede de energia e selecione Rua das Acácias. Observe o cabo interrompido e as unidades afetadas.
2. Clique em Enviar equipe de reparo. O veículo percorre as ruas e, em cerca de 16 segundos, conclui o reparo.
3. Observe a reconexão, o fluxo restabelecido e a atualização dos indicadores.
4. Alterne para Água. As linhas e os fluxos mudam, e o painel passa a mostrar pressão em vez de tensão.
5. Use o botão + ao lado de Ocorrências para introduzir outra falha. Arraste o mapa para explorar e use os controles de zoom; no celular, selecionar uma ocorrência aproxima o trecho automaticamente.
6. Abra Equipes para acompanhar a disponibilidade, e use Reiniciar demo antes de outra apresentação.
7. Abra a aba Nexo IA ou o botão Copiloto IA. Pergunte sobre prioridades, as duas redes ou equipes. A recomendação pode abrir uma ocorrência para você confirmar o envio da equipe. A tecla N alterna o copiloto fora dos campos de texto.
8. O robozinho na lateral direita também abre o chat nas duas redes; seu símbolo muda entre energia e água. Observe carros lentos nas faixas de circulação e pedestres nas calçadas. As rupturas têm faíscas elétricas ou vazamento com ondas. O botão de animações, no rodapé da home e da operação, controla todos esses movimentos.
9. Em Equipes, conheça os quatro personagens: Faísca (Elétrica 01, alicate), Farol (Elétrica 02, multímetro), Maré (Hidráulica 01, chave de manutenção) e Nascente (Hidráulica 02, válvula). A disponibilidade e o local do atendimento continuam refletindo os despachos simulados. O personagem da equipe selecionada também aparece no inspetor.

## Animações no celular

Na primeira visita, o Nexo respeita a preferência de movimento reduzido do dispositivo. Nesse caso, o botão do rodapé mostra **Ativar animações**. Toque nele para assistir à demonstração completa, com carros, pedestres, trajetos das equipes, efeitos de ruptura e nuvens. Para rever as nuvens, volte ao início e entre novamente na solução.

A escolha entre animar e pausar fica salva neste navegador, quando o armazenamento está disponível. Os botões da home e da operação permanecem sincronizados. Ao voltar à aba ou restaurar a página pelo histórico, o tráfego retoma sem acelerar para compensar o tempo ausente. Apenas o mapa visível recebe atualizações de tráfego a cada quadro.

Ao enviar uma equipe no celular, o mapa enquadra todo o percurso entre a base e a ocorrência e volta à área visível da página. Isso permite acompanhar o deslocamento mesmo após consultar os detalhes da falha.

Os arquivos CSS e JavaScript têm uma versão na URL para que o navegador busque esta correção após o próximo deploy no GitHub Pages.

Para executar os testes de regressão com Node.js, na pasta do projeto:

```sh
node tests/mobile-motion-check.mjs
```

Os testes verificam preferência de movimento, ativação manual, persistência, retomada do tráfego, transição de nuvens e enquadramento dos trajetos no celular.

## Escopo

Todos os sensores, leituras, imóveis, ruas, equipes e ocorrências são simulados. O envio de equipes não aciona serviços reais. As redes são esquemáticas e não executam cálculo elétrico ou hidráulico. A aplicação roda em um único navegador; não há sincronização entre computadores. Os registros ficam no armazenamento local quando disponível. Ao recarregar, atendimentos incompletos voltam a aguardar equipe. Pausar animações suspende os efeitos visuais, mantendo os atendimentos em execução.

O chat Nexo IA é fictício: respostas locais por intenção, sem modelo de IA, API, chaves ou chamadas externas. Consulta o estado atual quando uma pergunta é enviada. Mensagens antigas representam o momento da consulta. Somar unidades afetadas nas duas redes não representa pessoas ou imóveis únicos. A conversa é reiniciada ao recarregar ou reiniciar a demonstração.

## Arquivos

- `index.html`: estrutura e mapa SVG.
- `styles.css`: identidade visual, responsividade e animações.
- `app.js`: cidade fictícia, ocorrências, equipes e simulação.
- `assistant.js`: chat demonstrativo contextual e navegação entre painéis.
- `refinement.css`: refinamento da marca, cartografia e painel do copiloto.
- `deep-sea.css`: tema Deep Sea Oasis, home e robozinho.
- `experience.js`: navegação home/operação, tráfego, pedestres e efeitos de ruptura.
- `server.mjs`: servidor HTTP local opcional, sem dependências.
