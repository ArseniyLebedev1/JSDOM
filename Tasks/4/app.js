document.getElementById("cardForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const number = document.getElementById("cardNumber").value.trim();
  const holder = document.getElementById("cardHolder").value.trim();
  const expiry = document.getElementById("cardExpiry").value.trim();
  const cvv = document.getElementById("cardCVV").value.trim();

  if (!number || !holder || !expiry || !cvv) {
    alert("Пожалуйста, заполните все поля.");
    return;
  }

  const output = `
    <strong>Номер карты:</strong> ${number}<br>
    <strong>Владелец:</strong> ${holder}<br>
    <strong>Срок действия:</strong> ${expiry}<br>
    <strong>CVV:</strong> ${"*".repeat(cvv.length)}
  `;

  document.getElementById("output").innerHTML = output;
});
