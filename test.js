let i = 0;
let score = 0;
let answers = [];
let time = questions.length * 60; // 1 min per question

function loadQuestion(){
  setInterval(()=>{
    time--;
    document.getElementById("timer").innerText = "Time Left: " + time + " sec";
    if(time <= 0) finish();
  },1000);
  show();
}

function show(){
  let lang = localStorage.getItem("lang");
  let q = questions[i];
  document.getElementById("question").innerText = q[lang];

  let html = "";
  q.options.forEach((o,idx)=>{
    html += `<input type="radio" name="opt" value="${idx}"> ${o}<br>`;
  });
  document.getElementById("options").innerHTML = html;
}

function next(){
  let sel = document.querySelector("input[name=opt]:checked");
  answers.push(sel ? sel.value : -1);

  if(sel){
    if(sel.value == questions[i].ans) score++;
    else score -= 0.25;   // negative marking
  }
  i++;
  if(i < questions.length) show();
  else finish();
}

function finish(){
  localStorage.setItem("score", score);
  localStorage.setItem("answers", JSON.stringify(answers));
  window.location = "result.html";
}