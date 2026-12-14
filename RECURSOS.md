# Recursos visuais do Marco G

O caderninho mantém os adesivos SVG. No painel do mural, as fotos de
Bragantec, Faculdade de Tecnologia e ASAS estão em `assets/memories/`.
A foto do pôster fica em `assets/projects/kidsegura/poster.jpg`.
O mural e a seção Conquistas compartilham `assets/awards/femic-2024.png`,
prévia renderizada do certificado original `assets/awards/femic-2024.pdf`.
O enquadramento das miniaturas é definido em CSS.

## Marco F

As teclas, as notas decorativas e o cristal são vetoriais. A rotação usa
projeção calculada em tempo real. Os arquivos PNG propostos na tabela
não são dependências da beta. Para trocar a arte das teclas, mantenha a
projeção dos vértices de cada posição para preservar a área musical.

## Pose sentada provisória

O grupo `#lap` complementa o rosto frontal do SVG mesmo quando a folha de
caminhada está cadastrada. Para uma futura substituição, preparar
`naju-sentada.png` em RGBA transparente, 160 × 120 px, dois quadros
horizontais de 80 × 120 px (olhos abertos, piscada), sem sofá, sombra
ou cristal. Usar escala 0,6 e âncora (40, 114) entre os sapatos, na posição
(271, 490) da cena. Desenhar a barra sobre os joelhos, pernas dobradas
e mãos no colo. A integração desse arquivo ainda será necessária.

## Personagem jogável — folha opcional

O desenho provisório de `js/scene.js` funciona sem imagens externas. A frente
preserva o rosto da beta, os perfis usam espelhamento e as costas têm uma
camada de cabelo própria. O retrato do tutorial permanece separado.

| Parâmetro | Valor |
| --- | --- |
| Nome previsto | `naju.png`, PNG RGBA transparente, sem sombra e sem cristal |
| Folha | 640 × 480 px, 8 colunas × 4 linhas, sem margem nem espaçamento |
| Quadro | 80 × 120 px, escala 0,6, exibido em 48 × 72 unidades |
| Âncora | (40, 114) medida do canto superior esquerdo de cada quadro, entre os pés |
| Linhas de cima para baixo | Frente, esquerda, direita, costas |
| Colunas 1 e 2 | Repouso com olhos abertos e piscada. Nas costas, repetir o repouso |
| Colunas 3 a 8 | Caminhada cíclica, três fases por passo, alternando o pé de apoio |

Quando a folha existir, registre a chave `character` em `sprites` com `src`
apontando para o arquivo real e `sheet: true`. O recorte usa `viewBox`.
Em caso de falha de carregamento, o SVG permanece disponível. A respiração
por deslocamento do tronco pertence ao SVG. Na folha, o repouso usa apenas
os dois quadros indicados. Ajustes de ritmo e escala ficam em `characterConfig`.

## Arte do Marco D

A beta usa arte vetorial em `js/scene.js`, incluindo a estação completa,
as estantes, o mural, o órgão, o terminal, as mesas, o sofá e os acessórios.
O catálogo opcional continua vazio. Os PNGs listados abaixo são sugestões
para substituições futuras e não são necessários para executar a beta.

Esta lista é uma proposta de produção. Nenhum dos PNGs abaixo existe ainda.
A referência é o espaço lógico de 1000 × 600 do SVG. As dimensões em pixels
são por quadro. Conferir a escala de cada objeto antes de desenhar as folhas.
Salvo indicação, usar PNG transparente, vista 2.5D levemente elevada,
âncora no centro da base e um quadro por arquivo. Cada nome separado por
vírgula corresponde a um arquivo independente.

## Chaves do catálogo

| Grupo | Chaves de `js/sprites.js` |
| --- | --- |
| Ambiente | `background`, `walls`, `window`, `floor`, `lights`, `ivy` |
| Decoração | `plant` (três vasos), `rug`, `butterfly`, `coffeeTable`, `sofa` |
| Estantes, computador e mural | `formation`, `awards`, `projects`, `memories` |
| Terminal, espelho e porta-retrato | `skills`, `mirror`, `about` |
| Caderno, celular, pasta e órgão | `hobbies`, `contact`, `resume`, `organ` |
| Teclas compartilhadas | `whiteKey`, `blackKey` |
| Personagem e cristal | `character`, `crystal` |

