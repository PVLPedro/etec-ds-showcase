class Background extends HTMLElement {
    constructor() {
        super();

        this.attachShadow({ mode: 'open' });

        this.shadowRoot.innerHTML = `
            <style>
                @import url(./src/css/background.css);
            </style>
            <div class="rth-background"></div>
        `;

        this.resizeTimeout = null;

        this.observer = new ResizeObserver((entries) => {
            clearTimeout(this.resizeTimeout);

            const width = entries[0].contentRect.width;
            const height = entries[0].contentRect.height;

            this.resizeTimeout = setTimeout(() => {
                this.render(width, height);
            }, 200);
        });
    }

    connectedCallback() {
        this.observer.observe(this);
    }

    render(width, height) {
        if (height === 0 || width === 0) return;

        let totalImages = Math.round((width / height) * 60);

        if (this?.lastTotal === totalImages) return;

        this.lastTotal = totalImages;

        const maxImageIndex = 9;

        let imagesHtml = '';

        for (let index = 0; index < totalImages; index++) {
            const imageIndex = String((index % maxImageIndex) + 1).padStart(2, '0');

            imagesHtml += `
                <img
                    src="./assets/images/background/background-${imageIndex}.png"
                    class="illustration"
                    alt=""
                />
            `;
        }

        this.shadowRoot.querySelector('.rth-background').innerHTML = `
            ${imagesHtml}
        `;
    }

    disconnectedCallback() {
        clearTimeout(this.resizeTimeout);
        this.observer.disconnect();
    }
}

customElements.define('rth-background', Background);
