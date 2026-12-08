const aviso = sessionStorage.getItem('aviso');
if (aviso) {
  toast(aviso);
  sessionStorage.removeItem('aviso');
}

// $('form-login').onsubmit = async (e) => {
//   e.preventDefault();
//   try {
//     const { data } = await api.post('/login', {
//       email: $('l-email').value,
//       senha: $('l-senha').value
//     });
//     sessionStorage.setItem('token', data.token);
//     location.href = 'dispositivo.html';
//   } catch (erro) {
//     $('l-erro').textContent = mensagemDeErro(erro);
//   }
// };


function logar() {
  //console.log("Chamou o LOginnnnnn");

  async function logar() {
    try {
      const response = await axios.get('http://127.0.0.1:3000/login');
      console.log("Login recebido:", response.data);
     
      // Passa a lista retornada pela API para carregar na tabela
     logar(response.data);
    } catch (error) {
      console.error("Erro ao buscar login:", error);
      alert("Erro ao carregar o login.");
    }
  }




}