Cada entrada requer `src`. O navegador mede a caixa local do desenho
provisório com `getBBox()`. Por padrão, a imagem cabe nessa caixa, sem
distorção, alinhada ao centro da base. Para mudar o tamanho, defina
`width` e `height` em unidades do cenário, de preferência na proporção
da imagem. Os campos `anchorX` e `anchorY` determinam qual ponto da
caixa fica fixo durante o redimensionamento. Use 0 para o início,
0.5 para o centro e 1 para o fim. Os padrões são 0.5 e 1.
Os campos `offsetX` e `offsetY` deslocam a arte para a direita e para
baixo com valores positivos, sem mover a colisão.

Uma chave substitui o grupo completo. Por exemplo, `about` inclui a
mesinha e a moldura provisórias. Para separar novos móveis e enfeites,
crie grupos independentes na etapa de composição correspondente.
Os nomes de arquivos abaixo são sugestões, não entradas ativas.

## Recursos implementados no Marco C

Piso, parede, rodapé, cortinas, céu, cidade, lua, estrelas, luminárias,
folhagens, tapete, reflexos e sombras são gerados em SVG por
`js/environment.js`. Não exigem PNGs adicionais. A chave `lights` reúne
pendentes e cordão luminoso. A chave `ivy` agrupa os ramos suspensos.
As sombras e os reflexos são separados das imagens para manter o
posicionamento relativo à cena. A lista abaixo descreve arte futura.

## Produção futura

| Marco e uso | Arquivo proposto | Tamanho | Exceções e animação |
| --- | --- | --- | --- |
| D · projetos à esquerda | mesa-pc.png, cadeira.png | 246 × 176, 96 × 120 | Dois monitores na mesa |
| D · formação e conquistas | livros.png, trofeus.png | 140 × 204, 144 × 150 | Troféus com certificados |
| D · experiências na parede | mural.png | 208 × 140 | Frontal, centro |
| D · habilidades e espelho | terminal.png, espelho.png | 104 × 138, 88 × 154 | Lado direito |
| D · música | orgao.png, banco.png | 192 × 152, 78 × 58 | Lado direito |
| D · apoio frontal | mesa-centro.png, mesa-lateral.png | 256 × 128, 112 × 90 | Usar tampo como referência para itens |
| D · sobre mim | porta-retrato.png | 60 × 56 | Mesa lateral |
| D · hobbies, contato e currículo | caderno.png, celular.png, pasta.png | 84 × 62, 42 × 38, 82 × 52 | Tampo da mesa de centro |
| D · sala | tapete.png, sofa.png, gato.png | 232 × 96, 204 × 152, 56 × 38 | Tapete ancorado no centro |
| D · decoração | planta.png, pendente.png, luminaria.png | 64 × 84, 96 × 132, 58 × 78 | Pendente ancorada no topo central |
| D · homenagem junto ao espelho | flores.png, borboleta.png | 60 × 84, 24 × 20 | Borboleta central, 4 quadros de voo e 1 pousada |
| E · exploração | naju.png | 80 × 120 | Âncora nos pés, quatro linhas direcionais com 2 quadros de repouso e 6 de caminhada cada |
| E · diálogo | naju-retrato.png | 156 × 168 | Busto frontal em três quartos, 3 expressões opcionais |
| F · caminho | branca.png, preta.png | 74 × 82, 42 × 54 | Centro, repouso e pressão por variante de curva |
| F · acima da personagem | cristal.png | 28 × 40 | Centro, frontal, 16 quadros de rotação |
| F · efeito musical | nota.png | 16 × 20 | Centro, frontal |
| G · álbum e mural | pagina.png, polaroide.png, adesivos.png | 400 × 480, 128 × 152, 32 × 32 | Frontais, canto superior esquerdo, 8 adesivos |

Para as galerias, reservar capturas revisadas de projetos e fotos autorizadas
por evento. Sugestão de nomes futuros em WebP opaco, vista frontal, centro,
um quadro por imagem, sem dados privados ou imagens de terceiros sem autorização.

- Projetos em 1280 × 720 — kidsegura.webp, toupeira.webp, ft-coin.webp.
- Mural em 960 × 720 — femic.webp, bragantec.webp, asas.webp, unicamp.webp.

O retrato atual é um estudo vetorial provisório. A foto de referência foi fornecida e permanece fora do site.
