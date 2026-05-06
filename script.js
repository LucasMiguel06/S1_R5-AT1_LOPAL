let selecione

do {
    selecione = Number(prompt("Selecione uma opção: 1 - selecione o produto \ 2 - lista de produtos \ 3 - sair"));
    switch (selecione) {

        case 1:

            // O menu ainda aparece break;
            break
        case 2:

            // O menu ainda aparece break;
            break
        case 3:
            alert("Sistema encerrado");
            break;

        default:
            alert("Ação invalida")


    }

} while (selecione !== 3);