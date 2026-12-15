const byId = id => document.getElementById(id);
document.title = studio.name;
byId("studio").textContent = studio.name;
byId("copyright").textContent = "© " + new Date().getFullYear() + " " + studio.name;
byId("email").href = "mailto:" + studio.email;
byId("email").textContent = studio.email;

const dialog = document.querySelector("dialog");
dialog.querySelector("button").onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};

function add(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

function picture(parent, path, alt, className) {
  const image = add(parent, "img", className);
  image.alt = alt;
  if (className === "shot") image.loading = "lazy";
  image.src = path;
  return image;
}

if (games.length > 1) {
  const links = add(byId("games"), "div", "links");
  for (const game of games) add(links, "a", "", game.name).href = "#" + game.slug;
}
for (const game of games) {
  const path = "games/" + game.slug + "/";
  const article = add(byId("games"), "article");
  article.id = game.slug;
  picture(article, path + "cover.png", game.name + " artwork", "cover");
  const details = add(article, "div", "details");
  picture(details, path + "icon.png", "", "icon");
  const intro = add(details, "div", "intro");
  add(intro, "div", "genre", game.genre + "  /  Android");
  add(intro, "h2", "", game.name);
  const play = add(details, "a", "play", "Get it on Google Play");
  play.href = "https://play.google.com/store/apps/details?id=" + encodeURIComponent(game.packageId);
  add(details, "p", "", game.description);
  add(article, "h3", "", "Gameplay");
  const shots = add(article, "div", "shots");
  for (const shot of game.screenshots) {
    const button = add(shots, "button");
    button.type = "button";
    button.setAttribute("aria-label", "Enlarge " + shot.label);
    picture(button, path + shot.file, shot.alt, "shot");
    add(button, "span", "", shot.label + "  ↗");
    button.onclick = () => {
      byId("large").src = path + shot.file;
      byId("large").alt = shot.alt;
      dialog.showModal();
    };
  }
  add(byId("policies"), "a", "", game.name + " ↗").href = path + "privacy.html";
}
