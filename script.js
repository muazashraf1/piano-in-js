// const Key = document.querySelectorAll(".key")
// const upperKey = document.querySelectorAll(".btn")

window.addEventListener("keydown", (e) => {
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    const key = document.querySelector(`#key-${e.keyCode}`);

    if (!audio || !key) return

    audio.currentTime = 0;

    audio.play();
    key.classList.add('paly')
    setTimeout (() => {
         key.classList.remove('paly')
    },200);
})