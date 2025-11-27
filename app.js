let total = 0;
let med1_stock = 0;
let med2_stock = 0;
let med1_count = 0;
let med2_count = 0;

function iniciar() {
  med1_stock = parseInt(document.getElementById("med1").value) || 0;
  med2_stock = parseInt(document.getElementById("med2").value) || 0;
  total = 0;
  med1_count = 0;
  med2_count = 0;

  document.querySelector("#tablaPacientes tbody").innerHTML = "";
  document.getElementById("resumen").innerHTML = 
    "Inventario cargado. Listo para registrar pacientes.";
}

function determinar(s, d) {
  if (s < 69 && d < 48) return [2, 6];
  if (69 <= s && s < 98 && 48 <= d && d < 66) return [0, 0];
  if (98 <= s && s < 143 && 66 <= d && d < 92) return [0, 0];
  if (143 <= s && s < 177 && 92 <= d && d < 124) return [1, 10];
  if (177 <= s && s < 198 && 124 <= d && d < 142) return [1, 16];
  if (198 <= s && s < 246 && 142 <= d && d < 169) return [1, 35];
  if (s >= 246 && d >= 169) return [1, 55];
  if (s >= 162 && d < 86) return [1, 17];
  return [0, 0];
}

function agregar() {
  let s = parseInt(document.getElementById("sis").value);
  let d = parseInt(document.getElementById("dias").value);

  if (!s || !d) return alert("Por favor ingresa valores válidos.");

  let [med, dosis] = determinar(s, d);
  let entregado = "-";

  if (med === 1 && med1_stock >= dosis) {
    med1_stock -= dosis;
    med1_count++;
    entregado = `Med 1 (${dosis})`;
  } else if (med === 2 && med2_stock >= dosis) {
    med2_stock -= dosis;
    med2_count++;
    entregado = `Med 2 (${dosis})`;
  }

  total++;

  let fila = `<tr>
      <td>${total}</td>
      <td>${s}</td>
      <td>${d}</td>
      <td>${entregado}</td>
      <td>${dosis}</td>
    </tr>`;

  document.querySelector("#tablaPacientes tbody").innerHTML += fila;

  actualizarResumen();
}

function actualizarResumen() {
  let p1 = total ? (med1_count * 100 / total).toFixed(2) : 0;
  let p2 = total ? (med2_count * 100 / total).toFixed(2) : 0;

  document.getElementById("resumen").innerHTML = `
    <h3>Resumen</h3>
    <p><strong>Total pacientes:</strong> ${total}</p>
    <p>Medicina 1: ${med1_count} pacientes (${p1}%)</p>
    <p>Medicina 2: ${med2_count} pacientes (${p2}%)</p>
  `;
}
