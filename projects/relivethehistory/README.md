# Relive The History

Um projeto acadêmico em grupo com a finalidade de construir um jogo de cartas que conte a história da humanidade por meio de duelos entre figuras históricas.

## 1. Sobre o Projeto

Este projeto surgiu de uma atividade acadêmica proposta para as disciplinas de Design, Fundamentos da Informática e Programação Web I. O grupo, composto por cinco integrantes, foi dividido em diferentes responsabilidades, que abrangiam desde a formulação das cartas e das regras do jogo até a documentação técnica, a concepção visual e o desenvolvimento de um site para a apresentação do projeto. Esta última tarefa ficou sob minha responsabilidade.

A proposta da revisão foi identificar oportunidades de melhoria na implementação original, priorizando a reutilização de componentes para as mais de 100 cartas planejadas, a generalização de regras CSS e funções JavaScript e a simplificação da estrutura HTML.

A versão revisada do site está disponível para consulta e apresenta as páginas de introdução, regras e coleção de cartas. O leitor está convidado a explorar o projeto para conhecer melhor a proposta do jogo, consultar suas regras e visualizar as cartas dos personagens históricos. Acesse em Relive The History (link em breve).

## 2. Organização do Projeto

A nova estrutura foi organizada com foco na padronização e na separação dos arquivos conforme suas responsabilidades. As imagens foram agrupadas por finalidade e categoria, enquanto os arquivos CSS e JavaScript foram distribuídos em diretórios próprios. Também foi adotada uma numeração sequencial para facilitar a identificação e o gerenciamento dos recursos.

```text
relive-the-history/
├── assets/
│   ├── fonts/
│   │   ├── intro-rust-base.otf
│   │   ├── league-spartan-bold.otf
│   │   └── montserrat-alternates-bold.otf
│   └── images/
│       ├── background/background-01.png a background-09.png
│       ├── branding/rth-logo.png
│       ├── content/
│       │   ├── 01-artists/card-001.png a card-017.png
│       │   ├── 02-scientists/card-018.png a card-034.png
│       │   ├── 03-leaders/card-035.png a card-051.png
│       │   ├── 04-religious/card-052.png a card-068.png
│       │   ├── 05-informatics/card-069.png a card-085.png
│       │   ├── 06-supports/card-086.png a card-100.png
│       │   ├── molde-01.png a molde-06.png
│       │   └── rth-cara.png, rth-coroa.png, rth-diagrama.png
│       └── icons/alternar.png
├── components/
│   ├── rth-background.js
│   └── rth-card.js
│   src/
│   ├── css/
│   │   ├── background.css
│   │   ├── card.css
│   │   ├── cards.css
│   │   ├── home.css
│   │   ├── rules.css
│   │   ├── style.css
│   │   └── tokens.css
│   └── js/
│       ├── cards.js
│       └── rules.js
├── cards.html
├── home.html
├── index.html
└── rules.html
```

A divisão dos arquivos CSS também passou a refletir suas responsabilidades: estilos globais e tokens visuais foram separados dos estilos dos componentes e das páginas específicas. Da mesma forma, os componentes personalizados foram isolados em um diretório próprio.

## 3. Decisões e Mudanças

As principais mudanças realizadas durante a revisão envolveram a reutilização de componentes, a reorganização dos estilos e a simplificação da lógica JavaScript.

### 3.1. Componentização

Foi adotada a utilização de Web Components, um conjunto de tecnologias nativas da plataforma Web que permite a criação de elementos personalizados e reutilizáveis. Para manter a proposta original do projeto, a implementação foi concentrada em dois componentes de maior relevância.

O primeiro, `rth-background`, é responsável pela renderização do plano de fundo das páginas, composto por imagens de figuras históricas mencionadas no jogo. Na versão original, cada imagem possuía sua própria estrutura e regras de posicionamento declaradas diretamente no HTML, resultando em centenas de linhas repetitivas. A implementação do componente centralizou essa estrutura e passou a ajustar a quantidade de imagens exibidas conforme as dimensões disponíveis na página.

**Comparação de código — `rth-background`**

- Versão antiga

```html
<div class="figuras">
    <img src="css/img/imgex1.png" class="illustration" id="illu1" />
    <img src="css/img/imgex2.png" class="illustration" id="illu2" />
    <img src="css/img/imgex3.png" class="illustration" id="illu3" />
    (...)
    <!-- Imagens repetidas dezenas de vezes. -->
</div>
```

- Versão atual

```html
<main>
    <rth-background></rth-background>
    <section>(...)</section>
</main>
```

O segundo componente, `rth-card`, foi desenvolvido para padronizar a estrutura e a apresentação das cartas. Ele recebe atributos que identificam a categoria e a imagem correspondente, além de disponibilizar uma estrutura própria para a exibição de informações detalhadas sobre cada carta. Dessa forma, a manutenção e a organização das 100 cartas passaram a seguir uma estrutura compartilhada.

**Comparação de código — `rth-card`**

- Versão antiga

```html
<div class="cardinfoart">
    <div class="img">
        <img src="../css/img/art/card1.png" class="card" />
    </div>
    <div class="descricaoart">
        <h3>Nicolau Maquíavel</h3>
        <p class="habpad">Habilidade padrão: Persuasão</p>
        <p>
            Persuade um inimigo, obrigando-o a usar uma habilidade dele contra ele mesmo.
            <span class="recarga">Recarrega em 3 rodadas.</span>
        </p>
        <p class="habesp">Habilidade especial: Maquiavelismo</p>
        <p>Convence um aliado e um inimigo a trocarem de lado. <span class="recarga">Usos por partida: 2.</span></p>
        <hr />
        <p>Recebe suporte de:</p>
        <ul>
            <li>Réplica</li>
            <li>Pincel</li>
            <li>Patrocínio</li>
        </ul>
    </div>
</div>
```

