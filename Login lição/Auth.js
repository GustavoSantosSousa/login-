class Auth {
  constructor() {
    this.auth = firebase.auth();
  }

  async cadastrar(email, senha) {
    try {
      await this.auth.createUserWithEmailAndPassword(email, senha);
      alert("Usuário cadastrado com sucesso!");
      window.location.href = "login.html";
    } catch (error) {
      alert("Erro: " + error.message);
    }
  }

  async login(email, senha) {
    try {
      await this.auth.signInWithEmailAndPassword(email, senha);
      window.location.href = "perfil.html";
    } catch (error) {
      alert("Erro: " + error.message);
    }
  }

  logout() {
    this.auth.signOut().then(() => {
      window.location.href = "login.html";
    });
  }
}
