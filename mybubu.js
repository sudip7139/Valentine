const btnNo = document.querySelector(".btn-no");
const container = document.querySelector(".content-wrapper");
const counterEl = document.querySelector(".hover-count");
const messageElement = document.querySelector(".message-div");
// const getStartElem = document.querySelector(".get-start-wrapper");
// const optionWrapperElem = document.querySelector(".options-wrapper");
// getStartElem.addEventListener("click", function () {
//   optionWrapperElem.style.display = "initial";
//   getStartElem.style.display = "none";
// });

let hoverCount = 1;

const MIN_ESCAPE = 140;
const RANDOM_ANGLE = 0.35;
if (btnNo != null) {
  btnNo.addEventListener("mouseenter", (e) => {
    //   counterEl.textContent = hoverCount;
    messageElement.style.visibility = " visible";
    messageElement.innerHTML = "";
    if (hoverCount === 1) {
      messageElement.innerHTML =
        "Nice try cutie! <i style='color: #e10101; font-size: 17px' class='fa-solid fa-face-grin-wink'></i>";
      hoverCount++;
    } else if (hoverCount === 2) {
      messageElement.innerHTML =
        "I think yes button misses you! <i style='color: #e10101;font-size: 17px;' class='fa-solid fa-face-smile'></i>";
      hoverCount = 1;
    }
    const containerRect = container.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    let dx = btnRect.left + btnRect.width / 2 - e.clientX;
    let dy = btnRect.top + btnRect.height / 2 - e.clientY;

    const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * RANDOM_ANGLE;

    let moveX = Math.cos(angle) * MIN_ESCAPE;
    let moveY = Math.sin(angle) * MIN_ESCAPE;

    const futureLeft = btnRect.left + moveX;
    const futureTop = btnRect.top + moveY;

    if (
      futureLeft < containerRect.left ||
      futureLeft + btnRect.width > containerRect.right
    )
      moveX *= -1;

    if (
      futureTop < containerRect.top ||
      futureTop + btnRect.height > containerRect.bottom
    )
      moveY *= -1;

    // force hover reset
    btnNo.style.pointerEvents = "none";
    btnNo.style.transform = `translate(${moveX}px, ${moveY}px)`;

    setTimeout(() => {
      btnNo.style.pointerEvents = "auto";
    }, 220);
  });
}
