// criamos as variaveis para armazenar o valor que digitamos no formulário
let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputPassword1")
let login = document.querySelector("#Login")

// banco de dados fake
let emailBanco = "arturgamamelo01@gmail.com"
let senhaBanco = "arturgama1108"
login.addEventListener("click", (e) => {
    e.preventDefault();

    if (email.value === emailBanco && senha.value === senhaBanco) {
        alert("Acesso permitido")
    } else {
        console.log(email.value, senha.value)
        alert("Acesso negado")
    }
})