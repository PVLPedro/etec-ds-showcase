# Etec DS Showcase

## 1. Sobre o projeto

Este repositório, o Etec DS Showcase, é um projeto dedicado à preservação e revisão de produções desenvolvidas ao longo da formação em Desenvolvimento de Sistemas. Seu objetivo é reunir, em um único lugar, versões originais e revisadas de projetos selecionados, permitindo acompanhar a evolução das implementações, identificar problemas técnicos e documentar as decisões tomadas durante seu aprimoramento.

Enquanto as versões originais são mantidas como registros das produções acadêmicas da época, as versões revisadas aplicam os conhecimentos adquiridos posteriormente, buscando melhorar a organização, a legibilidade, a reutilização e a manutenção do código, sem descaracterizar as propostas originais.

<!-- Em breve: links para os outros repositórios. -->

## 2. Sobre o repositório

O `etec-ds-showcase` reúne projetos desenvolvidos no início da minha formação acadêmica. Seu propósito é revisitar e reescrever os códigos desses projetos, preservando seus objetivos originais, mas adotando implementações mais organizadas e alinhadas aos conhecimentos adquiridos desde então.

O foco deste repositório é aprimorar a qualidade interna dos projetos, preservando suas propostas e identidades originais sempre que possível.

As revisões priorizam a legibilidade, a organização, a facilidade de manutenção e a correção de problemas de implementação, sem propor reformulações visuais ou arquiteturais significativas.

<!-- Em breve: link para o site de demonstração. -->

### 2.1. Projetos listados

Os projetos selecionados para compor este repositório, tanto em suas versões originais quanto revisadas, são os seguintes:

- **Projeto Cicada:** mini blog que documenta o mistério da Cicada 3301.
- **Candidatos PNC:** página de divulgação de um partido político fictício, desenvolvido como atividade em grupo.
- **Relive The History:** documentação completa de um jogo fictício de cartas sobre a história mundial.
- **JavaScriptProjects:** conjunto de pequenas soluções desenvolvidas em JavaScript.

<!-- Em breve: links para cada projeto. -->

### 2.2. Preservação dos projetos originais.

Além das versões revisadas, este repositório também mantém cópias dos arquivos originais de cada projeto, reunidas no diretório `archive/`. Essa decisão surgiu da proposta inicial de preservar integralmente as produções acadêmicas antes de realizar suas revisões, responsabilidade que anteriormente seria atribuída a um repositório independente, o Etec DS Archive.

Com a evolução do escopo do projeto, optou-se por centralizar as duas versões em um único repositório. Dessa forma, os arquivos originais permanecem disponíveis como registros das implementações desenvolvidas na época, enquanto as versões revisadas apresentam as melhorias realizadas posteriormente.

Essa organização também facilita a comparação entre as implementações, permitindo identificar as mudanças realizadas e compreender a evolução das soluções técnicas adotadas. Os arquivos originais são mantidos sem alterações, enquanto as modificações e melhorias são aplicadas exclusivamente às versões revisadas.

### 2.3. Escopo

A reescrita dos códigos de cada projeto segue os limites estabelecidos pelo escopo deste repositório.

As interfaces, experiências de uso, identidades visuais e propostas de design são preservadas, sendo permitidos ajustes técnicos que melhorem a consistência e corrijam problemas de implementação.

Por outro lado, os códigos-fonte, a estrutura de arquivos e diretórios, a organização, a lógica e as soluções técnicas originais passaram por reformulações significativas, respeitando as restrições técnicas e os requisitos estabelecidos pelos docentes nas atividades acadêmicas.

### 2.4. Critérios de revisão

As alterações realizadas nos projetos respeitam seus objetivos e contextos originais. Para orientar as revisões, os problemas e as características existentes são classificados em três categorias:

1.  **Problemas de implementação:** falhas ou inconsistências que podem ser corrigidas sem descaracterizar a proposta original. Esses problemas devem ser corrigidos quando estiverem dentro do escopo da revisão.
2.  **Limitações do projeto original:** características que restringem o funcionamento, a usabilidade ou a evolução do projeto, mas cuja solução pode exigir mudanças que ultrapassem o escopo atual. Essas limitações devem ser identificadas e documentadas. Quando sua correção exigir mudanças incompatíveis com os objetivos desta revisão, poderão ser reservadas para uma futura reformulação.
3.  **Requisitos e decisões contextuais:** características determinadas por requisitos acadêmicos, restrições técnicas ou decisões conscientes de projeto. Elas devem ser avaliadas de acordo com seu contexto, evitando alterações que contrariem os requisitos que as originaram.

