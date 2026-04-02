function cadastrar(){
    var usuario = document.getElementById('inputNome').value
    var sobrenome = document.getElementById('inputSobrenome').value
    var rg = document.getElementById('inputRg').value
    var rua = document.getElementById('inputRua').value
    var bairro = document.getElementById('inputBairro').value
    var ncasa = document.getElementById('inputNcasa').value
    var cidade = document.getElementById('inputCidade').value
    var cep = document.getElementById('inputCep').value
    var estado = document.getElementById('inputEstado').value

    

    if(usuario != '' && sobrenome != '' && rg != '' && rua != '' && bairro != '' && ncasa != '' && cidade != '' && cep != '' && estado != ''){
        window.location.reload();
        alert("Login feito com sucesso")
    }else{
        document.getElementById('erro').innerHTML = 'Preencha todos os campos'
        
    }
}