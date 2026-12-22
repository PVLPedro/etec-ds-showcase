# JavaScriptProjects

Uma atividade acadêmica em dupla que apresenta, por meio de um site, soluções desenvolvidas em JavaScript para diferentes enunciados.

## 1. Sobre o Projeto

Este projeto surgiu de uma atividade acadêmica em dupla, composta por 24 itens que solicitavam a implementação de soluções em JavaScript para diferentes enunciados. Cada integrante ficou responsável por metade dos exercícios.

A atividade original exigia apenas os arquivos JavaScript contendo as soluções. A criação de um site para apresentar visualmente os enunciados e suas respectivas respostas foi um complemento à proposta inicial, desenvolvido para organizar e facilitar a visualização dos resultados.

A proposta da revisão foi aplicar conhecimentos mais aprofundados de programação e organização de código aos scripts desenvolvidos, aprimorando suas estruturas, soluções e legibilidade. Também foram realizadas melhorias na apresentação do site, buscando maior consistência visual e uma identidade mais organizada.

A versão revisada do site está disponível para consulta e apresenta os 24 exercícios individualmente. O leitor está convidado a explorar os enunciados e conhecer as soluções desenvolvidas em JavaScript. Acesse em JavaScriptProjects (link em breve).

## 2. Organização do Projeto

A nova estrutura foi organizada com foco na padronização e na separação dos arquivos conforme suas responsabilidades. Os diretórios de cada exercício receberam nomes mais descritivos e padronizados, enquanto os estilos compartilhados foram centralizados em uma única folha de estilos. Os arquivos CSS individuais foram mantidos apenas nos exercícios que necessitam de regras específicas.

```
javascript-projects/
├── assets/
│   ├── fonts/
│   │   └── oriole-regular.otf
│   └── images/
├── pages/
│   ├── 01-soma-comparativa/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── (...)
│   └── 24-viagem/
├── src/
│   ├── css/
│   │   ├── style.css
│   │   └── tokens.css
│   └── js/
│       └── script.js
└── index.html
```

A pasta `assets/` reúne os recursos estáticos, como imagens e fontes, enquanto `src/` concentra os arquivos de código-fonte compartilhados. Já `pages/` contém os arquivos específicos de cada exercício, mantendo suas implementações independentes e facilitando a identificação de cada item.

## 3. Decisões e Mudanças

As principais mudanças realizadas durante a revisão envolveram a simplificação da estrutura HTML, a reorganização dos estilos e, principalmente, a refatoração das soluções em JavaScript. Os esforços foram direcionados de acordo com as necessidades de cada exercício, evitando alterações desnecessárias em implementações que já apresentavam uma estrutura adequada.

### 3.1. Estrutura Geral

Na versão original, as páginas HTML possuíam estruturas mais verbosas, com elementos adicionais utilizados para organizar pequenas partes do conteúdo. Além disso, algumas folhas de estilo individuais repetiam regras já declaradas no CSS geral, tornando a manutenção redundante.

A revisão simplificou a estrutura dos elementos HTML, reduziu agrupamentos desnecessários e centralizou as regras de estilização compartilhadas. Também foram substituídos manipuladores de eventos declarados diretamente no HTML por ouvintes de eventos registrados no JavaScript.

**Comparação de código — HTML do item 4**

Versão anterior:

```
<section>
    <div class="enunciado">
        <h3>Atividade 4</h3>
        <p>Faça um algoritmo que receba um número inteiro e imprima na tela o seu antecessor e o seu sucessor.</p>
    </div>
    <div class="atividade">
        <p>Digite um valor e seu sucessor e antecessor será exibido.</p>
        <input type="number" id="value" placeholder="Insira um valor">
    </div>
    <div class="btt">
        <button onclick="att()">Calcular</button>
    </div>
    <div class="text">
        <p id="result">O resultado será exibido aqui</p>
        <p id="result2"></p>
        <p id="result3"></p>
    </div>
</section>
```

Versão revisada:

```
<section class="card">
    <div class="statement">
        <h3>Atividade 4</h3>
        <p>
            Faça um algoritmo que receba um número inteiro e imprima na tela o seu antecessor e o seu sucessor.
        </p>
    </div>
    <div class="activity">
        <p>Digite um valor e seu sucessor e antecessor será exibido.</p>
        <input type="number" id="value" placeholder="Insira um valor" />
    </div>
    <div class="btt">
        <button id="button">Calcular</button>
    </div>
    <div class="text">
        <p id="result">O resultado será exibido aqui</p>
    </div>
</section>
```

### 3.2. JavaScript

Esta foi a principal área de concentração da revisão, considerando que o objetivo original da atividade era justamente desenvolver soluções em JavaScript.

