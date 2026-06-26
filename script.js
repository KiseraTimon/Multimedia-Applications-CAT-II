document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlifeVideo');
    const button = document.getElementById('toggleBtn');

    button.addEventListener('click', () => {
        const isHidden = video.classList.contains('is-hidden');

        if (isHidden) {
            video.classList.remove('is-hidden');
            video.play();
            button.textContent = "Hide Video";
        } else if (video.paused) {
            video.play();
            button.textContent = "Hide Video";
        } else {
            video.pause();
            video.classList.add('is-hidden');
            button.textContent = "Show & Play Video";
        }
    });

    video.addEventListener('pause', () => {
        if (!video.classList.contains('is-hidden')) {
            button.textContent = "Resume Video";
        }
    });

    video.addEventListener('play', () => {
        button.textContent = "Hide Video";
    });
});