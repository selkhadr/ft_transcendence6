function register() {
    let username = document.getElementById('re_name').value;
    let email = document.getElementById('re_mail').value;
    let password = document.getElementById('re_password').value;

    fetch('/api/auth/register/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: username,
            email: email,
            password: password
        })
}) .then(response => {
    if(response.status == 200) {
        console.log('Success');
        return response.json();
    }
    else {
        console.log('Failed');
        document.body.querySelector('.error').innerHTML = `<span style="color: red;">Invalid email or password</span>`;
        return response.json();
    }
})
.then(data => console.log(data))
.catch((error) => {
    console.error('Error:', error);
});
}






function getProfile() {

    fetch('/api/auth/user/', {
        method: 'GET',
        credentials: 'include',
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch((error) => {
        console.error('Error:', error);
    });
}
function deleteCookie(name) {
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
}
function logout() {
    
    deleteCookie('username');
    // Perform the logout request
    fetch('/api/auth/logout/', {
        method: 'POST',
        credentials: 'include',
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
}




