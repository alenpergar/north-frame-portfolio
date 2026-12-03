/* Added to the static concept export: a pause control for the hero video, and
   no autoplay for visitors who ask for reduced motion. */
(function () {
  var video = document.querySelector("video");
  if (!video) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var chosen = false; // the visitor pressed the button
  var button = document.createElement("button");
  button.type = "button";
  button.className = "video-toggle";

  function label() {
    button.textContent = video.paused ? "Play video" : "Pause video";
  }
  function still() {
    if (!reduce.matches || chosen) return;
    video.removeAttribute("autoplay");
    video.pause();
    label();
  }

  video.addEventListener("play", function () { still(); label(); });
  video.addEventListener("pause", label);
  video.addEventListener("loadeddata", still);
  reduce.addEventListener("change", still);
  button.addEventListener("click", function () {
    chosen = true;
    if (video.paused) video.play();
    else video.pause();
  });
  still();
  label();

  // After load, so the page has finished hydrating before the body changes.
  function mount() {
    document.body.appendChild(button);
    new IntersectionObserver(function (entries) {
      button.hidden = !entries[0].isIntersecting;
    }).observe(video);
  }
  if (document.readyState === "complete") mount();
  else window.addEventListener("load", mount);
})();
