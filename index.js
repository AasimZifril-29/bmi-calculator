function calculateBmi() {
    let weightinput = prompt("Enter your weight")
    let heightinput = prompt("Enter your height")

    let weight = parseFloat(weightinput)
    let heightcm = parseFloat(heightinput)

    let height = heightcm / 100

    let bmi = weight / (height * height)

    let resultbox = document.getElementById("result");
    let statusbox = document.getElementById("bmi-status");



    resultbox.style.display = "block";
    statusbox.style.display = "block";


if (bmi < 18.5) {
    document.getElementById("bmi-status").innerHTML="status: Underweight";
} 

else if (bmi < 25) {
   document.getElementById("bmi-status").innerHTML="status: Healthy";
}

else if (bmi < 30) {
    document.getElementById("bmi-status").innerHTML="status: Overweight";
}

else {
    document.getElementById("bmi-status").innerHTML="status: Obese"
}
     
    document.getElementById("bmi-status")

    document.getElementById("result").innerHTML =
     `Your BMI is : ${bmi.toFixed(2)}`

 
     
}
  