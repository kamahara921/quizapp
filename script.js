const quiz = [
    {
        question: "OSの役割は？",
        answers: [
            "動画編集",
            "ハードウェア管理",
            "音楽再生",
            "印刷"
        ],
        correct: 1
    }
];

// 問題文を表示
document.getElementById("question").textContent =
    quiz[0].question;

// 選択肢を表示
document.getElementById("btn0").textContent =
    quiz[0].answers[0];

document.getElementById("btn1").textContent =
    quiz[0].answers[1];

document.getElementById("btn2").textContent =
    quiz[0].answers[2];

document.getElementById("btn3").textContent =
    quiz[0].answers[3];

    document.getElementById("btn0").onclick = function () {
    checkAnswer(0);
};

document.getElementById("btn1").onclick = function () {
    checkAnswer(1);
};

document.getElementById("btn2").onclick = function () {
    checkAnswer(2);
};

document.getElementById("btn3").onclick = function () {
    checkAnswer(3);
};

function checkAnswer(selectedIndex) {

    const result = document.getElementById("result");

    if (selectedIndex === quiz[0].correct) {
        result.textContent = "正解！";
    } else {
        result.textContent = "不正解！";
    }

}