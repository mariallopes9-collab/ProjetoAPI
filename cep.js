async function buscarCEP() {
    const cepInput = document.getElementById("cep");
    const cep = cepInput.value.replace(/\D/g, ""); // remove tudo que não é número

    if (cep.length !== 8) {
        document.getElementById("resultado").textContent = "Por favor, insira um CEP válido com 8 números.";
        return;
    }

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.erro) {
            document.getElementById("resultado").textContent = "CEP não encontrado!";
            document.getElementById("rua").value = "";
            document.getElementById("bairro").value = "";
            document.getElementById("cidade").value = "";
            document.getElementById("estado").value = "";
        } else {
            document.getElementById("resultado").textContent = "";
            document.getElementById("rua").value = data.logradouro;
            document.getElementById("bairro").value = data.bairro;
            document.getElementById("cidade").value = data.localidade;
            document.getElementById("estado").value = data.uf;
        }
    } catch (error) {
        document.getElementById("resultado").textContent = "Erro ao buscar CEP!";
        console.error(error);
    }
}

// Evento do botão
document.getElementById("buscar").addEventListener("click", buscarCEP);
