
document.addEventListener("DOMContentLoaded", () => {

    // Seleciona todos os assentos existentes no HTML
    const assentos = document.querySelectorAll(".assento");

    // Captura os elementos que mostram as informações dos assentos
    const assentoSelecionado = document.querySelector("#assento-selecionado");
    const fileiraSelecionada = document.querySelector("#fileira-selecionada");
    const statusAssento = document.querySelector("#status-assento");

    // Captura os elementos do contador e do resumo
    const quantidadeAssentos = document.querySelector("#quantidade-assentos");
    const resumoAssentos = document.querySelector("#resumo-assentos");

    // Captura os botões de confirmação e limpeza
    const botaoConfirmar = document.querySelector("#confirmar-reserva");
    const botaoLimpar = document.querySelector("#limpar-selecao");

    // Armazena todos os assentos selecionados
    let assentosSelecionados = [];


    // FUNÇÃO: Atualizar informações dos assentos
    function atualizarInformacoes() {

        // Atualiza a quantidade de assentos selecionados
        quantidadeAssentos.textContent = assentosSelecionados.length;

        // Verifica se existe algum assento selecionado
        if (assentosSelecionados.length === 0) {

            // Volta as informações para o estado inicial
            assentoSelecionado.textContent = "Nenhum";
            fileiraSelecionada.textContent = "--";
            resumoAssentos.textContent = "Nenhum assento selecionado";
            statusAssento.textContent = "Aguardando seleção";

        } else {

            // Cria uma lista com os números dos assentos
            const numerosAssentos = assentosSelecionados.map(assento => assento.textContent);

            // Exibe todos os assentos selecionados
            assentoSelecionado.textContent = numerosAssentos.join(", ");

            // Exibe as fileiras selecionadas
            fileiraSelecionada.textContent = [...new Set(numerosAssentos.map(numero => numero.charAt(0)))].join(", ");

            // Atualiza o resumo dos assentos
            resumoAssentos.textContent = numerosAssentos.join(", ");

            // Atualiza o status
            statusAssento.textContent = "Assentos disponíveis para reserva";
        }

        // Habilita ou desabilita os botões
        botaoConfirmar.disabled = assentosSelecionados.length === 0;
        botaoLimpar.disabled = assentosSelecionados.length === 0;
    }


    // FUNCIONALIDADE 1: Selecionar e desmarcar vários assentos
    assentos.forEach(assento => {

        // Identifica quando o usuário clica em um assento
        assento.addEventListener("click", () => {

            // FUNCIONALIDADE 2: Verificar se o assento está ocupado
            if (assento.classList.contains("ocupado")) {

                // Informa que o assento não está disponível
                statusAssento.textContent = "Assento ocupado";

                return;
            }

            // Verifica se o assento já está selecionado
            if (assentosSelecionados.includes(assento)) {

                // Remove a seleção do assento
                assento.classList.remove("selecionado");

                // Remove o assento da lista
                assentosSelecionados = assentosSelecionados.filter(item => item !== assento);

            } else {

                // Adiciona a classe de selecionado
                assento.classList.add("selecionado");

                // Adiciona o assento à lista
                assentosSelecionados.push(assento);
            }

            // Atualiza contador, resumo e informações
            atualizarInformacoes();

        });

    });


    // FUNCIONALIDADE 3: Confirmar a reserva
    botaoConfirmar.addEventListener("click", () => {

        // Verifica se existe algum assento selecionado
        if (assentosSelecionados.length === 0) {

            // Exibe um aviso caso nenhum assento tenha sido escolhido
            alert("Selecione pelo menos um assento!");

            return;
        }

        // Cria uma lista com os números dos assentos
        const numerosAssentos = assentosSelecionados.map(assento => assento.textContent);

        // Exibe uma mensagem confirmando a reserva simulada
        alert("Reserva simulada com sucesso! Assentos: " + numerosAssentos.join(", "));


        // FUNCIONALIDADE 4: Marcar os assentos como ocupados
        assentosSelecionados.forEach(assento => {

            // Remove a seleção
            assento.classList.remove("selecionado");

            // Marca o assento como ocupado
            assento.classList.add("ocupado");

        });

        // Limpa a lista de assentos selecionados
        assentosSelecionados = [];

        // Atualiza as informações da página
        atualizarInformacoes();

    });


    // FUNCIONALIDADE 5: Limpar todos os assentos selecionados
    botaoLimpar.addEventListener("click", () => {

        // Remove a seleção visual de todos os assentos
        assentosSelecionados.forEach(assento => {
            assento.classList.remove("selecionado");
        });

        // Esvazia a lista de assentos
        assentosSelecionados = [];

        // Atualiza as informações da página
        atualizarInformacoes();

    });


    // Inicializa as informações da página
    atualizarInformacoes();

});
