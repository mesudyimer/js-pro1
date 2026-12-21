function checkPassword() {

    let password = document.getElementById("password").value;

    let hasLength = password.length >= 8;
    let hasUppercase = /[A-Z]/.test(password);
    let hasLowercase = /[a-z]/.test(password);
    let hasDigit = /[0-9]/.test(password);
    let hasSpecial = /[^A-Za-z0-9]/.test(password);

    if (hasLength && hasUppercase && hasLowercase && hasDigit && hasSpecial) {

        document.getElementById("result").innerText = "Strong Password!";

    } else {

        document.getElementById("result").innerText = "Weak Password!";

    }
}