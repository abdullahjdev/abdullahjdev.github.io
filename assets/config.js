// Site settings. Edit and commit; no build step.
// supportUrl: paste your Patreon page (e.g. "https://www.patreon.com/yourname")
// to show the "Support my work" button. Leave it empty to keep it hidden.
var SITE_CONFIG = {
  supportUrl: ""
};

(function () {
  var url = SITE_CONFIG.supportUrl;
  var link = document.getElementById("support-link");
  if (link && /^https:\/\//.test(url)) {
    link.href = url;
    link.hidden = false;
  }
})();
