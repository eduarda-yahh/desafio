document.getElementById("formIMC").addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const sexo = document.getElementById("sexo").value;
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  const imc = peso / (altura * altura);
  let condicao = "";
  let pesoIdealMin, pesoIdealMax;

  if (sexo === "F") {
    pesoIdealMin = 19.1 * (altura * altura);
    pesoIdealMax = 25.8 * (altura * altura);

    if (imc < 19.1) condicao = "Abaixo do peso";
    else if (imc < 25.8) condicao = "No peso normal";
    else if (imc < 27.3) condicao = "Marginalmente acima do peso";
    else if (imc < 32.3) condicao = "Acima do peso ideal";
    else condicao = "Obesa";
  } else if (sexo === "M") {
    pesoIdealMin = 20.7 * (altura * altura);
    pesoIdealMax = 26.4 * (altura * altura);

    if (imc < 20.7) condicao = "Abaixo do peso";
    else if (imc < 26.4) condicao = "No peso normal";
    else if (imc < 27.8) condicao = "Marginalmente acima do peso";
    else if (imc < 31.1) condicao = "Acima do peso ideal";
    else condicao = "Obeso";
  }

  let diferenca = 0;
  let mensagemPeso = "";

  if (peso < pesoIdealMin) {
    diferenca = (pesoIdealMin - peso).toFixed(1);
    mensagemPeso = `Você precisa ganhar aproximadamente ${diferenca} kg para atingir o peso normal.`;
  } else if (peso > pesoIdealMax) {
    diferenca = (peso - pesoIdealMax).toFixed(1);
    mensagemPeso = `Você precisa perder aproximadamente ${diferenca} kg para atingir o peso normal.`;
  } else {
    mensagemPeso = "Seu peso está dentro da faixa normal!";
  }

  document.getElementById("resultado").innerHTML = `
        <h3>Resultado:</h3>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Sexo:</strong> ${sexo === "M" ? "Masculino" : "Feminino"}</p>
        <p><strong>IMC:</strong> ${imc.toFixed(2)}</p>
        <p><strong>Condição:</strong> ${condicao}</p>
        <p>${mensagemPeso}</p>
    `;
});
