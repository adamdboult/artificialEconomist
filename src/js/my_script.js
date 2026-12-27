const submit = document.getElementById("submitButton");
const question = document.getElementById("question");
const answer = document.getElementById("questionResponse");

async function post(path, fields) {
  const response = await fetch(path, {
    method: "POST",
    body: new URLSearchParams(fields),
  });
  if (!response.ok) throw new Error("Request failed. Please try again.");
  return response.text();
}

submit.onclick = async () => {
  submit.disabled = true;
  submit.textContent = "Please wait";
  document.getElementById("questionResponseHeader").textContent =
    question.value;
  answer.textContent = "Please wait...";
  try {
    const id = await post("submit_question", { question: question.value });
    let result;
    do {
      await new Promise((resolve) => setTimeout(resolve, 10000));
      result = await post("check_answer", { id });
    } while (result === "BBnoresponse");
    answer.textContent = result;
  } catch (error) {
    answer.textContent = error.message;
  } finally {
    submit.disabled = false;
    submit.textContent = "Ask question";
  }
};
