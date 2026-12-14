# Portfólio da Naju — Marco G · beta local

## Edição do conteúdo

Edite as informações em [js/content.js](js/content.js). O objeto `content`
associa cada objeto interativo à sua seção. `quickOrder` define as nove
seções do menu. A pasta da mesa e o acesso rápido usam o mesmo visualizador de currículo.

## Meu currículo

O arquivo público de duas páginas fica em [assets/documents/curriculo-publico.pdf](assets/documents/curriculo-publico.pdf).
A chave `resume` de `js/content.js` define o caminho relativo ao HTML e o nome
de download `AnaJuliaBandeiraMaximo_Curriculo.pdf`. Para atualizar o documento,
substitua somente o arquivo público por outra versão revisada.

O painel usa o leitor PDF nativo e solicita ajuste à largura. Use a rolagem
do leitor para chegar à segunda página. **Abrir PDF** aponta para uma nova
aba e **Baixar currículo** oferece o arquivo original. As duas ações ficam
fora do leitor, inclusive quando o navegador não permite a incorporação.
O aplicativo de PDF do dispositivo pode controlar o zoom e o download.

No Chrome local, com o site servido sob `/portfolio/`, foram testados os
dois acessos, o leitor nativo, a abertura em nova aba, o fechamento e o
download. O SHA-256 do arquivo baixado coincidiu com o do original.
O teste móvel emulado verificou o encaixe em 390 × 844 e a alternativa
sem leitor embutido. Falta validar em aparelhos físicos e em outros leitores.

## Componentes de leitura

[js/panels.js](js/panels.js) cria a apresentação dos dados com
`renderSection(root, id)`. O diálogo e a área profissional usam essa função.

### Meus projetos

O computador e o acesso rápido mostram uma página por vez, na ordem de
`projects` em `js/content.js`. O menu superior permite acesso direto.
Use Tab e Enter ou, no menu, as setas horizontais, Home e End. Anterior,
Próximo e os pontos também mudam a página. Esc fecha o diálogo do jogo.

Cada registro define `title`, `context`, `year`, `description`, `objective`,
`contribution`, `tech` e `repository`. Use `highlight` para premiações e
`links` para referências complementares com `label` e `url` HTTPS.
As contribuições de FT Coin e Acerte a Toupeira foram conferidas no histórico
público da conta da autora nos repositórios indicados.

Adicione apenas mídias aprovadas para divulgação. Os diretórios estão
preparados para receber os seguintes materiais sugeridos.

| Projeto | Diretório | Exemplos de material |
| --- | --- | --- |
| KidSegura | `assets/projects/kidsegura/` | Interface e jogo educativo, sem dados de crianças |
| FT Coin | `assets/projects/ftcoin/` | Carteira ou relatórios com dados de demonstração |
| Acerte a Toupeira | `assets/projects/whack-a-mole/` | Tabuleiro e vídeo de partida |
| Portfólio da Naju | `assets/projects/portfolio/` | Escritório e exploração do caminho musical |

Em `media`, inclua um objeto por arquivo. Use `type` igual a `image` ou
`video`, `src` relativo ao index.html, `alt` descritivo para cada imagem
e `caption` para identificar o vídeo ou legendar uma captura. Prefira
vídeos legendados quando houver fala. O vídeo tem controles nativos e
não inicia sozinho. Com `media: []`, a galeria não ocupa espaço.

No Chrome local, o menu, os controles, a seleção, os links e a ausência
de galeria vazia foram verificados nos dois modos em 1366 × 850, 390 × 568,
320 × 568 e 844 × 568. Também foram exercitados movimento reduzido,
a tecla Esc e o retorno de foco. Validar reprodução e qualidade das mídias
quando os arquivos forem fornecidos.

As páginas de `pages` têm título, texto e chave de ilustração. O mural usa
`memories`. Os desenhos SVG são decorativos. O caderninho abre na primeira
página e responde a Anterior, Próxima e setas horizontais com o foco no livro.

