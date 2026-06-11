const form = {
    result: () => document.getElementById("resultado")
}

const num = (valor) => {
    form.result().value += valor;
}

const excluir = () => {
    form.result().value = "";
}


const res = () =>{
    form.result().value = eval(form.result().value);
}
