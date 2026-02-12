async function login(){

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await fetch('/auth/login', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({email,password})
  });

  const data = await res.json();

  if(res.ok){
    alert('Login successful');
    localStorage.setItem('user', JSON.stringify(data));
    window.location.href='index.html';
  }else{
    alert(data.error || 'Login failed');
  }
}


async function register(){

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await fetch('/auth/register', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({name,email,password})
  });

  const data = await res.json();

  if(res.ok){
    alert('Account created!');
    window.location.href='login.html';
  }else{
    alert(data.error || 'Registration failed');
  }
}
