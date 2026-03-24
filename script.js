document.addEventListener('DOMContentLoaded', () => {
    const botoesComprar = document.querySelectorAll('.btn-comprar');
    const contadorElemento = document.getElementById('contador-carrinho');
    const totalElemento = document.getElementById('total-carrinho');
    const listaCarrinhoElemento = document.getElementById('lista-carrinho');
    const modalTotalElemento = document.getElementById('modal-total-preco');

    let carrinho = []; // Lista para guardar os itens do carrinho

    // Função que atualiza a tela e o modal
    function atualizarTelaDoCarrinho() {
        contadorElemento.innerText = carrinho.length;

        // Soma os preços
        const total = carrinho.reduce((soma, item) => soma + item.preco, 0);
        const totalFormatado = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        totalElemento.innerText = totalFormatado;
        modalTotalElemento.innerText = totalFormatado;

        // Atualiza a lista dentro do Modal
        listaCarrinhoElemento.innerHTML = ''; 

        if (carrinho.length === 0) {
            listaCarrinhoElemento.innerHTML = '<li class="list-group-item text-center text-muted">Seu carrinho está vazio.</li>';
        } else {
            carrinho.forEach((item) => {
                const li = document.createElement('li');
                li.className = 'list-group-item d-flex justify-content-between align-items-center px-0';
                li.innerHTML = `
                    <div>
                        <h6 class="my-0" style="font-family: 'Georgia', serif;">${item.nome}</h6>
                    </div>
                    <span class="text-muted fw-bold">${item.precoFormatado}</span>
                `;
                listaCarrinhoElemento.appendChild(li);
            });
        }
    }

    // Ação de clicar no botão "Adicionar"
    botoesComprar.forEach(botao => {
        botao.addEventListener('click', function(event) {
            event.preventDefault();

            const card = this.closest('.card-body');
            const nomeProduto = card.querySelector('.card-title').innerText;
            const precoTexto = card.querySelector('.preco').innerText;
            
            // Transforma "R$ 261,16" em número "261.16"
            const precoNumero = parseFloat(precoTexto.replace('R$ ', '').replace('.', '').replace(',', '.'));

            // Adiciona o produto na lista
            carrinho.push({
                nome: nomeProduto,
                preco: precoNumero,
                precoFormatado: precoTexto
            });

            atualizarTelaDoCarrinho();

            // Animação visual no botão
            const textoOriginal = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check me-2"></i>Adicionado!';
            this.style.backgroundColor = '#198754';
            this.style.color = '#fff';

            setTimeout(() => {
                this.innerHTML = textoOriginal;
                this.style.backgroundColor = '';
            }, 1500);
        });
    });
});

// Botão de Finalizar Compra dentro do Modal
function finalizarCompra() {
    const contador = document.getElementById('contador-carrinho').innerText;
    
    if(contador === '0') {
        alert('Seu carrinho está vazio! Adicione perfumes antes de finalizar.');
    } else {
        // Salva o valor total da compra na memória do navegador para usar na próxima página
        const valorTotal = document.getElementById('modal-total-preco').innerText;
        localStorage.setItem('totalDaCompra', valorTotal);
        
        // Redireciona o usuário para a página de pagamento
        window.location.href = "checkout.html";
    }
}