const firebaseConfig = {
  apiKey: "AIzaSyA_fBAmKdCqRkcuTkI8ImmrWU8OM-cXY-I",
  authDomain: "quiza-1.firebaseapp.com",
  projectId: "quiza-1",
  storageBucket: "quiza-1.firebasestorage.app",
  messagingSenderId: "675265217801",
  appId: "1:675265217801:web:0c6c226ec6395c58a13fd8"
};

  const app = firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
  let quizData = [];
  let leaderboard = [];

  async function loadquiz() {

    const snapshot = await db.collection("quizzes").doc("quiz1").get();
    if(snapshot.exists){
        quizData = snapshot.data().questions;
        renderQuiz();

    }else {
        document.getElementById("quiz-container").innerHTML = "<p> No Quiz Found </p>";

    }
    
  }

  function renderQuiz() {
    const quizcontainer = document.getElementById("quiz-container");
    quizcontainer.innerHTML = "";
    quizData.forEach((q , index) => {
        const div = document.createElement("div");
        div.classList.add("question-block");
        div.innerHTML = `<p>${index +1}. ${q.question}</p>
        ${q.options.map(opt => `
           <label> 
           <input type = "radio"  name= "q${index}"  value="${opt}"> ${opt}
           </lable><br>            
           ` ).join("")}`;

        quizcontainer.appendChild(div);
    } );

}

document.getElementById("submit-btn").addEventListener("click" , async () =>{

let score =0;
quizData.forEach((q , index) => {
    const selected = document.querySelector(`inputp[name="q${index}"]:checked`);
    if(selected && selected.value === q.answer){
        score++;
    }
});
 
const playername = prompt("Enter Your Name:");
if(!playername) return;
await db.collection("submissions").add({
    name: playername,
    score: score,
    Timestamp: new Date()
});

document.getElementById("result").innerText = `you scored $(score)/$(quizData.length)`;
loadLeaderboard();
});
async function loadLeaderboard() {
    const snapshot = await db.collection("submissions")
    .orderBy("score" , "desc")
    .limit(5)
    .get();

    leaderboard = snapshot.docs.map(doc => doc.data());

    const list = document.getElementById("leaderboard");
    list.innerHTML = "";
    leaderboard.forEach((entry, i) => {
        const li = document.createElement("li");
        li.innerText = `$(i+1), ${entry.name}- $(entry.score)`;
        list.appendChild(li);
    });

    loadquiz();
    loadLeaderboard();
    
}