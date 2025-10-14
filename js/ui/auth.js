import { login } from "../modules/auth.js";

export function loginUI() {
    const form = document.getElementById("formLogin");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        console.log("tentando logar...");
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        if (!email || !password) {
            Swal.fire({
                icon: 'error',
                title: 'erro de login',
                text: 'Por favor, preencha todos os campos.',
                confirmButtonText: 'Tentar novamente'

            })
            return;
        }
        try {
            await login(email, password)
            Swal.fire({
                icon: 'success',
                title: 'Login bem sucessido',
                text: 'Redirecionando...',
                showConfirmButton: false,
                timer : 1500

            })
            window.location.href = "dash.html";

        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Erro ao efetuar o login',
                text: error.message || 'erro no login',
                confirmButtonText: 'Tentar novamente'

            })
        }
    });
}
export function registerUi(){
    const form = document.getElementById("formRegister");
    if (!form) return;
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        console.log("tentando registrar...");
        const email = document.getElementById("email").value;
        const nome = document.getElementById("nome").value;
        const senha = document.getElementById("senha").value;
        if (!email || !nome || !senha) {
            Swal.fire({
                icon: 'error',
                title: 'erro de registro',
                text: 'Por favor, preencha todos os campos.',
                confirmButtonText: 'Tentar novamente'

            })
            return;
        }
        try {
            await login(email, nome, senha)
            Swal.fire({
                icon: 'success',
                title: 'Registro bem sucessido',
                text: 'Redirecionando...',
                showConfirmButton: false,
                timer : 1500

            })
            window.location.href = "dash.html";

        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Erro ao efetuar o registro',
                text: error.message || 'erro no registro',
                confirmButtonText: 'Tentar novamente'

            })
        }
    });
}