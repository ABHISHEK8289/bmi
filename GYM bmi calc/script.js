document.getElementById("calculate").addEventListener("click", function() {
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const age = parseInt(document.getElementById("age").value);

  if (!height || !weight || !age) {
    document.getElementById("output").innerHTML = "⚠️ Please fill all fields!";
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  let category = "";

  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal weight";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";

  document.getElementById("output").innerHTML =
    `Your BMI is <b>${bmi}</b> (${category})`;
});
