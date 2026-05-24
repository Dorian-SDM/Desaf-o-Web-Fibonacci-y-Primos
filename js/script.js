function calcularAhorro() {
  let meses = parseInt(document.getElementById("meses").value);
  let a = 0, b = 1, c;
  let ahorroTotal = 0;
  let salida = "<h3>Ahorro Fibonacci</h3><ul>";

  for (let i = 1; i <= meses; i++) {
    salida += "<li>Mes " + i + ": Bs. " + b + "</li>";
    ahorroTotal += b;
    c = a + b;
    a = b;
    b = c;
  }

  salida += "</ul><p>Total ahorrado: Bs. " + ahorroTotal + "</p>";
  document.getElementById("salida").innerHTML = salida;
}

function verificarPrimo() {
  let numero = parseInt(document.getElementById("numero").value);
  let contador = 0;

  for (let i = 1; i <= numero; i++) {
    if (numero % i === 0) {
      contador++;
    }
  }

  if (contador === 2) {
    document.getElementById("salida").innerHTML = "<p>El número " + numero + " es primo</p>";
  } else {
    document.getElementById("salida").innerHTML = "<p>El número " + numero + " no es primo</p>";
  }
}
