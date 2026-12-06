const languageButtons = [...document.querySelectorAll(".language-switch__button")];
const titleElement = document.querySelector("title");
let projektTitelAktualisieren = null;

function spracheSetzen(sprache) {
  const suffix = sprache === "de" ? "De" : "En";
  document.documentElement.lang = sprache;

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === sprache));
  });

  document
    .querySelectorAll("[data-aria-label-en][data-aria-label-de]")
    .forEach((element) => {
      element.setAttribute("aria-label", element.dataset[`ariaLabel${suffix}`]);
    });

  // Medienbeschreibungen sollen zur Sprache der sichtbaren Texte passen.
  document
    .querySelectorAll("img[alt], video[aria-label]")
    .forEach((element) => {
      const attribute = element.hasAttribute("alt") ? "alt" : "aria-label";
      let beschreibung = element.getAttribute(attribute);

      if (sprache === "de") {
        beschreibung = beschreibung
          .replace(
            "Photo from the Dare Your Dream project",
            "Fotografie aus dem Projekt Trau Dein Traum"
          )
          .replace(/\bImage\b/g, "Bild")
          .replace("Colour film", "Farbfilm")
          .replace("Final video", "Schlussvideo");
      } else {
        beschreibung = beschreibung
          .replace(
            "Fotografie aus dem Projekt Trau Dein Traum",
            "Photo from the Dare Your Dream project"
          )
          .replace(/\bBild\b/g, "Image")
          .replace("Farbfilm", "Colour film")
          .replace("Schlussvideo", "Final video");
      }

      element.setAttribute(attribute, beschreibung);
    });

  const seitentitel = titleElement?.dataset[`title${suffix}`];
  if (seitentitel) {
    document.title = seitentitel;
  }
}

const gespeicherteSprache = localStorage.getItem("portfolio-language");
spracheSetzen(gespeicherteSprache === "de" ? "de" : "en");

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const sprache = button.dataset.language;
    if (sprache !== "en" && sprache !== "de") {
      throw new Error("Unbekannte Sprachauswahl.");
    }

    localStorage.setItem("portfolio-language", sprache);
    spracheSetzen(sprache);
    projektTitelAktualisieren?.();
  });
});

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
      const suffix = document.documentElement.lang === "de" ? "De" : "En";
      const lokalisierterTitel = aktuellesVideo?.dataset[`menuTitle${suffix}`];
      const neuerTitel =
        lokalisierterTitel ??
        aktuellesVideo?.dataset.menuTitle ??
        (suffix === "De" ? "Projekt" : "Project");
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

    projektTitelAktualisieren = menuTitelAktualisieren;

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
