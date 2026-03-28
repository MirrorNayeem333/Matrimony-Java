const form = document.getElementById("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let gender = document.querySelector('input[name="gender"]:checked');

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  let phonePattern = /^01[0-9]{9}$/;

  if (!name || age < 18 || age > 60 || !email.match(emailPattern) || !phone.match(phonePattern) || !gender) {
    alert("⚠️ Please fill all fields correctly");
    return;
  }

  showSuccess();
});

function showSuccess() {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      background:#0f172a;
      color:white;
      font-family:sans-serif;
      text-align:center;
    ">
      <div>
        <h1>🎉 Profile Submitted</h1>
        <p>Your journey begins here...</p>
      </div>
    </div>
  `;
}