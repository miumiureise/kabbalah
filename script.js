const meanings = {
  1: "始まり、独立、行動",
  2: "調和、感受性、協力",
  3: "表現、創造、遊び",
  4: "安定、努力、構造",
  5: "変化、自由、冒険",
  6: "愛、責任、家庭",
  7: "探究、内省、精神性",
  8: "力、実現、豊かさ",
  9: "完成、奉仕、手放し",
  11: "直感、啓示、感受性",
  22: "大きな構築、実現力、理想の現実化",
  33: "無条件の愛、癒し、導き"
};

const form = document.querySelector("#birthday-form");
const birthdayInput = document.querySelector("#birthday");
const resultBox = document.querySelector("#result");
const numberText = document.querySelector("#number");
const keywordsText = document.querySelector("#keywords");
const messageText = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const birthday = birthdayInput.value;
  const numerologyNumber = calculateNumerologyNumber(birthday);

  numberText.textContent = numerologyNumber;
  keywordsText.textContent = meanings[numerologyNumber];
  messageText.textContent =
    `この数字は「${meanings[numerologyNumber]}」を表す見方があります。` +
    "運命を決めるものではなく、自分の好きなことや大切にしたいことを考えるヒントとして楽しんでください。";

  resultBox.classList.remove("hidden");
});

function calculateNumerologyNumber(dateText) {
  const digits = dateText.replaceAll("-", "").split("").map(Number);
  let total = addNumbers(digits);

  while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
    total = addNumbers(String(total).split("").map(Number));
  }

  return total;
}

function addNumbers(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}
