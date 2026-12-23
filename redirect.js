// /chaps, /lachap et /arnaud choisissent la version ; à la racine, on garde les paramètres du lien (?v=chaps).
var m = /^\/(arnaud|chaps|lachap)(\/|$)/.exec(location.pathname);
var to = 'https://mariage.emyetchaps.workers.dev/' + (m ? '?v=' + m[1] : location.search);
location.replace(to);
document.addEventListener('DOMContentLoaded', function () { document.getElementById('go').href = to; });
