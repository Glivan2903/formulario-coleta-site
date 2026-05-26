document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('briefing-form');
    const addLinkBtn = document.getElementById('add-link');
    const linksContainer = document.getElementById('links-container');
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');
    const copyBtn = document.getElementById('copy-btn');

    // Add new link fields
    addLinkBtn.addEventListener('click', () => {
        const linkItem = document.createElement('div');
        linkItem.className = 'link-item';
        linkItem.innerHTML = `
            <input type="text" class="link-title" placeholder="Título (Ex: WhatsApp, Instagram)">
            <input type="url" class="link-url" placeholder="URL (https://...)">
            <button type="button" class="btn-remove" onclick="removeLink(this)">✖</button>
        `;
        linksContainer.appendChild(linkItem);
    });

    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Gather basic data
        const nome = document.getElementById('nome').value.trim();
        const cnpj = document.getElementById('cnpj').value.trim();
        const segmento = document.getElementById('segmento').value.trim();
        
        const cep = document.getElementById('cep').value.trim();
        const endereco = document.getElementById('endereco').value.trim();
        const bairro = document.getElementById('bairro').value.trim();
        const cidade = document.getElementById('cidade').value.trim();
        
        const email = document.getElementById('email').value.trim();
        const telefones = document.getElementById('telefones').value.trim();
        const slogan = document.getElementById('slogan').value.trim();

        // Gather links
        const links = [];
        document.querySelectorAll('.link-item').forEach(item => {
            const title = item.querySelector('.link-title').value.trim();
            const url = item.querySelector('.link-url').value.trim();
            if (title && url) {
                links.push(`${title}: ${url}`);
            }
        });

        // Format the output
        let output = `Crie uma outra pasta seguindo todas as instruções para a empresa abaixo\n\n`;
        output += `Nome da empresa ${nome}\n`;
        if (cnpj) output += `CNPJ ${cnpj}\n`;
        if (endereco) output += `Endereço ${endereco}\n`;
        if (bairro) output += `Bairro ${bairro}\n`;
        if (cep) output += `CEP ${cep}\n`;
        if (cidade) output += `Cidade/Estado ${cidade}\n`;
        if (email) output += `E-mail ${email}\n`;
        output += `WhatsApp / Telefone de contato ${telefones}\n`;
        output += `Segmento da empresa ${segmento}\n`;
        
        if (slogan) {
            output += `\nSlogan: ${slogan}\n`;
        }

        if (links.length > 0) {
            output += `\nLinks para adicionar a pagina:\n`;
            links.forEach(link => {
                output += `${link}\n`;
            });
        }

        // Display the result
        resultText.value = output;
        resultContainer.classList.remove('hidden');
        
        // Scroll to result
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    });

    // Copy to clipboard
    copyBtn.addEventListener('click', () => {
        resultText.select();
        document.execCommand('copy');
        
        const originalText = copyBtn.innerText;
        copyBtn.innerText = 'Copiado com sucesso! ✓';
        copyBtn.style.backgroundColor = '#16a34a';
        
        setTimeout(() => {
            copyBtn.innerText = originalText;
            copyBtn.style.backgroundColor = '';
        }, 3000);
    });
});

// Global function for removing link items
window.removeLink = function(btn) {
    const item = btn.closest('.link-item');
    if (document.querySelectorAll('.link-item').length > 1) {
        item.remove();
    } else {
        // Just clear the inputs if it's the last one
        item.querySelector('.link-title').value = '';
        item.querySelector('.link-url').value = '';
    }
};
