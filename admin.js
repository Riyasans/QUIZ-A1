//import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
//import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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

  const form = document.getElementById("quiz-form");
  const questionsDiv = document.getElementById("question");


  for(let i =0; i<5; i++){
    const qDiv = document.createElement("div");
    qDiv.classList.add("question-block");
    qDiv.innerHTML = `
    <h3>Question ${i+1}</h3>
    <input type="text" name="q${i}" placeholder="Enter question" required><br> 
    <input type="text" name="q${i}opt1" placeholder="Option 1" required><br>
    <input type="text" name="q${i}opt2" placeholder="Option 2" required><br>
    <input type="text" name="q${i}opt3" placeholder="Option 3" required><br>
    <input type="text" name="q${i}opt4" placeholder="Option 4" required><br>
    <input type="text" name="q${i}opt5" placeholder="Option 5" required><br>
    <input type="text" name="q${i}ans" placeholder="Correct Answer" required><br>
    <hr>
    `;8
    questionsDiv.appendChild(qDiv);

  }

    form.addEventListener("submit" , async (e)=>{
        e.preventDefault();

        const question =[];
        for (let i=0; i<5; i++){
            const q = form[`q${i}`].value;
            const options=[
                form[`q${i}opt1`].value,
                 form[`q${i}opt2`].value,
                  form[`q${i}opt3`].value,
                   form[`q${i}opt4`].value

            ];

            const answer = form[`q${i}ans`].value;
            question.push({question: q, options,answer});
        }

        await db.collection("quizzes").doc("quiz1").set({questions});
        alert("Quiz saved successfully!");
        form.reset();
    });
