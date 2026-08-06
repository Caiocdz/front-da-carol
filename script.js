const form = document.querySelector('form');

form.addEventListener('submit'), function(event) {
    event.preventDefault();

    const nome= document.getElementById('nome').value;
    const email= document.getElementById('email').value

    if (email.indexOf('@') === -1) {
        alert.window('Por favor, insira um endereço de e-mail válido.');
        return;
    }else{
        alert.window(`Obrigado, ${nome}!  ${email} bem vindo .`);
    }

    form.reset();

}