const receitas = [];
const despesas = [];

const lista = document.getElementById("lista");
const saldoEl = document.getElementById("saldo");

function gerenciarAcao(acao) {

  switch (acao) {
    case 'adicionarReceita': {
      const valor = prompt("Digite o valor da receita:");
      if (valor === null) return; 

      const numero = Number(valor);

      if (Number.isNaN(numero) || numero <= 0) {
        alert("ERRO: Digite um valor numérico válido e maior que 0!");
      } else {
        receitas.push(numero);
        alert("Receita adicionada com sucesso!");
        const li = document.createElement("li");
        li.textContent = `+ Receita: R$ ${numero}`;
        li.className = "receita";
        lista.appendChild(li);
      }
      break;
    }

    case 'adicionarDespesa': {
      const valor = prompt("Digite o valor da despesa:");
      if (valor === null) return;

      const numero = Number(valor);
      
            if (Number.isNaN(numero) || numero <= 0) {
        alert("ERRO: Digite um valor numérico válido e maior que 0!");
      } else {
        despesas.push(numero);
        alert("Despesa adicionada com sucesso!");
                const li = document.createElement("li");
        li.textContent = `- Despesa: R$ ${numero}`;
        li.className = "despesa";
        lista.appendChild(li);
      }
      break;
    }

    case 'removerReceita': {
                if (receitas.length === 0) {
            alert("Não há receitas para remover!");
        } else {
            const removida = receitas.pop(); 
            const itensDaLista = lista.getElementsByTagName('li');
            let i = itensDaLista.length - 1;
            let itemRemovido = false;

            while (i >= 0 && !itemRemovido) {
                if (itensDaLista[i].classList.contains('receita')) {
                    itensDaLista[i].remove();
                    itemRemovido = true; 
                }
                i--;
            }
            alert(`A receita de R$ ${removida} foi removida.`);
        }
        break;
    }

    case 'removerDespesa': {
        if (despesas.length === 0) {
            alert("Não há despesas para remover!");
        } else {
            const removida = despesas.pop();
            
            const itensDaLista = lista.getElementsByTagName('li');
            let i = itensDaLista.length - 1;
            let itemRemovido = false;

            while (i >= 0 && !itemRemovido) {
                if (itensDaLista[i].classList.contains('despesa')) {
                    itensDaLista[i].remove();
                    itemRemovido = true;
                }
                i--;
            }
            alert(`A despesa de R$ ${removida} foi removida.`);
        }
        break;
    }

    case 'calcularSaldo': {
      let totalReceitas = 0;
      let totalDespesas = 0;
            
      for (let i = 0; i < receitas.length; i++) {
        totalReceitas += receitas[i];
      }
      
      for (let i = 0; i < despesas.length; i++) {
        totalDespesas += despesas[i];
      }

      const saldo = totalReceitas - totalDespesas;
      alert(`Saldo final: R$ ${saldo}`);
      saldoEl.textContent = `Saldo Final: R$ ${saldo}`;

   
      if (saldo >= 0) {
        saldoEl.style.color = "green";
      } else {
        saldoEl.style.color = "red";
      }
      break;
    }
  }
}

document.getElementById("btnReceita").addEventListener("click", () => gerenciarAcao('adicionarReceita'));
document.getElementById("btnDespesa").addEventListener("click", () => gerenciarAcao('adicionarDespesa'));
document.getElementById("btnSaldo").addEventListener("click", () => gerenciarAcao('calcularSaldo'));
document.getElementById("btnRemoverReceita").addEventListener("click", () => gerenciarAcao('removerReceita'));
document.getElementById("btnRemoverDespesa").addEventListener("click", () => gerenciarAcao('removerDespesa'));