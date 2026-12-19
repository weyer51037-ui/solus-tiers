// Publishes your sheet as JSON in the same format the mod and website read.
// Sheet columns (row 1 headers, any order):
// username | region | crystal | sword | uhc | spearmace | role | color | color2 | icon | animated
function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var rows = sheet.getDataRange().getValues();
  var head = rows.shift().map(function (h) { return String(h).trim().toLowerCase(); });
  var modes = ['crystal', 'sword', 'uhc', 'spearmace'];
  var out = [];
  rows.forEach(function (r) {
    var o = {};
    head.forEach(function (h, i) { o[h] = r[i]; });
    var name = String(o.username || '').trim();
    if (!/^\w{3,16}$/.test(name)) return; // skips blanks and invalid names
    var tiers = {};
    modes.forEach(function (m) {
      var v = String(o[m] || '').trim().toUpperCase();
      if (/^[HL]T[1-5]$/.test(v)) tiers[m] = v;
    });
    var e = { username: name, region: String(o.region || '').trim(), tiers: tiers, permissions: [] };
    if (String(o.role || '').trim()) {
      e.roleName = String(o.role).trim();
      e.color = String(o.color || '#FFC857').trim();
      if (o.color2) e.color2 = String(o.color2).trim();
      if (o.icon) e.icon = String(o.icon).trim();
      e.animated = String(o.animated).toLowerCase() === 'true';
    }
    out.push(e);
  });
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
