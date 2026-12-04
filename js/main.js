const infoFelder = [...document.querySelectorAll(".navigation__info")];

function infoHintergrundAktualisieren() {
  document.body.classList.toggle(
    "info-open",
    infoFelder.some((details) => details.open)
  );
}

infoFelder.forEach((details) => {
  details.addEventListener("toggle", infoHintergrundAktualisieren);
});

document.addEventListener("click", (event) => {
  const offeneInfoFelder = infoFelder.filter((details) => details.open);
  const klickImInfoFeld = offeneInfoFelder.some((details) =>
    details.contains(event.target)
  );

  if (!klickImInfoFeld) {
    offeneInfoFelder.forEach((details) => {
      details.open = false;
    });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    infoFelder.forEach((details) => {
      details.open = false;
    });
  }
});

if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  const projectLink = document.querySelector(
    '.navigation a[href^="project.html"]'
  );
  const videos = gsap.utils.toArray(".video-list video");

  if (projectLink && videos.length > 0) {
    function menuTitelAktualisieren() {
      const linkBounds = projectLink.getBoundingClientRect();
      const menuMitteY = linkBounds.top + linkBounds.height / 2;
      const aktuellesVideo = videos.find((video) => {
        const videoBounds = video.getBoundingClientRect();
        return videoBounds.top <= menuMitteY && videoBounds.bottom >= menuMitteY;
      });
      const neuerTitel = aktuellesVideo?.dataset.menuTitle ?? "Project";
      const neuesZiel =
        aktuellesVideo?.dataset.menuHref ?? "project.html#project";

      if (projectLink.getAttribute("href") !== neuesZiel) {
        projectLink.setAttribute("href", neuesZiel);
      }

      if (projectLink.textContent === neuerTitel) {
        return;
      }

      projectLink.textContent = neuerTitel;
    }

    // ScrollTrigger beobachtet die gesamte Seite, damit der Menütitel beim Scrollen wechselt.
    ScrollTrigger.create({
      start: 0, // Beginnt am Anfang der Seite.
      end: "max", // Endet am unteren Rand des scrollbaren Inhalts.
      onUpdate: menuTitelAktualisieren, // Prüft beim Scrollen das Video unter dem Menü.
      onRefresh: menuTitelAktualisieren, // Prüft nach einer Grössenänderung erneut.
    });

    menuTitelAktualisieren();
  }
}
