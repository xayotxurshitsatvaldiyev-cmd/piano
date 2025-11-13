function playpianocha(id) {
  const sound = document.getElementById(id);
  sound.currentTime = 0;
  sound.play();
}
