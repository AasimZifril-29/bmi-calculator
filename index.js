function calculateBmi() {
    let weightinput = prompt("Enter your weight")
    let heightinput = prompt("Enter your height")

    let weight = parseFloat(weightinput)
    let heightcm = parseFloat(heightinput)

    let height = heightcm / 100

    let bmi = weight / (height * height)

    document.getElementById("result").innerHTML =
     `Your BMI is : ${bmi.toFixed(2)}`
}