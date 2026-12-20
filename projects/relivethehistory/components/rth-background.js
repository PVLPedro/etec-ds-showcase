class Background extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const totalImages = 80;
        const maxImageIndex = 9;

        this.shadowRoot.innerHTML = `
            <style>
                @import url(./assets/css/background.css);
            </style>
        `;

        for (let index = 0; index < totalImages; index++) {
            const imageIndex = String((index % maxImageIndex) + 1).padStart(2, '0');

            const imageComponent = `
                <img
                    src="./assets/images/background/background-${imageIndex}.png"
                    class="illustration"
                />
            `;

            this.shadowRoot.innerHTML += imageComponent;
        }
    }
}

customElements.define('rth-background', Background);
