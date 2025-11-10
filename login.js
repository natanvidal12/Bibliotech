function toggleCards(showLogin) {
            const loginCard = document.getElementById('loginCard');
            const registerCard = document.getElementById('registerCard');

            if (showLogin) {
                registerCard.classList.remove('show');
                setTimeout(() => {
                    loginCard.classList.add('show');
                }, 300); 
            } else {
                loginCard.classList.remove('show');
                setTimeout(() => {
                    registerCard.classList.add('show');
                }, 300);
            }
        }
        document.getElementById('btnToRegister').addEventListener('click', (e) => {
            e.preventDefault();
            toggleCards(false);
        });
        document.getElementById('btnToLogin').addEventListener('click', (e) => {
            e.preventDefault();
            toggleCards(true);
        });



        
function entrar(){
    let login = document.getElementById('usuario').value.trim();
    if (login === ""){
        alert("Digite um nome de usuário!");
    }else{
        localStorage.setItem('nomeusuario', login);
        window.location.href = "index.html";
    }
}

const senha = document.getElementById("registerSenha");
const checkbox = document.getElementById("registerExibirSenha");
checkbox.addEventListener("change", () => {
    if (checkbox.checked){
        senha.type = "text";
    }else{
        senha.type = "password";
    }
});

const check = document.getElementById("ExibirSenha");
const password = document.getElementById("senhausuario");
check.addEventListener("change", () => {
    if (check.checked){
        password.type = "text";
    }else{
        password.type = "password";
    }
});

function registrar(){
    let registrar = document.getElementById('registerExibirSenha').value.trim();
    if (registrar === ""){
        alert("Registre seu usuário antes de prosseguir!");
    }else{
        localStorage.setItem('nomeusuario', registrar);
        window.location.href = "index.html";
    }
}