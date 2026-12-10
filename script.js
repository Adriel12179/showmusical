
document.addEventListener("DOMContentLoaded", () => {

    // Seleciona todos os assentos existentes no HTML
    const assentos = document.querySelectorAll(".assento");

    // Captura os elementos que mostram as informações do assento
    const assentoSelecionado = document.querySelector("#assento-selecionado");
    const fileiraSelecionada = document.querySelector("#fileira-selecionada");
    const statusAssento = document.querySelector("#status-assento");

    // Captura o botão de confirmação da reserva
    const botaoConfirmar = document.querySelector("#confirmar-reserva");

    // Armazena o assento que o usuário selecionou
    let assentoAtual = null;


    // FUNCIONALIDADE 1: Selecionar e desmarcar assentos
    assentos.forEach(assento => {

        // Identifica quando o usuário clica em um assento
        assento.addEventListener("click", () => {


            // FUNCIONALIDADE 2: Verificar se o assento está ocupado
            if (assento.classList.contains("ocupado")) {

                // Informa que o assento não está disponível
                statusAssento.textContent = "Assento ocupado";

                return;
            }


            // Verifica se o usuário clicou novamente no mesmo assento
            if (assentoAtual === assento) {

                // Remove a seleção do assento
                assento.classList.remove("selecionado");

                // Limpa o assento armazenado
                assentoAtual = null;

                // Volta as informações para o estado inicial
                assentoSelecionado.textContent = "Nenhum";
                fileiraSelecionada.textContent = "--";
                statusAssento.textContent = "Aguardando seleção";

                // Desabilita o botão de confirmação
                botaoConfirmar.disabled = true;

            } else {

                // Remove a seleção anterior, caso exista
                if (assentoAtual !== null) {
                    assentoAtual.classList.remove("selecionado");
                }

                // Marca o novo assento como selecionado
                assento.classList.add("selecionado");

                // Guarda o novo assento selecionado
                assentoAtual = assento;


                // FUNCIONALIDADE 3: Mostrar informações do assento
                // Exibe o número do assento escolhido
                assentoSelecionado.textContent = assento.textContent;

                // Identifica e mostra a fileira do assento
                fileiraSelecionada.textContent = assento.textContent.charAt(0);

                // Atualiza o status do assento
                statusAssento.textContent = "Disponível para reserva";


                // Habilita o botão de confirmação
                botaoConfirmar.disabled = false;

            }

        });

    });


    // FUNCIONALIDADE 4: Confirmar a reserva
    botaoConfirmar.addEventListener("click", () => {

        // Verifica se existe algum assento selecionado
        if (assentoAtual === null) {

            // Exibe um aviso caso nenhum assento tenha sido escolhido
            alert("Selecione um assento primeiro!");

            return;
        }

        // Exibe uma mensagem confirmando a reserva simulada
        alert("Reserva simulada com sucesso! Assento: " + assentoAtual.textContent);


        // FUNCIONALIDADE 5: Marcar o assento como ocupado
        // Remove a seleção e altera o status do assento
        assentoAtual.classList.remove("selecionado");
        assentoAtual.classList.add("ocupado");


        // FUNCIONALIDADE 6: Limpar as informações da seleção
        assentoSelecionado.textContent = "Nenhum";
        fileiraSelecionada.textContent = "--";
        statusAssento.textContent = "Aguardando seleção";

        // Limpa o assento armazenado
        assentoAtual = null;

        // Desabilita novamente o botão de confirmação
        botaoConfirmar.disabled = true;

    });

});
