function sendData() {
    console.log("Button clicked");

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    console.log(username, password);

    fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        username: username,
        password: password
    })
})
    .then(res => res.json())
    .then(data => {
        console.log(data);
        document.getElementById("result").innerText = data.message;
    })
    .catch(err => {
        console.log("Error:", err);
    });
}