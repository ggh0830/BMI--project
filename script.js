function calculateBMI() {
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    let bmi = weight / ((height / 100) * (height / 100));

    let status = "";

    if (bmi < 18.5) {
        status = "저체중";
    } else if (bmi < 23) {
        status = "정상";
    } else if (bmi < 25) {
        status = "과체중";
    } else {
        status = "비만";
    }

    document.getElementById("result").innerHTML =
        "BMI: " + bmi.toFixed(1) + " (" + status + ")";
}
