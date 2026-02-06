const URL = 'https://dummyjson.com/auth/login'

const form = document.getElementById('login');
//serve para selecionar o formulario

form.addEventListener('submit', async function (event) {
    event.preventDefault(); // Evita que o forms seja mandado sem preencher as parada

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const responsavel = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: username,
                password: password,
                expiresInMins: 120
            }),
            credentials: 'include' 
        });

        // nao sei para que serve informação pega da api
        const data = await responsavel.json();
        console.log(data);

        if (responsavel.ok) {
            // se o login for ok
            alert(`Bem-vindo, ${data.firstName}!`);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data));

            // manda para a proxima pag
            window.location.href = 'posts.html';
        } else {
            // se der errado
            alert('Usuário ou senha inválidos!');
        }
    } catch (error) {
        console.error('Erro no login:', error);
        alert('Ocorreu um erro no login.');
    }
});

// Função do logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    alert('Logout feito com sucesso!');
}




