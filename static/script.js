function togglePassword() {
    let field = document.getElementById("password");
    if (field.type === "password") {
        field.type = "text";
    } else {
        field.type = "password";
    }
}

function checkPassword() {
    let password = document.getElementById("password").value;
    fetch("/check", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({password: password})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("score").innerText = `Score: ${data.score} / 100 → ${data.label}`;
        let bar = document.getElementById("progress-bar");
        bar.style.width = data.score + "%";
        if (data.score < 30) bar.style.background = "red";
        else if (data.score < 70) bar.style.background = "orange";
        else bar.style.background = "limegreen";
    });
}

function generatePassword() {
    let length = document.getElementById("length").value;
    fetch("/generate", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({length: length})
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("password").value = data.password;
        checkPassword();
    });
}

function copyPassword() {
    let pw = document.getElementById("password").value;
    if (pw) {
        navigator.clipboard.writeText(pw);
        alert("Password copied!");
    }
}

document.getElementById("password").addEventListener("input", checkPassword);
