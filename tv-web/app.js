
function showLogin(type) {
  const bradForm = document.getElementById("bradForm");
  const directForm = document.getElementById("directForm");
  const bradOption = document.getElementById("bradOption");
  const directOption = document.getElementById("directOption");
  const message = document.getElementById("message");

  message.textContent = "";

  if (type === "brad") {
    bradForm.hidden = false;
    directForm.hidden = true;

    bradOption.classList.add("active");
    directOption.classList.remove("active");
  } else {
    bradForm.hidden = true;
    directForm.hidden = false;

    directOption.classList.add("active");
    bradOption.classList.remove("active");
  }
}

document.getElementById("bradForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const code = document.getElementById("bradCode").value.trim();
  const user = document.getElementById("bradUser").value.trim();
  const password = document.getElementById("bradPassword").value;

  if (!code || !user || !password) {
    showMessage("Preencha todos os campos.");
    return;
  }

  showMessage("Tela preparada! A validação do código BRAD será conectada ao servidor na próxima etapa.");
});

document.getElementById("directForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const server = document.getElementById("server").value.trim();
  const user = document.getElementById("directUser").value.trim();
  const password = document.getElementById("directPassword").value;

  if (!server || !user || !password) {
    showMessage("Preencha todos os campos.");
    return;
  }

  try {
    const address = new URL(server);

    if (address.protocol !== "https:" && address.protocol !== "http:") {
      showMessage("Digite um endereço HTTP ou HTTPS válido.");
      return;
    }
  } catch {
    showMessage("Digite um endereço de servidor válido.");
    return;
  }

  showMessage("Dados preenchidos! A conexão com o servidor será implementada na próxima etapa.");
});

function showMessage(message) {
  document.getElementById("message").textContent = message;
}
