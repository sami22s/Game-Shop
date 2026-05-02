// Signup
const signupForm = document.getElementById('signupForm');
if(signupForm){
  signupForm.addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if(username && password){
      const users = JSON.parse(localStorage.getItem('users') || '{}');
      if(users[username]){
        alert('Username already exists!');
      } else {
        users[username] = password;
        localStorage.setItem('users', JSON.stringify(users));
        alert('Signup successful! Please login.');
        window.location.href = 'login.html';
      }
    } else {
      alert('Please fill all fields.');
    }
  });
}

// Login
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if(users[username] && users[username] === password){
      alert('Successfully logged in!');
      window.location.href = 'index.html';
    } else {
      alert('Invalid username or password!');
    }
  });
}