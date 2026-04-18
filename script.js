function filterVideos(category) {
  const videos = document.querySelectorAll(".video-card");
  const buttons = document.querySelectorAll(".categories span");

  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  videos.forEach(video => {
    if (category === "all" || video.dataset.category === category) {
      video.style.display = "block";
    } else {
      video.style.display = "none";
    }
  });
}



function goToVideo(id, title, channel, profile, views, time) {
  window.location.href =
    "watch.html?video=" + id +
    "&title=" + encodeURIComponent(title) +
    "&channel=" + encodeURIComponent(channel) +
    "&profile=" + encodeURIComponent(profile) +
    "&views=" + encodeURIComponent(views) +
    "&time=" + encodeURIComponent(time);
}

function openVideo(id) {
  document.getElementById("videoFrame").src =
    "https://www.youtube.com/embed/" + id;
  document.getElementById("videoModal").style.display = "flex";
}

function closeVideo() {
  document.getElementById("videoFrame").src = "";
  document.getElementById("videoModal").style.display = "none";
}


function filterVideos(category) {
  const videos = document.querySelectorAll(".video-card");

  videos.forEach(video => {
    const cat = video.getAttribute("data-category");

    if (category === "all" || cat === category) {
      video.style.display = "";  
    } else {
      video.style.display = "none";
    }
  });
}

function setActive(el) {
  document.querySelectorAll(".categories span")
    .forEach(btn => btn.classList.remove("active"));

  el.classList.add("active");
}