let lancamentos = [];

function adicionarLancamento() {
  const hidroRoll = document.getElementById('hidroRoll').value.trim();
  const metros = document.getElementById('metrosLancados').value.trim();

  if (!hidroRoll || hidroRoll.length !== 6) {
    alert("Informe um Hidro Roll válido com 6 dígitos!");
    return;
  }
  if (!metros || isNaN(metros) || metros <= 0) {
    alert("Informe um valor de metros válido!");
    return;
  }

  // Adicionar à lista
  lancamentos.push({ hidroRoll, metros });
  atualizarLista();
  document.getElementById('hidroRoll').value = "";
  document.getElementById('metrosLancados').value = "";

  // Mostrar botão WhatsApp
  document.getElementById('btnWhatsApp2').style.display = 'block';
}

function atualizarLista() {
  const lista = document.getElementById('listaLancamentos');
  lista.innerHTML = "";
  lancamentos.forEach(item => {
    const div = document.createElement('div');
    div.textContent = `Hidro Roll: ${item.hidroRoll} - ${item.metros} m`;
    lista.appendChild(div);
  });
}

function enviarWhatsAppLancamento() {
  const dadosUsuario = JSON.parse(localStorage.getItem("dadosUsuario")) || {};
  const operador = dadosUsuario.nome || "-";
  const fazenda = dadosUsuario.fazenda || "-";

  // Data e hora atual
  const agora = new Date();
  const dataHoraFormatada = agora.toLocaleDateString('pt-BR') + " " + agora.toLocaleTimeString('pt-BR');
  if (lancamentos.length === 0) {
    alert("Nenhum lançamento adicionado!");
    return;
  }

  // Somar todos os metros
  const totalMetros = lancamentos.reduce((total, item) => total + parseFloat(item.metros), 0);
  const hectares = (totalMetros * 3.73 / 360).toFixed(2);

  let mensagem =  `
*LANÇAMENTO DE PRODUÇÃO*
Operador(a): ${operador || "-"}
Fazenda: ${fazenda || "-"}
Data: ${dataHoraFormatada || "00/00/00 00:00"}

Total de metros recolhidos ${totalMetros} m
Área total: ${hectares} ha

*Recolhimento detalhado:*`;

  lancamentos.forEach((item, index) => {
  mensagem += 
`
${index + 1}. Hidro Roll: ${item.hidroRoll.padEnd(6, " ")} - ${item.metros} m`;
});
  const link = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_blank");
}


// Força matrícula a ser só números e até 5 dígitos
function validarMatricula(input) {
  input.value = input.value.replace(/\D/g, "");
  if (input.value.length > 5) input.value = input.value.slice(0, 5);
}

// Força campos texto a aceitarem apenas letras e espaços
function validarTexto(input) {
  input.value = input.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
}

// Converte para maiúsculo
function maiusculo(input) {
  input.value = input.value.toUpperCase();
}

