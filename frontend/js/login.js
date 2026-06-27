function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    if (email === "") {
        alert("Please enter your email.");
        return;
    }

    if (password === "") {
        alert("Please enter your password.");
        return;
    }

    if (role === "") {
        alert("Please select a role.");
        return;
    }

    const user = {
        email,
        password,
        role
    };

    console.log(user);

    if (role === "student") {
        window.location.href = "student.html";
    } else {
        window.location.href = "admin.html";
    }
}