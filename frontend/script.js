// script.js
let currentQuestionIndex = 0;

console.log("Something started...")
document.getElementById('next-btn').addEventListener('click', async () => {
  const answer = document.getElementById('answer-box').value;

  const res = await fetch('/api/next', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answer })
  });

  const data = await res.json();
  document.getElementById('question-box').textContent = data.question;
  document.getElementById('answer-box').value = '';
});