// Alterna páginas
function mostrarPagina(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Confirma dados e salva no localStorage
function confirmarDados() {
  const matricula = document.getElementById("matricula").value.trim();
  const nome = document.getElementById("nome").value.trim();
  const fazenda = document.getElementById("fazenda").value.trim();
  const operacao = document.getElementById("operacao").value;

  const matriculaValida = /^\d{5}$/.test(matricula);
  const nomeValido = /^[A-ZÀ-Ý\s]+$/.test(nome) && nome.length > 0;
  const fazendaValida = /^[A-ZÀ-Ý\s]+$/.test(fazenda) && fazenda.length > 0;

  if (matriculaValida && nomeValido && fazendaValida && operacao) {
    const dados = { matricula, nome, fazenda, operacao };
    localStorage.setItem("dadosUsuario", JSON.stringify(dados));
    document.getElementById("modal").style.display = "none";
  } else {
    document.getElementById("error").style.display = "block";
  }
}


function validarFrota(input) {
  input.value = input.value.replace(/\D/g, "");
  if (input.value.length > 6) input.value = input.value.slice(0, 6);
}

/* Abrir modal do cronômetro */
function abrirCronometro() {
  document.getElementById('modalCronometro').style.display = 'flex';
}

/* Fechar modal do cronômetro */
function toggleCronometro() {
  const btn = document.getElementById('btnIniciar');

  if (btn.textContent === "Iniciar") {
    // Começar cronômetro
    cronometroAtivo = true;
    btn.textContent = "Parar";

    timerInterval = setInterval(() => {
      milissegundos += 1;

      if (milissegundos === 100) { // 100 centésimos = 1 segundo
        milissegundos = 0;
        segundos += 1;
      }

      if (segundos === 60) { // parar no 1 minuto
        clearInterval(timerInterval);
        cronometroAtivo = false;
        btn.textContent = "Reiniciar";
        return;
      }

      atualizarTimer();
    }, 10);

  } else if (btn.textContent === "Parar") {
    // Parar cronômetro manualmente
    clearInterval(timerInterval);
    cronometroAtivo = false;
    btn.textContent = "Reiniciar";

  } else if (btn.textContent === "Reiniciar") {
    // Reiniciar cronômetro do zero
    segundos = 0;
    milissegundos = 0;
    atualizarTimer();
    btn.textContent = "Parar"; // iniciar novamente
    cronometroAtivo = true;

    timerInterval = setInterval(() => {
      milissegundos += 1;

      if (milissegundos === 100) {
        milissegundos = 0;
        segundos += 1;
      }

      if (segundos === 60) {
        clearInterval(timerInterval);
        cronometroAtivo = false;
        btn.textContent = "Reiniciar";
        return;
      }

      atualizarTimer();
    }, 10);
  }
}

/* Cronômetro */
let minutos = 0;
let segundos = 0;
let milissegundos = 0;
let timerInterval;
let cronometroAtivo = false;

function atualizarTimer() {
  const min = minutos.toString().padStart(2, '0');
  const sec = segundos.toString().padStart(2, '0');
  const ms = milissegundos.toString().padStart(2, '0');
  document.getElementById('timer').textContent = `${min}:${sec}:${ms}`;
}

function fecharCronometro() {
  // Para o cronômetro se estiver rodando
  clearInterval(timerInterval);
  cronometroAtivo = false;

  // Zera os valores
  segundos = 0;
  milissegundos = 0;
  atualizarTimer();

  // Altera o botão para "Iniciar"
  const btn = document.getElementById('btnIniciar');
  btn.textContent = "Iniciar";

  // Fecha o modal
  document.getElementById('modalCronometro').style.display = 'none';
}


/* Função Calcular - você pode implementar sua lógica */
function calcular() {
  const frota = document.getElementById('frota').value;
  const velocidade = document.getElementById('velocidade').value;
  const variacao = document.getElementById('variacao').value;
  const metros = document.getElementById('metros').value;

  if (!frota || !velocidade || !variacao || !metros) {
    alert("Preencha todos os campos antes de calcular!");
    return;
  }

  // Cálculos
  const velocidadeAtual = (metros / 100) * 0.60; // m/h
  const variacaoCalculada = (velocidadeAtual * 100) / (velocidade / 100) - 100;

  // Exibir resultado
  document.getElementById('resultado').innerHTML = `
    Velocidade Atual: ${velocidadeAtual.toFixed(2)} m/h<br>
    Variação Calculada: ${variacaoCalculada.toFixed(2)} %
  `;

  // Status
  const variacaoPermitida = parseFloat(variacao);
  const status = Math.abs(variacaoCalculada) > variacaoPermitida ? "FORA DO PADRÃO" : "NO PADRÃO";
  document.getElementById('status').textContent = `Status: ${status}`;

  document.getElementById('btnWhatsApp').style.display = 'block';
}

function enviarWhatsApp() {
  const dadosUsuario = JSON.parse(localStorage.getItem("dadosUsuario")) || {};
  const frota = document.getElementById('frota').value;
  const velocidade = document.getElementById('velocidade').value;
  const metros = document.getElementById('metros').value;
  const variacao = document.getElementById('variacao').value;
  const resultadoStatus = document.getElementById('status').textContent.replace("Status: ", "");

  // Calcular Velocidade Atual para envio
  const velocidadeAtual = (metros / 100) * 0.60;
  const variacaoCalculada = (velocidadeAtual * 100) / (velocidade / 100) - 100;

  // Montar mensagem
  const mensagem = `
*AFERIÇÃO DO HIDRO ROLL*
Operação: ${dadosUsuario.operacao || "-"}
Frota: ${frota || "-"}
Fazenda: ${dadosUsuario.fazenda || "-"}
Operador(a): ${dadosUsuario.nome || "-"}

Velocidade: ${velocidade || "-"} m/h
Velocidade Atual: ${(velocidadeAtual * 100).toFixed(2)} m/h
Variação: ${variacaoCalculada.toFixed(2)} %
Status: ${resultadoStatus}
  `;

  // Criar link para WhatsApp
  const link = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensagem)}`;

  // Abrir WhatsApp Web / App
  window.open(link, "_blank");
}

// Carregar dados do localStorage ao iniciar
window.onload = () => {
  // Sempre abrir modal inicial
  document.getElementById("modal").style.display = "flex";

  // Se quiser, ainda pode preencher os dados salvos
  const dadosSalvos = localStorage.getItem("dadosUsuario");
  if (dadosSalvos) {
    const dados = JSON.parse(dadosSalvos);
    document.getElementById("matricula").value = dados.matricula;
    document.getElementById("nome").value = dados.nome;
    document.getElementById("fazenda").value = dados.fazenda;
    document.getElementById("operacao").value = dados.operacao;
  }
};

