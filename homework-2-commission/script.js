function calculateCommission() {
  let sale = Number(document.getElementById("sale").value);
  let result = document.getElementById("result");

  let rate;
  let commission;

  if (sale <= 0 || isNaN(sale)) {
    result.style.display = "block";
    result.innerHTML = "Please enter a valid sale amount.";
    result.style.color = "red";
    return;
  }

  if (sale >= 6000000) {
    rate = 10;
  } else if (sale >= 3000000) {
    rate = 5;
  } else if (sale >= 1500000) {
    rate = 3;
  } else {
    rate = 1;
  }

  commission = sale * rate / 100;

  result.style.display = "block";
  result.style.color = "#333";

  result.innerHTML = `
    <strong>Sale Amount:</strong> ${sale.toLocaleString()} <br>
    <strong>Commission Rate:</strong> ${rate}% <br>
    <strong>Commission:</strong> ${commission.toLocaleString()}
  `;
}