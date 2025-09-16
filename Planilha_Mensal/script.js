document.addEventListener('DOMContentLoaded', () => {
    const dataInput = document.getElementById('data');
    const descricaoInput = document.getElementById('descricao');
    const valorInput = document.getElementById('valor');
    const adicionarBtn = document.getElementById('adicionarGasto');
    const listaGastosTbody = document.getElementById('listaGastos');
    const totalGastosSpan = document.getElementById('totalGastos');

    let gastos = [];

    const carregarGastos = () => {
        const gastosSalvos = localStorage.getItem('gastos');
        if (gastosSalvos) {
            gastos = JSON.parse(gastosSalvos);
        }
        renderizarGastos();
    };

    const salvarGastos = () => {
        localStorage.setItem('gastos', JSON.stringify(gastos));
    };

    const formatarData = (dataCompleta) => {
        const [ano, mes, dia] = dataCompleta.split('-');
        return `${dia}/${mes}`;
    };

    const renderizarGastos = () => {
        listaGastosTbody.innerHTML = '';
        let total = 0;

        gastos.forEach((gasto, index) => {
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${gasto.data}</td>
                <td>${gasto.descricao}</td>
                <td>R$ ${gasto.valor.toFixed(2)}</td>
                <td><button onclick="removerGasto(${index})">Remover</button></td>
            `;
            
            listaGastosTbody.appendChild(tr);
            total += gasto.valor;
        });

        totalGastosSpan.textContent = total.toFixed(2);
    };

    const adicionarGasto = () => {
        const data = dataInput.value;
        const descricao = descricaoInput.value.trim();
        const valor = parseFloat(valorInput.value);

        if (data && descricao && !isNaN(valor) && valor > 0) {
            // Formata a data para exibir apenas dia/mês
            const dataFormatada = formatarData(data);
            
            const novoGasto = { data: dataFormatada, descricao, valor };
            gastos.push(novoGasto);
            salvarGastos();
            renderizarGastos();

            dataInput.value = '';
            descricaoInput.value = '';
            valorInput.value = '';
            descricaoInput.focus();
        } else {
            alert('Por favor, preencha a data, descrição e o valor corretamente.');
        }
    };

    adicionarBtn.addEventListener('click', adicionarGasto);
    
    valorInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            adicionarGasto();
        }
    });

    window.removerGasto = (index) => {
        gastos.splice(index, 1);
        salvarGastos();
        renderizarGastos();
    };

    carregarGastos();
});