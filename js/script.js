const videos = document.querySelectorAll(".hero-video");

let currentVideo = 0;

videos.forEach(video => {
    video.playbackRate = 0.7;
});

function changeVideo() {

    videos[currentVideo].classList.remove("active");
    videos[currentVideo].pause();

    currentVideo++;

    if (currentVideo >= videos.length) {
        currentVideo = 0;
    }

    videos[currentVideo].currentTime = 0;
    videos[currentVideo].classList.add("active");
    videos[currentVideo].play();

}

setInterval(changeVideo, 7000);

// Slide Up Animation

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".slide-up").forEach(element => {
    observer.observe(element);
});