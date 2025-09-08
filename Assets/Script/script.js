// Función para calcular el total
function calcularTotal() {
  let total = 0;

  document.querySelectorAll(".cantidad").forEach(cantidadElem => {
    const precio = parseFloat(cantidadElem.dataset.precio);  // Convertimos string a número
    const cantidad = parseInt(cantidadElem.innerText);       // Convertimos string a número
    total += precio * cantidad;
  });

  // Convirtiendo a peso Chileno
  document.getElementById("total").innerText = 
    `Total: ${total.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}`;
}

// Botones "+"
document.querySelectorAll(".btn-mas").forEach(btn => {
  btn.addEventListener("click", () => {
    const cantidadElem = btn.parentElement.querySelector(".cantidad");
    let valor = parseInt(cantidadElem.innerText);  
    if (isNaN(valor)) valor = 0; //Condicionales
    cantidadElem.innerText = valor + 1;
  });
});

// Botones "-"
document.querySelectorAll(".btn-menos").forEach(btn => {
  btn.addEventListener("click", () => {
    const cantidadElem = btn.parentElement.querySelector(".cantidad");
    let valor = parseInt(cantidadElem.innerText);  
    if (isNaN(valor)) valor = 0; //Condicionales
    if (valor > 0) cantidadElem.innerText = valor - 1;
  });
});
