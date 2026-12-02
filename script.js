function togglePass(){
  let p = document.getElementById('pass');
  let e = document.getElementById('eyeIcon');
  p.type = p.type === 'password' ? 'text' : 'password';
  e.className = p.type === 'password' ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
}

function login(){
  let u = document.getElementById('user').value.trim();
  let p = document.getElementById('pass').value.trim();
  let m = document.getElementById('msg');

  if(!u || !p){
    m.style.color = '#ff4d4d';
    m.textContent = '⚠️ Please fill Username & Password';
    return;
  }

  m.style.color = '#22c55e';
  m.textContent = '✅ Welcome, ' + u + ' ! Login Successful';
}

document.getElementById('pass').addEventListener('keypress', e => {
  if(e.key === 'Enter') login();
});