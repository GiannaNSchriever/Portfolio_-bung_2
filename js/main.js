const menu = document.querySelector(".site-header");
const marke = document.querySelector(".navigation .brand");
const erstesVideo = document.querySelector(".video-list video");

let scrollAktualisierungGeplant = false;

function markeBeimScrollenAnpassen() {
  const menuBereich = menu.getBoundingClientRect();
  const videoBereich = erstesVideo.getBoundingClientRect();
  const menuLiegtUeberVideo =
    menuBereich.bottom >= videoBereich.top &&
    menuBereich.top <= videoBereich.bottom;

  marke.textContent = menuLiegtUeberVideo
    ? "Dare Your Dream"
    : "Gianna Schriever";

  scrollAktualisierungGeplant = false;
}

function scrollAktualisierungPlanen() {
  if (!scrollAktualisierungGeplant) {
    scrollAktualisierungGeplant = true;
    window.requestAnimationFrame(markeBeimScrollenAnpassen);
  }
}

window.addEventListener("scroll", scrollAktualisierungPlanen);
window.addEventListener("resize", scrollAktualisierungPlanen);
markeBeimScrollenAnpassen();
