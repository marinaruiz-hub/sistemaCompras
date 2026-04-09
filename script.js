document.addEventListener("DOMContentLoaded", function () {

    let carrinho = [];

    function getProdutoSelecionado() {
    const produtos = document.getElementsByName("produto");

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].checked) {
            return produtos[i].value;
        }
    }

    return null;
}


    // 👉 Adicionar ao carrinho
    document.getElementById("addCarrinho").addEventListener("click", function () {
        const produto = getProdutoSelecionado();
        const quantidade = document.getElementById("quantidadeProduto").value;

        if (!produto) {
            document.getElementById("resProduto").textContent = "⚠️ Selecione um produto!";
            return;
        }

        carrinho.push({
            produto,
            quantidade
        });

        document.getElementById("resProduto").textContent = "✅ Produto adicionado ao carrinho!";
    });

    // 👉 Finalizar compra
    document.getElementById("finalizarCompra").addEventListener("click", function () {
        const pagamento = document.getElementById("pagamento").value;

        if (carrinho.length === 0) {
            document.getElementById("resProduto").textContent = "⚠️ Carrinho vazio!";
            return;
        }

        if (!pagamento) {
            document.getElementById("resPagamento").textContent = "⚠️ Selecione o pagamento!";
            return;
        }

        let resumo = "🧾 Pedido:\n";

        carrinho.forEach(item => {
            resumo += `${item.produto} x${item.quantidade} | `;
        });

        document.getElementById("resProduto").textContent = resumo;
        document.getElementById("resPagamento").textContent = "💳 Pagamento: " + pagamento;
    });

});