Cada exercício recebeu alterações de acordo com suas necessidades. Nem todos os scripts passaram pelas mesmas modificações, mas foram considerados aspectos como:

- Renomeação de variáveis e funções para nomes mais descritivos;
- Padronização da validação dos dados utilizados nos cálculos;
- Criação de funções auxiliares para evitar repetições;
- Simplificação dos seletores de elementos HTML;
- Utilização de recursos nativos da linguagem para substituir implementações manuais desnecessárias;
- Aplicação de Template Literals para substituir concatenações repetitivas de texto;
- Refatoração de estruturas condicionais e repetitivas para soluções mais simples e reutilizáveis.

**Comparação de código — JavaScript do item 8**

Versão anterior:

```
function att(){
    let a1 = +document.getElementById('a1').value;
    let b2 = +document.getElementById('b2').value;
    let c3 = +document.getElementById('c3').value;

    let r = document.getElementById('result');

    if (a1 >= b2 && a1 >= c3){
        if (b2 >= c3){
            r.innerText = a1 + ', ' + b2 + ' e ' + c3;
        }
        else{
            r.innerText = a1 + ', ' + c3 + ' e ' + b2;
        }
    }
    else if (b2 >= a1 && b2 >= c3){
        if (a1 >= c3){
            r.innerText = b2 + ', ' + a1 + ' e ' + c3;
        }
        else{
            r.innerText = b2 + ', ' + c3 + ' e ' + a1;
        }
    }
    else if (c3 >= a1 && c3 >= b2){
        if (a1 >= b2){
            r.innerText = c3 + ', ' + a1 + ' e ' + b2;
        }
        else{
            r.innerText = c3 + ', ' + b2 + ' e ' + a1;
        }
    }
}
```

Versão revisada:

```
const button = document.getElementById('button');
const result = document.getElementById('result');
const inputs = document.querySelectorAll('.input');

button.addEventListener('click', calc);

function calc() {
    let values = [];

    inputs.forEach((input) => {
        if (input.value) values.push(Number(input?.value));
    });

    if (values.length < 3) {
        result.innerText = 'Insira 3 valores válidos.';
        return;
    }

    result.innerText = `Valores ordenados: ${values.sort((a, b) => b - a)}`;
}
```

## 4. Elementos Mantidos

Algumas características foram preservadas para respeitar a identidade visual e o escopo original da atividade. A revisão priorizou melhorias técnicas e de organização, sem propor uma reformulação completa do projeto.

### 4.1. Enunciados

Nenhum dos enunciados foi modificado. Todos permaneceram conforme o documento original que apresentava os itens da atividade, preservando seus requisitos e objetivos.

Foram realizados apenas pequenos ajustes nos textos complementares utilizados para orientar o usuário durante a interação com cada exercício. Essas alterações foram necessárias para adequar as instruções às mudanças realizadas nos campos de entrada e na apresentação dos resultados.

### 4.2. Design Original

O design original consiste em uma página central de exercícios, acompanhada de uma navegação superior que permite acessar os itens anterior e seguinte. O conteúdo permanece centralizado na tela e, em algumas páginas, determinados elementos podem ser expandidos para apresentar informações adicionais.

Embora a implementação original pudesse ser mais consistente em sua estrutura e organização, uma reformulação completa exigiria alterações mais amplas nas páginas e em seus estilos. Como o foco desta revisão estava principalmente na qualidade do código e nas soluções em JavaScript, optou-se por preservar a concepção visual original, realizando apenas ajustes pontuais de consistência.

## 5. Limitações

### 5.1. Escopo dos Exercícios

O projeto permanece limitado aos 24 exercícios estabelecidos pela atividade acadêmica. Como cada item possui um enunciado e uma solução independente, a revisão respeitou essa organização, concentrando-se em aprimorar individualmente as implementações.

Não foi proposta a unificação dos exercícios em uma estrutura compartilhada, nem a criação de sistemas mais abrangentes por meio de módulos, classes ou exportação de funções. Essas abordagens poderiam ampliar a organização e a reutilização do código, mas também representariam uma mudança na proposta original da atividade.

### 5.2. Projeto Futuro

A proposta de reunir diferentes ferramentas em um único site despertou o interesse em desenvolver um projeto independente, provisoriamente denominado **Corwus**.

A ideia é expandir o conceito apresentado pelo JavaScriptProjects, transformando-o em uma plataforma de utilidades para o cotidiano, com ferramentas variadas e acessíveis em um único lugar. Diferentemente da atividade original, o novo projeto poderá explorar funcionalidades mais elaboradas, uma estrutura própria e tecnologias adicionais, de acordo com suas necessidades.

O Corwus representa, portanto, uma evolução da ideia inicial, não estando limitado aos exercícios ou aos requisitos acadêmicos que deram origem ao JavaScriptProjects.
