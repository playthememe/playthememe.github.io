window.GAMES = window.GAMES || [];

window.registerGame = function(game) {
  window.GAMES.push(game);
};

window.registerGame({
  id: "trump-game",
  title: "Trump Game",
  file: "games/first-game/Trumpfuck.html",
  category: "Action",
  featured: true
});
