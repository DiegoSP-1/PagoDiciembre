function calcularAguinaldo() {
  const nombre = document.getElementById('nombre').value.trim();
  const sueldo = parseFloat(document.getElementById('sueldo').value);
  const meses = parseInt(document.getElementById('meses').value);

  if (nombre=="" || isNaN(sueldo) || isNaN(meses) || sueldo <= 0 || meses < 0) {
    alert('Por favor ingresa valores válidos.');
    return;
  }

  const años = Math.floor(meses / 12);
  const mesesRestantes = meses % 12;
  let bonoAños = años * 2000;
  if (bonoAños > 10000) bonoAños = 10000;
  const bonoMeses = mesesRestantes * 100;
  const aguinaldo = bonoAños + bonoMeses;
  const total = sueldo + aguinaldo;

  
  document.getElementById('resNombre').textContent = nombre;
  document.getElementById('resAguinaldo').textContent = aguinaldo.toLocaleString();
  document.getElementById('resTotal').textContent = total.toLocaleString();

  
  document.getElementById('resultado').classList.remove('d-none');
}
