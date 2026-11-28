var db = supabase.createClient("https://iyscczmhhcmfwebfudin.supabase.co", "sb_publishable_y3Feihx9YnFP5u74Uen1IA_ZkX_hFIT", { auth: { storage: (function(){ try { localStorage.setItem("_t","1"); localStorage.removeItem("_t"); return localStorage; } catch (e) { var m = {}; return { getItem: function(k){ return k in m ? m[k] : null; }, setItem: function(k,v){ m[k]=String(v); }, removeItem: function(k){ delete m[k]; } }; } })() } });

var DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var DAYS3 = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function $(s, r) { return (r || document).querySelector(s); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function toast(msg, bad) {
  var t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.className = 'on' + (bad ? ' bad' : '');
  clearTimeout(t._h); t._h = setTimeout(function () { t.className = bad ? 'bad' : ''; }, 3200);
}
function nowDenver() {
  var o = {};
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
  return { date: o.year + '-' + o.month + '-' + o.day, mins: (+o.hour) * 60 + (+o.minute) };
}
function addDays(s, n) { var d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function dowOf(s) { return new Date(s + 'T12:00:00Z').getUTCDay(); }
function fmtDate(s) { return new Date(s + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }); }
function fmtTime(t) { var h = +t.slice(0, 2), m = t.slice(3, 5); return (h % 12 || 12) + ':' + m + ' ' + (h >= 12 ? 'PM' : 'AM'); }
function tMins(t) { return (+t.slice(0, 2)) * 60 + (+t.slice(3, 5)); }
function initials(n) { return (n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x[0].toUpperCase(); }).join('') || '?'; }

var ICON = {
  cal: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  tix: '<svg viewBox="0 0 24 24"><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 010 8M22 21c0-3-2-5-4-5.5"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>'
};

function modal(html) {
  var d = document.createElement('dialog');
  d.innerHTML = html;
  document.body.appendChild(d);
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  d.addEventListener('close', function () { d.remove(); });
  d.showModal();
  return d;
}
function confirmBox(msg, label) {
  return new Promise(function (res) {
    var d = modal('<h2>Are you sure?</h2><p style="color:var(--soft)">' + esc(msg) + '</p><div class="mrow"><button class="btn" data-n>Cancel</button><button class="btn d" data-y>' + esc(label || 'Confirm') + '</button></div>');
    d.querySelector('[data-n]').onclick = function () { d.close(); res(false); };
    d.querySelector('[data-y]').onclick = function () { d.close(); res(true); };
    d.addEventListener('cancel', function () { res(false); });
  });
}

function authUI(el, o) {
  var mode = o.mode || 'login';
  function draw() {
    var su = mode === 'signup';
    el.innerHTML = '<div class="auth"><div class="ac"><a class="brand" href="index.html"><i></i>Peak Fitness' + (o.badge ? '<em>' + o.badge + '</em>' : '') + '</a>' +
      '<h1>' + (su ? 'Join Peak' : (o.title || 'Welcome back')) + '</h1><p class="sub">' + (su ? 'Create your account and book your first class free.' : (o.sub || 'Log in to book classes and manage your membership.')) + '</p>' +
      '<form id="af" novalidate>' +
      (su ? '<div class="fld"><label for="fn">Full name</label><input id="fn" autocomplete="name" required></div><div class="fld"><label for="ph">Phone (optional)</label><input id="ph" type="tel" autocomplete="tel"></div>' : '') +
      '<div class="fld"><label for="em">Email</label><input id="em" type="email" autocomplete="email" required></div>' +
      '<div class="fld"><label for="pw">Password</label><input id="pw" type="password" autocomplete="' + (su ? 'new-password' : 'current-password') + '" minlength="6" required></div>' +
      '<button class="btn p" id="sb" type="submit">' + (su ? 'Create account' : 'Log in') + '</button><p class="msg" id="am" role="status"></p></form>' +
      (o.allowSignup ? '<p class="alt">' + (su ? 'Already a member? <button id="tg">Log in</button>' : 'New here? <button id="tg">Create an account</button>') + '</p>' : '') +
      '<a class="back" href="index.html">← Back to site</a></div></div>';
    var tg = $('#tg', el); if (tg) tg.onclick = function () { mode = su ? 'login' : 'signup'; draw(); };
    $('#af', el).onsubmit = function (e) {
      e.preventDefault();
      var em = $('#em', el).value.trim(), pw = $('#pw', el).value, msg = $('#am', el), b = $('#sb', el);
      msg.className = 'msg';
      if (!em || pw.length < 6) { msg.className = 'msg bad'; msg.textContent = 'Enter your email and a password of at least 6 characters.'; return; }
      var label = b.textContent; b.disabled = true; b.textContent = 'One moment…';
      var p;
      if (su) {
        var fn = $('#fn', el).value.trim();
        if (!fn) { msg.className = 'msg bad'; msg.textContent = 'Please enter your name.'; b.disabled = false; b.textContent = label; return; }
        p = db.auth.signUp({ email: em, password: pw, options: { data: { full_name: fn, phone: $('#ph', el).value.trim() } } });
      } else p = db.auth.signInWithPassword({ email: em, password: pw });
      p.then(function (r) {
        b.disabled = false; b.textContent = label;
        if (r.error) { msg.className = 'msg bad'; msg.textContent = r.error.message; return; }
        if (su && !r.data.session) { msg.className = 'msg good'; msg.textContent = 'Almost there! Check your email to confirm your account, then log in.'; return; }
        o.onDone();
      }, function () { b.disabled = false; b.textContent = label; msg.className = 'msg bad'; msg.textContent = 'Something went wrong. Please try again.'; });
    };
  }
  draw();
}

function shell(root, o) {
  var nav = o.items.map(function (i) { return '<button data-id="' + i.id + '">' + ICON[i.icon] + '<span>' + i.label + '</span></button>'; }).join('');
  root.innerHTML = '<div class="app"><aside class="side"><a class="brand" href="index.html"><i></i>Peak Fitness' + (o.badge ? '<em>' + o.badge + '</em>' : '') + '</a><div class="sn">' + nav + '</div>' +
    '<div class="me"><div class="av">' + esc(initials(o.user.full_name)) + '</div><div><b>' + esc(o.user.full_name || 'Member') + '</b><small>' + esc(o.user.email) + '</small></div><button class="btn sm" id="lo">Log out</button></div></aside>' +
    '<div class="main"><header class="top"><h1 id="ttl"></h1><div class="tr">' + (o.links || '') + '<button class="btn sm lo2" id="lo2">Log out</button><div class="av">' + esc(initials(o.user.full_name)) + '</div></div></header><main id="view"></main></div>' +
    '<div class="tabbar">' + nav + '</div></div>';
  function go(id) {
    root.querySelectorAll('[data-id]').forEach(function (b) { b.classList.toggle('on', b.dataset.id === id); });
    var it = o.items.filter(function (i) { return i.id === id; })[0];
    $('#ttl', root).textContent = it.label; window.scrollTo(0, 0);
    o.onNav(id);
  }
  root.querySelectorAll('[data-id]').forEach(function (b) { b.onclick = function () { go(b.dataset.id); }; });
  function out() { db.auth.signOut().then(o.onOut); }
  $('#lo', root).onclick = out; $('#lo2', root).onclick = out;
  return { go: go, view: $('#view', root) };
}
