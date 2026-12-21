class Card extends HTMLElement {
    connectedCallback() {
        const type = this.getAttribute('type') || '01-artists';
        const index = this.getAttribute('index') || '001';
        const name = this.getAttribute('name') || 'Nome da Carta';
        const target = this.dataset.target || 'artists';

        const slot = this.innerHTML;

        this.innerHTML = `
            <div class="card ${target}">
                <img src="./assets/images/content/${type}/card-${index}.png" alt="${name}" />
                <span class="card-name">${name}</span>
                <div class="info">
                    <h4>${name}</h4>
                    ${slot}
                </div>
            </div>
        `;
    }
}

customElements.define('rth-card', Card);
