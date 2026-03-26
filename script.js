let contador = 0;

// PEGANDO ELEMENTOS
const mais = document.getElementById("mais");
const menos = document.getElementById("menos");
const contadorSpan = document.getElementById("contador");

const inputTexto = document.getElementById("inputTexto");
const areaTexto = document.getElementById("areaTexto");
const charCount = document.getElementById("charCount");

const tipoLista = document.getElementById("tipoLista");
const addLista = document.getElementById("addLista");
const areaLista = document.getElementById("areaLista");

const reset = document.getElementById("reset");


// ➕ CONTADOR +
mais.addEventListener("click", () => {
    contador++;
    contadorSpan.textContent = contador;
});

// ➖ CONTADOR -
menos.addEventListener("click", () => {
    if (contador > 0) {
        contador--;
        contadorSpan.textContent = contador;
    } else {
        alert("O contador já está em zero!");
    }
});


// ⌨️ ENTER adiciona texto
inputTexto.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        let p = document.createElement("p");
        p.textContent = inputTexto.value;
        areaTexto.appendChild(p);
        inputTexto.value = "";
        charCount.textContent = 0;
    }
});


// 🔢 CONTADOR DE CARACTERES (sem espaço)
inputTexto.addEventListener("input", () => {
    let texto = inputTexto.value.replace(/\s/g, "");
    charCount.textContent = texto.length;
});


// 📋 ADICIONAR LISTA
addLista.addEventListener("click", () => {
    let tipo = tipoLista.value;
    let lista = document.createElement(tipo);

    let item = document.createElement("li");
    item.textContent = "Novo item";

    lista.appendChild(item);
    areaLista.appendChild(lista);
});


// 🔄 RESET
reset.addEventListener("click", () => {
    contador = 0;
    contadorSpan.textContent = 0;
    areaTexto.innerHTML = "";
    areaLista.innerHTML = "";
    inputTexto.value = "";
    charCount.textContent = 0;
});