// Lehesepp template: open/closed line and today's hours row, in Tallinn time.
// <p data-status data-hours='[null,[10,18],...]'>: Sunday first; [open, close] in whole hours, null = closed.
(function () {
  var d = document, en = d.documentElement.lang === 'en';
  var s = en
    ? { open: 'Open now', closes: 'closes at {t}', closed: 'Closed', today: 'opens today at {t}', tomorrow: 'opens tomorrow at {t}', on: 'opens {d} at {t}',
        days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] }
    : { open: 'Avatud', closes: 'suletakse kell {t}', closed: 'Suletud', today: 'avatakse täna kell {t}', tomorrow: 'avatakse homme kell {t}', on: 'avatakse {d} kell {t}',
        days: ['pühapäeval', 'esmaspäeval', 'teisipäeval', 'kolmapäeval', 'neljapäeval', 'reedel', 'laupäeval'] };
  var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Tallinn', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  var get = function (t) { return p.find(function (x) { return x.type === t; }).value; };
  var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  var min = +get('hour') * 60 + +get('minute');
  var t = function (h) { return h + (en ? ':00' : '.00'); };

  function status(hours) {
    var h = hours[day];
    if (h && min >= h[0] * 60 && min < h[1] * 60) return [true, s.closes.replace('{t}', t(h[1]))];
    if (h && min < h[0] * 60) return [false, s.today.replace('{t}', t(h[0]))];
    for (var i = 1; i <= 7; i++) {
      var n = (day + i) % 7;
      if (hours[n]) return [false, (i === 1 ? s.tomorrow : s.on.replace('{d}', s.days[n])).replace('{t}', t(hours[n][0]))];
    }
    return [false, ''];
  }
  d.querySelectorAll('[data-status][data-hours]').forEach(function (el) {
    var r = status(JSON.parse(el.dataset.hours));
    el.dataset.open = String(r[0]);
    el.innerHTML = (el.dataset.label ? el.dataset.label + ': ' : '') + '<strong>' + (r[0] ? s.open : s.closed) + '</strong>' + (r[1] ? ' · ' + r[1] : '');
  });
  d.querySelectorAll('tr[data-days]').forEach(function (tr) {
    if (tr.dataset.days.split(',').map(Number).indexOf(day) > -1) tr.dataset.today = '';
  });
})();
