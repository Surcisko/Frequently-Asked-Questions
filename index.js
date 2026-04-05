const container = document.getElementsByClassName("content-container");
const question = document.getElementsByClassName("question");
const answers = document.getElementsByClassName("answer");

// for (let i = 0; i < container.length; i++) {
//     container[i].addEventListener("click", function () {
//         question[i].classList.toggle("active");
//         answers[i].classList.toggle("active");
//         console.log("clicked");
//     });
// }

for (let i = 0; i < container.length; i++) {
    container[i].addEventListener("click", function () {
        this.classList.toggle("active");
        console.log("clicked");
    });
}