## Revisão pendente antes da publicação

- O GitHub respondeu HTTP 200 para KidSegura, FT Coin e Acerte a Toupeira.
  O endereço oficial do portfólio retornou 404 sem autenticação. Conferir
  visibilidade e endereço antes de remover o aviso em `repositoryNote`.
- Confirmar demonstrações, capturas, pôster e relatório público
  do KidSegura. A apresentação científica retornou HTTP 200.
  O LinkedIn retornou 999 no teste automático. Conferir o perfil manualmente.
- Revisar os cinco textos do caderninho e selecionar fotos e legendas
  autorizadas para o mural. Conferir os detalhes da Bragantec.
- Revisar datas, formação e experiências antes de divulgar.

## Validação do Marco G

Em Chrome sem janela, testes temporários com mapa de importação cobriram
1366 × 850, 390 × 844 e 320 × 568. Foram verificados os 11 painéis, nove
seções de acesso rápido sem tutorial, equivalência dos textos, cinco páginas,
galeria, rolagem da versão anterior do currículo, foco do caderninho, ausência de transbordamento
horizontal e bloqueio de movimento. O fechamento foi testado pelo botão e
por `requestClose()`. O navegador sinalizou bloqueio de foco automático
nos quadros móveis de teste. A regressão em desktop incluiu o sofá sem
mensagem, o caminho musical com áudio simulado, a personagem e o cristal.

