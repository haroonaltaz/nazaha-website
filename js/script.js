function answerCorrect() {
    const result = document.getElementById('result');

    result.innerHTML =
    '🏆 رائع! حصلت على 10 نقاط نزاهة';

    result.style.color = 'lightgreen';
}

function answerWrong() {
    const result = document.getElementById('result');

    result.innerHTML =
    '❌ هذا التصرف لا يعبر عن النزاهة';

    result.style.color = '#ff7070';
}

function closeWebsite() {

    let confirmExit =
    confirm("هل تريد الخروج من الموقع؟");

    if(confirmExit){
        window.location.href = "index.html";
    }

}

let score = 0;
let answered = [];

function showResult(id, message, isCorrect){

    const box =
    document.getElementById(id);

    box.innerHTML = message;

    if(isCorrect){
        box.style.background = "#d4edda";
        box.style.color = "#155724";
    }
    else{
        box.style.background = "#f8d7da";
        box.style.color = "#721c24";
    }

    if(!answered.includes(id)){

        answered.push(id);

        if(isCorrect){
            score++;
        }

    }

    const scoreText =
    document.getElementById("scoreText");

    if(scoreText){

        scoreText.innerHTML =
        "🏆 التقدم: " +
        answered.length +
        " / 6 | النقاط: " +
        score;

    }

    if(answered.length === 6){

        document.getElementById("scoreText").innerHTML =
        "🏆 النتيجة النهائية: " +
        score +
        " من 6";

        document.getElementById("finalCertificate").style.display =
        "block";

        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });

    }

}