- Versão atual

```html
<rth-card type="01-artists" index="001" name="Nicolau Maquiavel" data-target="artists">
    <span>
        Persuasão: Persuade um inimigo, obrigando-o a usar uma habilidade dele contra ele mesmo.
        <span class="color-cyan">Recarrega em 3 rodadas.</span>
    </span>
    <span>
        Maquiavelismo: Convence um aliado e um inimigo a trocarem de lado.
        <span class="color-cyan">Usos por partida: 2.</span>
    </span>
</rth-card>
```

### 3.2. Refatoração do CSS

Na versão original, os arquivos CSS de cada página possuíam diversas declarações repetidas, incluindo fontes, redefinições de estilos e estruturas compartilhadas. Essa organização tornava a manutenção redundante e dificultava a identificação das responsabilidades de cada arquivo.

A revisão centralizou os estilos globais em `style.css`, separou as variáveis e os tokens visuais em `tokens.css` e individualizou os estilos específicos das páginas e dos componentes. Com isso, as regras compartilhadas passaram a ser declaradas em um único lugar, reduzindo repetições e facilitando futuras alterações.

### 3.3. Generalização do JavaScript

Na versão anterior, a alternância entre a visualização das cartas e suas informações dependia de diferentes ouvintes de eventos e funções específicas para cada categoria. Como a lógica era essencialmente a mesma, essa abordagem resultava em repetições desnecessárias.

Para solucionar esse problema, foi implementada uma função genérica que identifica o conjunto de cartas associado a cada botão e alterna a exibição das informações correspondentes. Assim, uma única implementação passou a atender todas as categorias.

**Comparação de código — `cards.js`**

- Versão antiga

```js
const ilid = document.querySelector('.alternarlid');
const dlid = document.querySelector('.collectionlid');
ilid.addEventListener('click', () => {
    dlid.classList.toggle('show');
});
// 6 versões dessa estrutura, uma para cada tipo de carta.
```

- Versão atual

```js
const toggleButtons = document.querySelectorAll('.button');

toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const cards = document.querySelectorAll(`.${btn.dataset.target}`);

        cards.forEach((card) => {
            card.classList.toggle('show');
        });
    });
});
```

## 4. Elementos Mantidos

Algumas características foram preservadas para respeitar a identidade visual e o escopo original da atividade. A revisão priorizou melhorias técnicas, sem propor uma reformulação completa do projeto.

### 4.1. Design Original

O design original apresenta o conteúdo em uma seção centralizada, com fundo borrado, uma barra de navegação superior que permite acessar as três páginas e uma logo que direciona à apresentação inicial do site. O plano de fundo, por sua vez, é composto por imagens de personagens e figuras históricas presentes no jogo.

Embora a implementação original apresente inconsistências de proporção, espaçamento e navegação, alterações mais profundas fugiriam ao propósito do Showcase. Por esse motivo, a concepção visual foi mantida, com correções pontuais apenas nos problemas decorrentes de erros de implementação.

### 4.2. Textos Explicativos

As seções de regras e outras áreas com grande quantidade de texto apresentam explicações cuja clareza e organização poderiam ser aprimoradas. Entretanto, a reformulação do conteúdo não faz parte do escopo técnico deste repositório.

A revisão se restringiu à correção de erros gramaticais e de digitação, preservando a redação e a organização originais dos textos.

## 5. Limitações

### 5.1. Quantidade de Cartas

A atividade estabelecia uma exigência específica de exatamente 100 cartas, o que definiu uma dimensão considerável para o projeto. Por se tratar de uma atividade acadêmica multidisciplinar, essa quantidade representou um desafio adicional de planejamento, organização e divisão de responsabilidades entre os integrantes.

Durante o desenvolvimento, ocorreram reformulações, divergências criativas e atrasos que, somados ao prazo de entrega, limitaram o tempo disponível para revisar e aprimorar o resultado final. Por isso, algumas falhas da implementação original permaneceram até a conclusão da atividade.

### 5.2. Descrições das Cartas

Uma quantidade considerável de cartas apresenta descrições ausentes, incompletas ou inconsistentes com as informações presentes nas próprias imagens.

A atividade exigia que as cartas fossem disponibilizadas, mas a transcrição de suas informações para o site foi concebida como um complemento. Devido ao prazo de entrega, não foi possível realizar a transcrição e a revisão de todo o conteúdo, fazendo com que diversas cartas permanecessem com descrições genéricas ou incompletas.

### 5.3 Responsividade

O site não possui adaptação responsiva para diferentes dimensões de tela, limitação que já estava presente na implementação original. Embora a responsividade seja um aspecto importante do desenvolvimento Web, sua inclusão não faz parte do escopo desta revisão.

Uma das diretrizes do Showcase é preservar as características e propostas originais dos projetos, concentrando as melhorias na revisão de suas implementações e no aprimoramento de conceitos já existentes. Portanto, acrescentar uma funcionalidade que não havia sido planejada originalmente representaria uma ampliação do escopo, e não apenas uma revisão técnica. Essa melhoria poderá ser considerada em um desenvolvimento futuro.

### 5.4. Projeto Futuro

As limitações apresentadas serão consideradas em um projeto futuro, provisoriamente denominado **Relive The History: Timeless**. A proposta é reconstruir o jogo de cartas, reformulando suas regras e mecânicas, expandindo seu conteúdo e desenvolvendo sistemas mais completos, com a possibilidade de um lançamento em formato digital.

Nesse processo, as descrições das cartas também serão reescritas e integradas à nova proposta, incluindo aquelas que não chegaram a ser concluídas na versão original.

O desenvolvimento está previsto para 2027, embora seu escopo e suas características ainda possam sofrer alterações.
