const formCadastro = document.querySelector('form');

formCadastro.addEventListener('submit', async (event) => {
  event.preventDefault();

  // Pega os inputs na exata ordem em que aparecem na tela:
  // [0] Nome | [1] E-mail | [2] Senha | [3] Confirmar senha
  const inputs = formCadastro.querySelectorAll('input');
  const nome = inputs[0]?.value.trim();
  const email = inputs[1]?.value.trim();
  const senha = inputs[2]?.value;
  const confirmarSenha = inputs[3]?.value;

  if (!nome || !email || !senha) {
    alert('Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  if (confirmarSenha !== undefined && senha !== confirmarSenha) {
    alert('As senhas não coincidem!');
    return;
  }

  try {
    const resposta = await fetch('http://localhost:3000/cadastro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, email, senha })
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      alert('Conta criada e salva no MySQL com sucesso!');
      window.location.href = 'login.html'; // Ajusta se o arquivo de login tiver outro nome
    } else {
      alert('Erro: ' + (dados.erro || 'Não foi possível cadastrar.'));
    }
  } catch (erro) {
    console.error('Erro de conexão:', erro);
    alert('Não foi possível conectar ao servidor.');
  }
});