### 2.5. Documentação dos projetos

Cada projeto possui seu próprio README, responsável por documentar suas particularidades e as decisões e soluções adotadas durante a revisão.

Os READMEs específicos abordam os seguintes tópicos:

1.  **Sobre o projeto:** origem, finalidade e objetivos da revisão.
2.  **Organização / Estrutura de código:** particularidades da estrutura de arquivos e da organização do código.
3.  **Decisões e mudanças:** principais alterações, problemas identificados, soluções adotadas e respectivas justificativas.
4.  **Elementos mantidos:** características preservadas deliberadamente e os motivos para sua manutenção.
5.  **Limitações:** restrições conhecidas que permaneceram após a revisão e possíveis caminhos de evolução.

## 3. Organização dos projetos

### 3.1 Diretórios

Os projetos estão organizados em dois diretórios principais, separados de acordo com a finalidade de cada versão:

- `archive/`: reúne os arquivos originais dos projetos, preservados sem alterações em relação ao material utilizado como referência para as revisões.
- `projects/`: reúne as versões revisadas, contendo os códigos-fonte aprimorados, recursos da aplicação e documentação específica de cada projeto.

Dentro de `projects/`, cada projeto possui seu próprio diretório, contendo os arquivos da aplicação e seus respectivos recursos. Os arquivos são organizados conforme sua finalidade: a pasta `assets/` reúne recursos estáticos, como imagens e fontes, enquanto `src/` concentra os arquivos de código-fonte, incluindo folhas de estilo CSS e scripts JavaScript.

### 3.2. Tecnologias

Todos os projetos presentes neste repositório utilizam HTML5, CSS3 e JavaScript, sem a utilização de outras linguagens de programação, tanto nas versões originais quanto nas revisadas.

A proposta é desenvolver soluções adequadas às necessidades de cada projeto, respeitando suas tecnologias e seus respectivos escopos.

### 3.3. Padrões de código

Todos os projetos passaram por uma revisão de seus códigos-fonte, com o objetivo de estabelecer padrões consistentes de organização, legibilidade e manutenção. Entre os principais aspectos considerados, estão:

1.  **Identação e espaçamento:** a formatação do HTML, CSS e JavaScript foi padronizada, incluindo a identação, o espaçamento entre linhas, a separação de blocos lógicos e outros aspectos que contribuem para a legibilidade do código.
2.  **Semântica e estrutura:** foram priorizados o uso adequado dos elementos semânticos do HTML e a organização lógica do código, visando melhorar a compreensão, a acessibilidade e a manutenção das aplicações.
3.  **Nomenclatura e convenções de escrita:** cada projeto passou por uma revisão na nomeação de variáveis, funções, classes, identificadores e demais elementos, buscando maior consistência e adequação às convenções de cada linguagem.
4.  **Correções e lógica:** as revisões também contemplaram a correção de bugs e o aprimoramento da lógica de implementação, de acordo com as necessidades de cada projeto. Essas mudanças fazem parte do escopo do repositório e buscam melhorar o funcionamento interno das aplicações sem alterar deliberadamente suas identidades visuais.

## 4. Conclusão

Este repositório nasceu de um objetivo em comum: preservar e revisitar as produções desenvolvidas ao longo da formação acadêmica e profissional.

Durante essa trajetória, experiências, aprendizados e descobertas contribuem continuamente para a evolução do conhecimento. Por isso, olhar para trás e revisitar aquilo que foi produzido é uma oportunidade de reconhecer o próprio progresso e identificar novas possibilidades de melhoria.

Neste caso, a proposta é preservar os primeiros passos dessa jornada, reinterpretando as soluções técnicas da época à luz dos conhecimentos adquiridos desde então.

Mais do que apresentar projetos antigos com um código renovado, este repositório busca demonstrar a evolução do conhecimento em uma área tão ampla quanto o desenvolvimento de sistemas e incentivar a busca constante por aprimoramento.
