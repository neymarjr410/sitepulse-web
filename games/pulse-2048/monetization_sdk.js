// Unified H5 Game Portal SDK Bridge (CrazyGames / Poki / GameDistribution / AdSense ready)
(function() {
  window.__pulseSDK = {
    gameplayStart: function() {
      try { window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game.gameplayStart(); } catch(e) {}
      try { window.PokiSDK && window.PokiSDK.gameplayStart(); } catch(e) {}
    },
    gameplayStop: function() {
      try { window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game.gameplayStop(); } catch(e) {}
      try { window.PokiSDK && window.PokiSDK.gameplayStop(); } catch(e) {}
    },
    happyTime: function() {
      try { window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game.happytime(); } catch(e) {}
    }
  };
})();
