
    const selectServico = document.getElementById('servico');
    const txtValorEstimado = document.getElementById('valorEstimado');
    const formOrcamento = document.getElementById('formOrcamento');

    // 1. Regra de Negócio Atualizar preco
    selectServico.addEventListener('change', function() {
        const opcaoSelecionada = this.value;
        let valor = 0;

        //  para definir o preço
        switch(opcaoSelecionada) {
            case 'tela':
                valor = 300.00;
                break;
            case 'bateria':
                valor = 150.00;
                break;
            case 'limpeza':
                valor = 100.00;
                break;
            default:
                valor = 0.00;
        }

        // Atualiza o texto na tela 
        txtValorEstimado.textContent = `Valor Estimado: R$ ${valor.toFixed(2).replace('.', ',')}`;
    });

    // 2. Regra de Negócio Validação de Envio do Formulário
    formOrcamento.addEventListener('submit', function(event) {
        // Impede o formulário de recarregar a página antes da validação
        event.preventDefault(); 

        const inputNome = document.getElementById('nome').value.trim();
        const inputEmail = document.getElementById('email').value.trim();
        const servicoEscolhido = selectServico.value;

        // Verifica se os campos estão em branco
        if (inputNome === "" || inputEmail === "") {
            alert("Por favor, preencha todos os campos obrigatórios (Nome e E-mail)!");
            return;
        }

        // Verifica se o usuário esqueceu de escolher um serviço
        if (servicoEscolhido === "") {
            alert("Por favor, selecione um serviço para simular o orçamento!");
            return;
        }

        // Se passar por todas as validações, exibe o sucesso
        alert(`Obrigado, ${inputNome}! Seu pedido de orçamento foi enviado com sucesso. Entraremos em contato pelo e-mail: ${inputEmail}.`);
        
        // Limpa o formulário e resgata o valor padrão
        formOrcamento.reset();
        txtValorEstimado.textContent = "Valor Estimado: R$ 0,00";
    });