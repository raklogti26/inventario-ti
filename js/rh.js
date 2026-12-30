/* =====================================
   RH - INVENTÁRIO TI V3
   Versão inicial
===================================== */

document.addEventListener("DOMContentLoaded", iniciarRH);

let colaboradores = [];

function iniciarRH() {

    const btnNovo = document.getElementById("btnNovoColaborador");
    const btnFechar = document.getElementById("btnFecharModal");
    const btnCancelar = document.getElementById("btnCancelar");

    const pesquisa = document.getElementById("pesquisaColaborador");
    const filtroStatus = document.getElementById("filtroStatus");

    const formulario = document.getElementById("formColaborador");

    btnNovo.addEventListener("click", abrirModal);

    btnFechar.addEventListener("click", fecharModal);

    btnCancelar.addEventListener("click", fecharModal);

    pesquisa.addEventListener("input", listarColaboradores);

    filtroStatus.addEventListener("change", listarColaboradores);

    formulario.addEventListener("submit", salvarColaborador);

    document.getElementById("modalColaborador")
        .addEventListener("click", function(evento) {

            if (evento.target === this) {
                fecharModal();
            }

        });

    document.addEventListener("keydown", function(evento) {

        if (evento.key === "Escape") {
            fecharModal();
        }

    });

    atualizarIndicadores();
    listarColaboradores();
}

/* =====================================
   MODAL
===================================== */

function abrirModal() {

    document.getElementById("formColaborador").reset();

    document.getElementById("colaboradorId").value = "";

    document.getElementById("tituloModal").textContent =
        "Novo Colaborador";

    document.getElementById("modalColaborador")
        .classList.add("aberto");

}

function fecharModal() {

    document.getElementById("modalColaborador")
        .classList.remove("aberto");

}

/* =====================================
   INDICADORES
===================================== */

function atualizarIndicadores() {

    const total = colaboradores.length;

    const ativos = colaboradores.filter(
        colaborador => colaborador.status === "Ativo"
    ).length;

    const inativos = colaboradores.filter(
        colaborador => colaborador.status === "Inativo"
    ).length;

    document.getElementById("totalColaboradores").textContent = total;

    document.getElementById("totalAtivos").textContent = ativos;

    document.getElementById("totalInativos").textContent = inativos;

}

/* =====================================
   LISTAGEM
===================================== */

function listarColaboradores() {

    const tabela = document.getElementById("tabelaColaboradores");

    const pesquisa = document.getElementById("pesquisaColaborador")
        .value.toLowerCase().trim();

    const status = document.getElementById("filtroStatus").value;

    tabela.innerHTML = "";

    const filtrados = colaboradores.filter(colaborador => {

        const nome = (colaborador.nome || "").toLowerCase();

        const correspondeNome = nome.includes(pesquisa);

        const correspondeStatus =
            !status || colaborador.status === status;

        return correspondeNome && correspondeStatus;

    });

    if (filtrados.length === 0) {

        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 6;
        celula.textContent = "Nenhum colaborador encontrado.";
        celula.style.textAlign = "center";

        linha.appendChild(celula);
        tabela.appendChild(linha);

        return;
    }

    filtrados.forEach(colaborador => {

        const linha = document.createElement("tr");

        const valores = [
            colaborador.nome,
            colaborador.cargo,
            colaborador.setor,
            colaborador.lider,
            colaborador.status
        ];

        valores.forEach(valor => {

            const celula = document.createElement("td");

            celula.textContent = valor || "-";

            linha.appendChild(celula);

        });

        const acoes = document.createElement("td");
        acoes.textContent = "Ações pendentes";

        linha.appendChild(acoes);
        tabela.appendChild(linha);

    });

}

/* =====================================
   SALVAR COLABORADOR
   Integração futura com Firestore
===================================== */

function salvarColaborador(evento) {

    evento.preventDefault();

    alert(
        "Cadastro ainda não habilitado. " +
        "A integração com o Firebase será realizada na próxima fase."
    );

}