const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    },
    {
        question: "Who is known as the Father of the Nation in India?",
        answer: "mahatma gandhi"
    },
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "javascript"
    },
    {
        question: "What is the largest ocean in the world?",
        answer: "pacific ocean"
    },
    {
        question: "How many sides does a triangle have?",
        answer: "3"
    }
];
function runQuiz() {
    let score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);
        userAnswer = userAnswer.trim().toLowerCase();
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert("Wrong answer. The correct answer is: " + quizQuestions[i].answer);
        }
    }
    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();
