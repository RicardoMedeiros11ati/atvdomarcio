
const input1 = document.getElementById('numero1');
const input2 = document.getElementById('numero2');
const botao = document.getElementById('botaoSomar');
const resultado = document.getElementById('resultado');


botao.addEventListener('click', function () {
  const valor1 = Number(input1.value);
  const valor2 = Number(input2.value);
  const soma = valor1 + valor2;

  resultado.textContent = `Resultado: ${soma}`;
});