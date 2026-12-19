const videos = document.querySelectorAll(".hero-video");

let currentVideo = 0;

videos.forEach(video => {
    video.playbackRate = 0.7;
});

function changeVideo() {

    videos[currentVideo].classList.remove("active");

    currentVideo++;

    if (currentVideo >= videos.length) {
        currentVideo = 0;
    }

    videos[currentVideo].currentTime = 0;
    videos[currentVideo].classList.add("active");

}

setInterval(changeVideo, 7000);