Para validar manualmente, siga [Executar](#executar). Abra o acesso rápido
na introdução, navegue com Tab e Enter, teste os links e volte ao escritório.
Abra o livro, alterne páginas com as setas e pressione Esc. Confira o retorno
do foco à cena, a leitura em celular real e o som do órgão.

## Marco F — Caminho musical e sofá

## Caminho musical e cristal

`js/scene.js` usa a mesma curva para projetar os vértices das 18 teclas
brancas e das 12 pretas. A busca `keyAt` testa os pés nos quadriláteros,
começando pelas pretas. A sombra do caminho acompanha a nova borda frontal.
O caminho continua livre para circulação.

`js/app.js` dispara a nota MIDI ao trocar de tecla ou entrar novamente
no caminho. A luz permanece ao parar. Até três notas decorativas sobem
durante a execução. O cristal projeta as faces de uma bipirâmide hexagonal,
com iluminação variável, flutuação e um pulso no halo. A preferência de
movimento reduzido mantém a luz da tecla e desativa os efeitos de movimento.

## Pausa no sofá

O sofá aceita clique, toque, Enter ou Espaço em foco. Por proximidade, use
E ou o botão móvel de interação. Ele não altera a contagem dos 11 painéis.
E, um novo clique ou uma direção
levantam a personagem em (271, 526), à frente do sofá.

O controlador em `js/sprites.js` conserva `idle` e `walk` e acrescenta
`sitting`. Enquanto a personagem está sentada, o assento fixa a posição,
a caminhada para e a pose frontal mantém as piscadas. A saia cobre os
joelhos e deixa apenas as pontas dos sapatos visíveis. A personagem e o cristal passam
para a frente do estofado. O deslocamento normal retoma as colisões pelos pés.
A cadeira e o banco têm apenas âncoras reservadas em `seats`.

### Verificação do Marco F

Em Chrome sem janela, testes temporários com mapa de importação verificaram
um ponto interno de cada uma das 30 superfícies SVG, luz, frequência de
oscilador simulada, ausência de disparo duplicado, travessia do caminho,
mudança das faces, colisões, profundidade, interações e os 11 painéis.
Também foram exercitados E, Enter, clique sintético, saída por direção e
botões móveis com captura de ponteiro simulada. No quadro de 390 × 844
com movimento reduzido, o Chrome sinalizou bloqueio de foco automático
por se tratar de um quadro de outra origem. Não houve erro de execução.

Para validar manualmente, siga [Executar](#executar). Percorra a curva
pela borda inferior e depois pela superior. Pare em uma tecla, saia e
volte. Confira o som, o brilho e a rotação do cristal. Sente pelo teclado
e levante por uma direção. Repita com toque em aparelho físico. Verifique
o foco com Tab e o som do órgão. Som real, toque físico e desempenho
gráfico ainda precisam de avaliação no dispositivo.

## Marco E — Personagem

A personagem usa pixel art provisória em SVG. O retrato do tutorial e o cristal
continuam independentes. O cenário e os móveis dos marcos C e D foram mantidos.

## Movimento e animação

- `js/app.js` normaliza as diagonais e resolve cada eixo da colisão pelos pés.
  Só a distância percorrida avança a caminhada. Pressionar contra uma parede
  sem sair do lugar mantém a pose de repouso.
- `js/sprites.js` guarda a configuração em `characterConfig` e cria um controlador
  por personagem em `createCharacter`. Os atributos `data-state`, `data-direction`
  e `data-frame` de `#avatar` permitem inspecionar a pose no navegador.
- Em `walk`, seis quadros cobrem 48 unidades de percurso a 150 unidades/s.
  A diagonal livre usa o perfil. Se X estiver bloqueado, vale a direção de Y.
  Em `idle`, a última direção permanece. O SVG respira um pixel a cada 3,8 s
  e pisca por 125 ms a cada 4,7 s. Com movimento reduzido só a direção muda.
- `js/scene.js` mantém sombra, personagem e cristal no grupo `#player`.
  Apenas a pose é espelhada. O cristal fica centrado 74 unidades acima
  dos pés, além de sua flutuação original. A profundidade usa a posição dos pés.
- A [grade PNG opcional](RECURSOS.md) ainda não é necessária para jogar.
  A pose para tocar o órgão permanece pendente. O painel
  musical continua disponível.

### Validação do Marco E

No Chrome sem janela, testes temporários com mapa de importação verificaram
WASD e setas, quatro direções, diagonais, colisão parcial e total, repouso,
retomada, seis quadros, piscar, respiração, profundidade da mesa, vínculo do
cristal, E, ajuda, acesso rápido e os 11 painéis por clique e Enter.
Também foi conferido o recorte da folha com um PNG de teste em memória.

O teste de 390 × 844 usou movimento reduzido, eventos de ponteiro sintéticos
e captura de ponteiro simulada. O Chrome avisou que bloqueou o foco automático
em um quadro de outra origem. Nenhum erro de execução foi observado.
Quatro entradas em teclas brancas acionaram quatro osciladores com Web Audio
simulado. A permanência na mesma tecla não repetiu a nota.
Na amostra de desktop, 1.200 chamadas de movimento levaram cerca de 7 ms
em lote, sem medir pintura, GPU ou taxa de quadros.

Para validar manualmente, use [Executar](#executar). Caminhe nos dois sentidos
em cada eixo, solte as teclas, espere cinco segundos e confira o repouso.
Faça uma diagonal contra a mesa, contorne-a e observe os pés e o cristal.
Repita com movimento reduzido. Em celular físico, teste dois dedos, solte
um deles e confira a direção restante. Confira também foco, fluidez e som real.

## Marco D — Móveis e objetos

Os móveis são desenhos SVG de [js/scene.js](js/scene.js). O cenário do Marco C
e o carregador de sprites permanecem nos módulos originais. A referência visual
não é carregada pelo jogo. As fotos do mural são ilustrações decorativas.

A estação de dois monitores, as estantes, o mural, o terminal, o espelho,
a mesa lateral, os itens da mesa de centro e o órgão mantêm os 11 alvos.
A mesa de centro e o sofá têm colisões próprias em `furnitureBounds`.
O sofá ficou à esquerda para deixar o órgão e o tapete visíveis.

## Validar a beta

1. Siga [Executar](#executar). Em uma janela privada nova, escolha Explorar.
   Termine ou pule o tutorial, recarregue na mesma janela e explore novamente.
   A abertura permanece e o tutorial só volta pelo botão de ajuda.
   Sem armazenamento disponível, a conclusão pode se perder ao recarregar.
2. Passe o mouse e use Tab para conferir os contornos. Abra os 11 painéis
   com clique ou Enter. Confira também o acesso rápido.
3. Com WASD ou setas, contorne o sofá e a mesa por cima e por baixo.
   Confira a sobreposição da personagem e use E perto de cada item da mesa.
4. Verifique as notas do caminho e do órgão, o voo da borboleta e os controles
   de toque em um celular. Em telas pequenas, prefira a orientação horizontal
   para examinar os detalhes.

### Verificação local

No Chrome sem janela, um teste temporário carregou os módulos com um mapa
de importação e simulou a navegação em janela de 1366 × 850 e quadro de
390 × 844. Foram verificados o armazenamento entre sessões, a ajuda,
o acesso rápido, os centros dos 11 alvos, clique e Enter, pontos de colisão,
a ordem visual da mesa e a contagem de 30 teclas. Som audível, toque físico
e desempenho em aparelhos modestos ainda exigem validação manual.

## Marco C — Ambiente 2.5D

O título da barra e da aba agora é “Portfólio - Ana Julia Bandeira Maximo”.
Em telas estreitas, o nome pode ocupar duas linhas ao lado dos controles.

- [js/environment.js](js/environment.js) cria a arte original em grupos SVG.
  O módulo monta piso, paredes, janela, iluminação, sombras, tapete e plantas.
  Não há imagem de fundo do conceito nem dependências externas.
- O piso usa tábuas progressivamente maiores, com juntas em perspectiva.
  Uma semente fixa repete a mesma sequência de variações a cada visita.
- A janela combina três planos de prédios, lua, estrelas e cortinas.
  Os reflexos são gradientes locais. Cinco estrelas animam a opacidade
  e respeitam a preferência de movimento reduzido do sistema.
- O limite superior dos pés fica 30 unidades abaixo do encontro do piso
  com a parede. As coordenadas de colisão dos móveis foram preservadas.
  Em `js/scene.js`, a base de cada objeto da frente determina quando
  a personagem deve ser desenhada antes ou depois dele. Só a personagem
  muda de posição no DOM, preservando a ordem de foco dos objetos.
- As camadas de luz e decoração ignoram o ponteiro. O catálogo do Marco B
  continua disponível para trocar grupos completos. Os móveis, a personagem
  e a geometria do caminho musical ainda são provisórios.

### Validação do Marco C

No Chrome sem janela, foram testadas as resoluções 320 × 568, 390 × 844,
701 × 550, 844 × 390, 901 × 650 e 1366 × 768. As verificações incluíram
o título, a abertura com salto, as nove falas, o acesso rápido, limites,
movimento, colisão da mesa, ordem visual, proximidade e alvo dos 11 objetos.
Não houve erros de console na rodada final. Em 390 × 844 e 1366 × 768
também foram testados término automático da abertura, cliques nos 11 objetos
e volume zero. O áudio foi simulado para verificar 30 teclas e 13 notas do órgão.

Não foram observadas alterações no DOM do ambiente em 120 atualizações
simuladas de movimento. Isso não mede FPS nem consumo de GPU. Som audível,
toque em dispositivos físicos e desempenho em aparelhos modestos ainda
precisam de verificação manual.

### Como conferir o ambiente

1. Abra o site com Live Server. Espere a abertura e escolha Explorar.
2. Observe a janela, os pontos de luz e a legibilidade do título.
3. Pule o tutorial e passe acima e abaixo do caderno, contornando as laterais.
4. Cruze o caminho musical em duas alturas e teste um objeto por clique e por E.
5. Reduza a largura da janela e ative movimento reduzido no sistema para
   verificar o título e as estrelas paradas.

## Marco B — Troca de arte sem alterar a lógica do jogo

O SVG continua responsável pela composição. Cada grupo substituível tem
um identificador `data-sprite`. O catálogo em [js/sprites.js](js/sprites.js)
começa vazio, portanto a versão padrão usa os desenhos provisórios e não
faz requisições para arquivos futuros. O catálogo aceita imagens individuais
transparentes, incluindo PNG e WebP. A animação por folhas fica para o Marco E.

A imagem só aparece após o carregamento. Em caso de erro, o desenho continua
visível e o console identifica o recurso. Os eventos, o foco e o filtro de
contorno ficam nos grupos externos. Para objetos com sprite, uma área
transparente mantém a região original clicável. As colisões continuam
usando as coordenadas de `objects` em `scene.js`, independentemente da arte.

### Experimento reversível

Abra o escritório, pressione F12 e execute no console do navegador o trecho
abaixo para testar a troca do porta-retrato pela ilustração local da Naju.

```js
const { applySprites } = await import('./js/sprites.js');
await applySprites(document.querySelector('#scene'), {
    about: {
        src: 'assets/portraits/naju-provisoria.svg',
        width: 68,
        height: 74
    }
});
```

O resultado esperado é `[true]`. Clique na imagem ou use Tab e Enter.
O painel Sobre mim deve abrir. Recarregue para restaurar a cena.
Para uma mudança permanente, adicione a entrada correspondente ao objeto
`sprites` no módulo. Consulte [RECURSOS.md](RECURSOS.md) para as chaves
disponíveis e as medidas. O caminho de `src` é relativo a `index.html`.

### Verificação do Marco B

Chrome sem janela em 320 × 568, 390 × 844, 844 × 390 e 1366 × 768.
Foram usados PNG e WebP temporários em memória, um PNG inválido e áudio
simulado. Foram verificados carregamento, recuperação em caso de erro,
ancoragem, colisão da mesa, abertura por teclado, tutorial, acesso rápido
e frequências do caminho e órgão. Dispositivos físicos e som audível
continuam dependendo de verificação manual.

## Marco A — Interface

- A barra reúne o logotipo que repete a abertura, o acesso rápido, o som,
  a engrenagem de volume e a ajuda. Em telas estreitas, a grade identifica
  o acesso rápido. O som começa ligado, sem tocar nada na abertura. Esc fecha o ajuste e devolve o
  foco à engrenagem. O volume continua salvo em `naju-volume`.
- A largura do escritório acompanha o menor limite entre a largura disponível
  e a altura útil multiplicada por 5/3, proporção do SVG. Isso evita cortes
  e distorção. Ainda há faixas livres quando as proporções diferem.
- A caixa inferior usa retrato sobreposto, placa de nome e progresso.
  A fala invisível no CSS reserva espaço para o texto em digitação.
  Uma região de status recebe a frase inteira para leitores de tela.
  A lista `tutorialTargets` em `js/app.js` associa cada fala aos elementos
  destacados. Ao reordenar as falas, atualize também essa lista.
- Clique no texto ou em Continuar para completar a frase e novamente para
  avançar. Enter ativa o botão em foco. Voltar, Pular, Esc e ajuda permitem
  controlar a sequência. Explorar consulta `naju-tutorial`. Se o valor for `done`,
  a personagem entra diretamente no escritório. A ajuda reinicia as falas.
- A fonte local [Pixelify Sans](assets/fonts/PixelifySans.ttf) usa a
  [SIL Open Font License 1.1](assets/fonts/OFL.txt), com fallback monospace.
  Os textos profissionais continuam em fonte de sistema.
- [Retrato provisório](assets/portraits/naju-provisoria.svg) desenhado para
  o tutorial com ajustes de pele e silhueta inspirados na foto de referência. Consulte o [plano de arte](RECURSOS.md)
  para os recursos futuros. Nenhum sprite definitivo foi integrado.

## Som e sustenidos

O gesto de entrada libera o Web Audio. Cada tecla preta fica um semitom
acima da branca à esquerda. As 12 pretas são verificadas antes das 18
brancas na posição dos pés e desenhadas por cima delas. Só a entrada
em uma tecla dispara a nota. O órgão vai de Dó a Dó em passos de semitom.

## Executar
1. Extraia o ZIP em uma pasta nova e abra-a no VS Code.
2. Abra um terminal na pasta que contém `index.html`.
3. Execute `python -m http.server 8000` (Windows: `py -m http.server 8000` também funciona, se instalado).
4. Abra http://localhost:8000 no navegador. Alternativa: Live Server.

Não é necessário instalar dependências. Não abra o HTML diretamente por file://, pois os módulos ES precisam de um servidor HTTP.

## Arquivos
- `index.html`: HTML organizado em HUD, jogo, acesso rápido, abertura e diálogos.
- `css/style.css`: CSS separado em oito seções comentadas.
- `js/intro.js`: reprodução e encerramento da abertura cinematográfica.
- `js/app.js`: navegação, tutorial, eventos, movimento, colisões, notas e proximidade.
- `js/sprites.js` — catálogo opcional e carregamento de imagens dentro do SVG.
- `js/scene.js`: composição SVG, posições, objetos e filtros.
- `js/audio.js`: síntese das notas via Web Audio API.
- `js/content.js` — dados compartilhados e falas do tutorial.
- `js/panels.js` — cartões, álbum, mural, perfis e instrumento.
- `ESPECIFICACOES.md`: documento mestre original.
- `referencias/conceito.png`: referência visual, não cenário jogável.

## V0.2 — mudanças
- Menu lateral no modo profissional, uma seção por vez, largura de leitura confortável e layout responsivo.
- HUD e caixa de diálogo RPG refinados dentro da paleta original.
- Formatação, indentação, nomes e comentários para estudo.
- Correções pontuais no foco, no volume zero e na última tecla preta do desenho.

## V0.3 — abertura cinematográfica
- Sequência de aproximadamente 3,25 segundos: estrelas, revelação do escritório existente, teclas iluminadas, personagem e título.
- Cristal facetado animado na tela de boas-vindas.
- Botão Pular animação: mostra o título imediatamente, sem pular o tutorial.
- O logotipo reproduz novamente a abertura; a preferência de movimento reduzido é respeitada.
- Não há áudio automático. O cenário e as mecânicas continuam os mesmos da V0.2.
- Arquivos modificados: index.html, css/style.css (seção 04), js/app.js (importação e navegação); novo módulo js/intro.js.

## Testes manuais
- Recarregue a página, observe a sequência completa e compare com a opção Pular animação.
- Clique no logotipo para rever a abertura. Teste a navegação por Tab durante a sequência.
- Teste com a preferência de movimento reduzido ativada no sistema.
- Abra a engrenagem, ajuste o volume com as setas, feche com Esc e recarregue para conferir a persistência.
- Primeira visita → explorar → tutorial → pular ou avançar; reabrir com ?.
- Andar com WASD/setas e verificar a iluminação das teclas.
- Caminhe pela parte superior do teclado para ouvir os sustenidos e pela
  inferior para ouvir só as brancas. Teste também as 13 notas do órgão.
- Silencie pelo alto-falante e confira se as teclas continuam iluminando.
  O volume salvo é respeitado, inclusive quando vale zero.
- Clicar em objetos, fechar com × ou Esc; aproximar-se e pressionar E.
- Acesso rápido: navegar por nove seções e retornar ao escritório.
- Redimensionar janela e testar controles por toque.
- F12 → Console: verificar erros.

## Limitações / próximos passos
Ainda é um protótipo vetorial: os sprites definitivos, o timbre de órgão e o mural de fotos reais estão pendentes. A imagem conceitual não foi usada como fundo estático. Não foram incluídos currículo privado, fotos pessoais ou fotos de terceiros. Verifique links e informações antes de publicar.
