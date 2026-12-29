{
  let play2 = function() {
    kill();
    {
      const i = nx();
      if (i !== A().i) S.at[S.ch] = { i, p: 0 };
    }
    const me = run;
    mark();
    if (SIM) {
      pl = fake();
      ready = true;
      return;
    }
    if (!SITE || inFrame || window.origin === "null") return say("This is only a preview of the file, so YouTube cannot play here. Open the website address to watch.");
    $("screen").innerHTML = '<div id="yt-player"></div>';
    api().then(() => {
      if (me !== run) return;
      pl = new YT.Player("yt-player", {
        width: "100%",
        height: "100%",
        host: "https://www.youtube-nocookie.com",
        videoId: ep()[2],
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, rel: 0, playsinline: 1, ...S.cc ? { cc_load_policy: 1, ...S.ch < 30 ? { cc_lang_pref: "en" } : {} } : {}, start: Math.floor(off(ep()) + A().p), origin: location.origin },
        events: {
          onReady: (e) => {
            if (me !== run) return;
            ready = true;
            again = 0;
            e.target.setVolume(S.vol);
            e.target.playVideo();
          },
          onStateChange: (e) => {
            var _a;
            if (me !== run) return;
            if (held) {
              if (e.data === 1) e.target.pauseVideo();
              return;
            }
            if (e.data === -1) ccs = "";
            if (e.data === 1) {
              if (ccs !== ep()[2]) {
                ccs = ep()[2];
                subs();
              }
              bad = 0;
              pend.forEach((x) => S.gone[x] = 2);
              pend = [];
              const d = (_a = pl.getDuration) == null ? void 0 : _a.call(pl);
              if (d > 0 && ep()[3] === -1) {
                const x = ep(), v = pl.getVideoData && pl.getVideoData();
                x[1] = d;
                x[3] = 0;
                if (v && v.title && /^Story \d+$/.test(x[0])) x[0] = String(v.title).slice(0, 120);
                sk = ck = ok2 = "";
                save();
                draw2();
              } else if (d > 60 && !cut(ep())) ep()[1] = d;
            }
            if (e.data === 0) ended2();
            if (e.data === 2) setTimeout(() => {
              var _a2;
              if (me === run && !held && ((_a2 = pl == null ? void 0 : pl.getPlayerState) == null ? void 0 : _a2.call(pl)) === 2 && ep()[1] - cur() > 2) {
                S.paused = true;
                draw2();
              }
            }, 700);
          },
          onError: (e) => {
            if (me !== run) return;
            const x = kid(ep());
            if ([100, 101, 150].includes(e.data) && !pend.includes(x)) pend.push(x);
            if (e.data === 153 || ++bad > 3) {
              pend = [];
              return say("This channel will not play here right now. Try another channel.");
            }
            A().i = (A().i + 1) % L().length;
            A().p = recall(S.ch, A().i);
            load();
          }
        }
      });
    }).catch((e) => {
      if (me !== run) return;
      if (!e || e.message !== "blocked") return say("The player hit a problem: " + (e && e.message || "unknown") + ".", true);
      if (++again < 4) {
        say("Connecting to YouTube...");
        const q = run;
        clearTimeout(failT);
        failT = setTimeout(() => {
          if (q === run && shown.startsWith("tv")) play2();
        }, 3e3);
        return;
      }
      again = 0;
      say("YouTube is not answering on this device. An ad blocker, a family filter or the network may be blocking youtube.com. Try opening youtube.com here, or try another device.", true);
    });
  }, meter2 = function() {
    if (REM) {
      const n2 = now(), d2 = n2 - lastT;
      lastT = n2;
      if (run1 && d2 > 0 && d2 < 30) {
        S.bud -= d2;
        A().p = Math.min(ep()[1], A().p + d2);
      }
      return;
    }
    if (!pl || !ready) return;
    const t = cur(), n = now(), d = t - last;
    if (d > 0 && d <= n - lastT + 1.5) spend(d);
    last = t;
    lastT = n;
    A().p = t;
    note();
    if (cut(ep()) && t >= ep()[1]) ended2();
  }, ended2 = function() {
    if (now() - doneT < 2) return;
    doneT = now();
    spend(Math.max(0, Math.min(5, ep()[1] - last)));
    {
      const x = kid(ep());
      A().i = nx();
      S.seen[x] = 1;
      delete S.mem[x];
      S.lw[S.ch] = A().i;
    }
    A().i = nx(1);
    A().p = recall(S.ch, A().i);
    if (S.bud <= 90 || late() >= 0) return bed2();
    if (!vis(S.ch)) {
      const a = KV();
      if (a.length) {
        ready = false;
        kill();
        S.ch = a[0];
        shown = "";
      }
      save();
      return draw2();
    }
    load();
    save();
    draw2();
  }, bed2 = function() {
    const a = { ...A() };
    ready = false;
    kill();
    S.at[S.ch] = a;
    S.m = "asleep";
    S.bud = 0;
    S.paused = false;
    view = "";
    save();
    draw2();
  }, left2 = function() {
    if (!S.fin && S.kind === "m") return Math.max(0, S.bud);
    let r = ep()[1] - cur();
    for (let k = 1; r < S.bud - 90; k++) r += ep(k)[1];
    return Math.max(0, r);
  }, start2 = function(kind, v) {
    if (S.join) {
      const q = L().map((e, i2) => [e[1], i2]).filter((e) => can(S.ch, e[1]));
      let p = now() % q.reduce((s, e) => s + e[0], 0), i = 0;
      while (p >= q[i][0]) p -= q[i++][0];
      if (q[i][0] - p < 300) {
        i = (i + 1) % q.length;
        p = 0;
      }
      S.at[S.ch] = { i: q[i][1], p };
    }
    S.kind = kind;
    S.bud = Math.min(v * 60, allow());
    if (kind === "s") {
      S.bud = -A().p;
      for (let k = 0; k < v; k++) S.bud += ep(k)[1];
    }
    S.tot = S.bud;
    S.m = "on";
    S.paused = false;
    save();
    draw2();
  }, tune2 = function(k) {
    if (k === S.ch || S.m === "asleep" || !vis(k)) return;
    const s = ep(0, k)[1] - S.at[k].p;
    if (!fits(s)) return tell("Not enough time left for that channel");
    meter2();
    kill();
    S.ch = k;
    S.paused = false;
    shown = "";
    if (S.m === "on") {
      snow = true;
      clearTimeout(snowT);
      snowT = setTimeout(() => {
        snow = false;
        draw2();
      }, 450);
    }
    save();
    draw2();
  }, tape2 = function(i, k, re) {
    if (S.m === "asleep" || !vis(k) || !can(k, i)) return;
    const now1 = S.m === "on" && k === S.ch && i === A().i, p = re || now1 ? 0 : recall(k, i);
    if (!fits(L(k)[i][1] - p)) return tell("Not enough time left for that tape");
    meter2();
    kill();
    S.ch = k;
    if (!p) delete S.mem[kid(L(k)[i])];
    S.at[k] = { i, p };
    S.paused = false;
    view = "";
    shown = "";
    save();
    if (S.m === "off") DO.pow();
    else draw2();
    if (!TV) $("screen").scrollIntoView({ block: "center", behavior: "smooth" });
  }, rack2 = function(on, ok) {
    if (REM) return;
    const h = C[S.ch], cur2 = nx(), live = on && !S.paused;
    const x = [S.ok, S.ch, cur2, on, S.paused, S.m, ok, S.fav[S.ch], h.e.map((e) => S.fvt[kid(e)] ? 1 : 0).join("")].join("|");
    if (x === ck) return;
    ck = x;
    $("rack").className = "rack" + (live ? " live" : "");
    $("rack").style.setProperty("--c", h.c);
    $("rh").innerHTML = `${icon(S.ch)}<span><b>${S.fav[S.ch] ? "<em>\u2605</em> " : ""}${esc(h.n)}</b><small>Ages ${span(S.ch)}</small></span>`;
    const w = $("rt"), y = w.scrollTop, z = w.scrollLeft;
    w.innerHTML = h.e.map((e, i) => ok[i] === "x" ? "" : `<button class="c" tabindex="-1" data-r="${i}" aria-current="${i === cur2}"${ok[i] === "1" ? "" : " disabled"}>${pic(S.ch, e)}<span class="lb">${i === cur2 ? `<em>${on ? S.paused ? "Paused" : "\u25B6 In the TV" : "Up next"}</em>` : ""}<b>${i + 1}. ${esc(first(e[0]))}</b></span>${S.fvt[kid(e)] ? "<i>\u2605</i>" : ""}</button>`).join("");
    w.scrollTop = y;
    w.scrollLeft = z;
    spot2(cp !== S.ch + "." + cur2);
    cp = S.ch + "." + cur2;
  }, spot2 = function(move) {
    const w = $("rt"), c2 = w.querySelector("[aria-current=true]");
    if (c2 && move) {
      w.scrollTop = c2.offsetTop - (w.clientHeight - c2.offsetHeight) / 2;
      w.scrollLeft = c2.offsetLeft - (w.clientWidth - c2.offsetWidth) / 2;
    }
  }, draw2 = function() {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const on = S.m === "on" && (!REM || linked), drawer = guide && !wide.matches && !REM;
    document.body.classList.toggle("nolink", REM && !linked);
    if (!REM) {
      roll();
      if (!vis(S.ch) && S.m !== "on" || S.m === "on" && (S.hide[S.ch] || !has(S.ch))) {
        const a = KV();
        if (a.length && a[0] !== S.ch) {
          if (pl) {
            meter2();
            kill();
          }
          S.ch = a[0];
          shown = "";
        }
      }
    }
    const stop = S.m === "ask" && allow() < 300;
    const key = REM ? !code ? "key" : !linked ? "find" : splash ? "wait" : view ? view + S.m + (S.bud > 0) + (allow() < 1800) : S.m === "off" ? "roff" : S.m === "asleep" ? "z" : S.m === "ask" ? stop ? "stop" : "ask" + allowSig() : S.paused ? "pause" + S.ch + "." + A().i : "now" + S.ch + "." + A().i : splash ? "start" : view ? view + S.m + (allow() < 1800) : S.m === "off" ? (TV ? "pair" : "off") + (S.bud > 0) : S.m === "asleep" ? "z" : S.m === "ask" ? stop ? "stop" : "ask" + allowSig() : S.paused || drawer ? "pause" : snow ? "snow" : "tv" + S.ch;
    if (key !== shown) {
      shown = key;
      const m = (/^(ask|stop|pause|start|pair|key|find|wait|roff|now)/.exec(key) || [view && key !== "z" ? view : ""])[0];
      $("screen").classList.toggle("menu", !!m);
      document.documentElement.style.setProperty("--ar", C[S.ch].wide ? 16 / 9 : 4 / 3);
      if (key.startsWith("tv")) {
        if (!unhold()) play2();
      } else {
        meter2();
        if (m && hold()) {
          [...$("screen").children].forEach((x) => {
            if (!x.classList.contains("held")) x.remove();
          });
          $("screen").insertAdjacentHTML("beforeend", osd[m]());
        } else {
          kill();
          $("screen").innerHTML = m ? osd[m]() : key === "z" ? sleepArt : key === "snow" ? '<div class="snow"></div>' : `<div class="off">${S.bud > 0 ? "Press Power to carry on" : "Press Power"}</div>`;
        }
        const fo = $("pin") || $("rc") || TV && $("screen").querySelector("button");
        if (fo) fo.focus({ preventScroll: true });
      }
    }
    if ($("pin")) $("err").textContent = errT;
    if (TV) fit2();
    if (net && TV) net.push(ownSig() + key + S.vol + S.cc + msg + errT + S.fin + S.join + A().i + S.lim + S.bt + S.wk + S.calm + S.chk + S.chkn + S.pass + JSON.stringify([S.hide, S.fav, S.ages, Object.keys(S.fvt), Object.keys(S.hid), Object.keys(S.gone).length, Object.keys(S.seen).length, S.at[S.ch].i, S.ch]));
    const l = on ? left2() : 0, sleepy = on && l <= 121;
    document.body.classList.toggle("sleepy", sleepy);
    $("num").textContent = on || S.m === "ask" ? String(S.ch).padStart(2, "0") : "--";
    if ($("badge").dataset.k != S.ch) {
      $("badge").dataset.k = S.ch;
      $("badge").innerHTML = icon(S.ch);
      $("badge").setAttribute("aria-label", C[S.ch].n);
    }
    $("pie").style.setProperty("--a", Math.min(360, l / 10) + "deg");
    $("l1").textContent = S.m === "asleep" ? "Shh... the TV is asleep" : on ? mmss(Math.ceil(l)) + " left" : S.m === "ask" ? stop ? "Time for a rest" : "Choose how long" : REM && !linked ? "Remote" : S.bud > 0 ? "Time saved" : S.m === "off" ? allow() < 300 ? toBed() < 300 ? "It is bedtime" : "All done for today" : dayLeft() < 1e9 ? Math.floor(dayLeft() / 60) + " min left today" : "Good to see you" : "";
    $("l2").textContent = now() < msgT ? msg : S.m === "asleep" ? "Time to play, draw or go outside" : on ? (S.paused ? "Paused: " : sleepy ? "Nearly bedtime: " : "Playing: ") + first(ep()[0]) : "Ch " + S.ch + ": " + C[S.ch].n;
    $("pow").disabled = S.m === "asleep" || REM && !linked;
    $("gate").disabled = $("vu").disabled = $("vd").disabled = REM && !linked;
    $("pause").disabled = !on || !!view;
    $("ccb").disabled = REM && !linked;
    $("ccb").setAttribute("aria-pressed", !!S.cc);
    $("pause").textContent = on && S.paused ? "Play" : "Pause";
    $("up").disabled = $("dn").disabled = S.m === "asleep" || REM && !linked;
    if ($("skip")) {
      $("skip").hidden = !on || !pl;
      $("skip").textContent = sleepy ? "Demo: last 4 sec" : "Demo: last 2 min";
    }
    $("guide").hidden = !guide && !REM;
    $("gb").setAttribute("aria-expanded", guide);
    $("clk").textContent = (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const V = KV();
    if (!V.includes(S.ch)) V.push(S.ch);
    V.sort((a, b) => a - b);
    if (!S.ages.length) filt = filt.replace("a", "");
    const fb = (f, l2) => `<button data-l="${f}" aria-pressed="${f ? filt.includes(f) : !filt}">${l2}</button>`, W = V.filter((k) => (!filt.includes("f") || S.fav[k]) && (!filt.includes("a") || best(k)) && (!filt.includes("c") || C[k].calm));
    const r = '<div class="fl">' + fb("", "All") + fb("f", "\u2605 Favorites") + (S.ages.length ? fb("a", "\u2713 Right age") : "") + fb("c", "\u263E Calm") + "</div>" + (W.length ? "" : `<p>${filt === "f" ? "Tap the star next to a show to make it a favorite." : "No show matches all of these. Tap one again to switch it off."}</p>`) + W.map((k) => `<div class="rw${best(k) ? " fit" : ""}" aria-current="${k === S.ch}"><button class="row" data-k="${k}" aria-current="${k === S.ch}"${S.m === "asleep" ? " disabled" : ""}><i>${k}</i>${icon(k)}<span><b>${esc(C[k].n)}${C[k].calm ? ' <em title="Extra calm show">\u263E</em>' : ""}</b><small><u class="ag">${best(k) ? "\u2713 " : ""}${span(k)}</u> ${on && k === S.ch ? "Now" : part(S.at[k].p, ep(0, k)) ? "Continue" : "Next"}: ${esc(first(ep(0, k)[0]))}</small></span></button>${star(k, -1, C[k].n)}</div>`).join("");
    if (r !== rk) {
      const f = document.activeElement, q = f && $("rows").contains(f) ? f.dataset.f !== void 0 ? `[data-f="${f.dataset.f}"]` : f.dataset.l !== void 0 ? `[data-l="${f.dataset.l}"]` : `.row[data-k="${f.dataset.k}"]` : "";
      $("rows").innerHTML = rk = r;
      const n = q && $("rows").querySelector(q);
      if (n) n.focus({ preventScroll: true });
    }
    const ok = L().map((e, i) => can(S.ch, i) ? +(S.m !== "asleep" && fits(e[1])) : "x").join("");
    rack2(on, ok);
    const pos = (i) => i === A().i ? part(A().p, L()[i]) : recall(S.ch, i), mn = (s) => Math.max(1, Math.round(s / 60));
    const t = S.ch + "|" + A().i + "|" + ok + "|" + S.m + S.lw[S.ch] + !!S.fav[S.ch] + onlyF + S.ages + L().map((e, i) => (S.seen[kid(e)] ? "s" : "") + (S.fvt[kid(e)] ? "f" : "") + Math.floor(pos(i) / 60)).join();
    if (t !== sk) {
      sk = t;
      const h = C[S.ch];
      $("st").textContent = h.n + " tapes";
      {
        const g = good(S.ch), n = h.e.filter((e2, i) => ok[i] !== "x" && S.fvt[kid(e2)]).length;
        if (!n) onlyF = false;
        const fo = document.activeElement && document.activeElement.closest("#sm") && document.activeElement.dataset;
        $("sm").innerHTML = `<span class="ag${g.length ? " y" : ""}">Best for ages ${span(S.ch)}${g.length ? " \u2713 Good for " + who(g) : ""}</span><button class="k" data-f="${S.ch},-1" aria-pressed="${!!S.fav[S.ch]}">${S.fav[S.ch] ? "\u2605 Favorite show" : "\u2606 Make favorite"}</button>${n ? `<button class="k" data-o="1" aria-pressed="${onlyF}">${onlyF ? "Show all tapes" : "Only my " + n + " \u2605"}</button>` : ""}`;
        if (fo) {
          const b = $("sm").querySelector(fo.o ? "[data-o]" : "[data-f]");
          if (b) b.focus({ preventScroll: true });
        }
      }
      $("sp").textContent = ok.replace(/x/g, "").length + " stories. Pick a tape to put it in the TV.";
      const one = (e2, i) => ok[i] === "x" || onlyF && !S.fvt[kid(e2)] ? "" : `<div class="tw"><button class="t" style="--c:${h.c}" data-i="${i}" aria-current="${i === A().i}"${ok[i] === "1" ? "" : " disabled"}><i>${i + 1}${S.seen[kid(e2)] ? '<b role="img" aria-label="Seen">\u2713</b>' : ""}</i><span>${esc(first(e2[0]))}${rest(e2[0]) ? `<small>${esc(rest(e2[0]))}</small>` : ""}${pos(i) ? `<u style="width:${Math.round(pos(i) / e2[1] * 100)}%"></u>` : ""}</span><em>${e2[3] === -1 ? "" : Math.max(1, Math.round(e2[1] / 60)) + " min"}</em></button>${star(S.ch, i, first(e2[0]))}</div>`;
      const f = (_c = (_b = (_a = document.activeElement) == null ? void 0 : _a.closest) == null ? void 0 : _b.call(_a, ".t")) == null ? void 0 : _c.dataset.i, f2 = (_f = (_e = (_d = document.activeElement) == null ? void 0 : _d.closest) == null ? void 0 : _e.call(_d, "#tapes .st")) == null ? void 0 : _f.dataset.f;
      const q = nx(), e = L()[q], p = q === A().i ? pos(q) : 0, lw = S.lw[S.ch], was = lw >= 0 && L()[lw] && lw !== q ? "Last watched to the end: " + esc(first(L()[lw][0])) : "", z = S.m === "asleep" ? " disabled" : "", card = on || p || was ? `<div class="cont"><p>${on ? "Playing now" : p ? "Continue where you stopped" : "Up next"}<b>${esc(first(e[0]))}</b>${p ? mn(p) + " of " + mn(e[1]) + " minutes watched. " : ""}${was}</p><div>${on ? "" : `<button class="k" data-i="${q}"${z}>${p ? "Continue" : "Play"}</button>`}${on || p ? `<button class="k" data-i="${q}" data-c="re"${z}>Start over</button>` : ""}</div></div>` : "";
      $("tapes").innerHTML = card + (S.ch === 5 && h.e.length === 52 ? [0, 1, 2, 3].map((s) => `<h3>Season ${s + 1}</h3><div class="tapes">${h.e.slice(s * 13, s * 13 + 13).map((e2, i) => one(e2, s * 13 + i)).join("")}</div>`).join("") : `<div class="tapes">${h.e.map(one).join("")}</div>`);
      if (f2) (_g = $("tapes").querySelector(`[data-f="${f2}"]`)) == null ? void 0 : _g.focus({ preventScroll: true });
      if (f) (_h = $("tapes").querySelector(`.t[data-i="${f}"]`)) == null ? void 0 : _h.focus({ preventScroll: true });
    }
    rules2();
  }, head2 = function() {
    const x = $("ot");
    if (!/^\s*(show|ages|calm|picture)\s*:/im.test(x.value)) return;
    x.value = x.value.split("\n").filter((l) => {
      const m = /^\s*(show|ages|calm|picture)\s*:\s*(.*)$/i.exec(l);
      if (!m) return true;
      const f = m[1].toLowerCase(), v = m[2].trim();
      if (f === "show") $("on").value = v.slice(0, 60);
      if (f === "ages") {
        const a = v.match(/\d+/g) || [];
        if (a[0]) $("oa").value = a[0];
        if (a[1]) $("ob").value = a[1];
      }
      if (f === "calm") $("ocalm").checked = /^y/i.test(v);
      if (f === "picture") $("osq").checked = /^sq/i.test(v);
      return false;
    }).join("\n").trim();
  }, playlist2 = function() {
    const m = /[?&]list=([\w-]{10,})/.exec($("olk").value), say2 = (x) => {
      if ($("om")) $("om").textContent = x;
    };
    if (!m) return say2('That is not a playlist link. It should contain "list=".');
    if (!SITE || inFrame) return say2("Playlists can be read only on the real website, not in this preview.");
    say2("Asking YouTube...");
    $("opl").innerHTML = '<div id="oplp"></div>';
    let done = false;
    const end = (x) => {
      if (done) return;
      done = true;
      clearInterval(lp);
      try {
        q.destroy();
      } catch (_) {
      }
      if ($("opl")) $("opl").innerHTML = "";
      say2(x);
    };
    let q = null;
    api().then(() => {
      if (!$("oplp")) return;
      let n = 0;
      q = new YT.Player("oplp", { width: 300, height: 200, host: "https://www.youtube-nocookie.com", playerVars: { listType: "playlist", list: m[1], origin: location.origin }, events: { onError: () => {
      } } });
      clearInterval(lp);
      lp = setInterval(() => {
        if (!$("ot")) return end("");
        let a = null;
        try {
          a = q.getPlaylist();
        } catch (_) {
        }
        if (a && a.length) {
          const have = lines($("ot").value).e.map((e) => e[2]), add = a.filter((v) => /^[\w-]{11}$/.test(v) && !have.includes(v));
          $("ot").value = ($("ot").value.trim() + "\n" + add.map((v) => "https://youtu.be/" + v).join("\n")).trim();
          return end(add.length + " stories added. Each one gets its name the first time it plays.");
        }
        if (++n > 30) end("YouTube did not send this playlist. It may be private. You can paste the links one by one instead.");
      }, 500);
    }).catch(() => end("YouTube is not answering on this device."));
  }, saveOwn2 = function() {
    head2();
    const { e, bad: bad2 } = lines($("ot").value), n = $("on").value.trim(), no = (x) => {
      $("oerr").textContent = x;
    };
    if (!n) {
      $("on").focus();
      return no("Give the show a name.");
    }
    if (bad2.length) return no("This line has no YouTube link: " + bad2[0].slice(0, 80));
    if (!e.length) return no("Add at least one YouTube link.");
    if (e.length > 200) return no("A show can have up to 200 stories. This list has " + e.length + ".");
    const o = { id: mk.id, n, a: [+$("oa").value, +$("ob").value], calm: $("ocalm").checked, wide: !$("osq").checked, e };
    mk = null;
    ok2 = "";
    clearInterval(lp);
    act("own", o);
    draw2();
  }, rules2 = function() {
    if (panel && (view !== "parent" || REM && !linked)) panel = false;
    const b = $("panel");
    if (b.hidden === panel) {
      b.hidden = !panel;
      document.body.classList.toggle("sheet", panel);
      if (!panel) {
        ok2 = "";
        b.innerHTML = "";
      }
    }
    if (!panel) {
      mk = null;
      gd = false;
      return;
    }
    if (gd) {
      if (ok2 !== "gd") {
        b.innerHTML = `<header><h2>How to add a show of your own</h2><button class="k" data-p="gx">Back</button></header><div class="howto">${GUIDE}<button class="k big1" data-p="gx">Back</button></div>`;
        b.scrollTop = 0;
        ok2 = "gd";
      }
      return;
    }
    if (mk) {
      if (ok2 !== "mk") {
        b.innerHTML = form();
        b.scrollTop = 0;
        ok2 = "mk";
      }
      return;
    }
    const T = (t) => new Date(2020, 0, 1, ...t.split(":")).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const pick = (n, l, a, f) => `<label><span>${l}</span><select data-r="${n}">${a.map((v) => `<option value="${v}"${v === S[n] ? " selected" : ""}>${f(v)}</option>`).join("")}</select></label>`;
    const nh = (k) => L(k).filter((_, i) => can(k, i)).length, gn = K.reduce((s, k) => s + L(k).filter((e) => S.gone[kid(e)]).length, 0);
    const sw = (k, i, on, l) => `<label class="sw"><input type="checkbox" data-k="${k}" data-i="${i}"${on ? " checked" : ""}><span>${l}</span></label>`;
    const h = `<header><h2>Define desired shows, limits and bedtime</h2><button class="k" id="px" data-p="x">Done</button></header>
<section><h3>Time</h3><div class="flds">${pick("lim", "Most TV in one day", LIM, (v) => v ? v < 60 ? v + " minutes" : v / 60 + (v === 60 ? " hour" : " hours") : "No limit")}${pick("bt", "Bedtime", [""].concat(BED), (v) => v ? T(v) : "Not set")}${S.bt ? pick("wk", "TV is back at", WAKE, T) : ""}</div>
${S.bt ? `<label class="sw"><input type="checkbox" data-r="calm"${S.calm ? " checked" : ""}><span>Only calm shows (\u263E) in the last hour before bedtime</span></label><p>At bedtime the TV lets the story finish, for up to 10 minutes, and then falls asleep.</p>` : ""}
${S.lim ? `<p>Watched today: ${Math.round(S.used / 60)} of ${Math.round((S.lim * 60 + S.xtra) / 60)} minutes.</p>` : ""}</section>
<section><h3>Who is watching?</h3><p>Tick the age of each child. The best matches get a green \u2713 in the guide. With several children, those are the shows that suit the most of them.</p><div class="ages">${[2, 3, 4, 5, 6, 7, 8, 9].map((a) => `<label><input type="checkbox" data-g="${a}"${S.ages.includes(a) ? " checked" : ""}><span>${a}${a === 9 ? "+" : ""}</span></label>`).join("")}</div>${S.ages.length ? `<p>${K.filter(best).length} of ${K.length} shows are the best match for ${who(S.ages)}.</p>` : ""}</section>
<section class="why"><h3>How these shows were chosen</h3>
<p>We looked for gentle shows that teach something, such as kindness, feelings, nature, reading or early science, and that move more slowly than most new cartoons. Many are older favorites. We left out films, long mixes and a few stories about war, loss or frightening things. The ages and the calm mark (\u263E) are our own estimates, not official ratings, and we have not watched every episode.</p>
<p><b>The legal limits.</b> The shows belong to their studios. This project is not connected to or approved by them. So we use only official or studio-linked YouTube channels, never fan copies, and play every video in YouTube's own player. We cannot download shows, remove YouTube's ads, or offer a show that its owner has not put on YouTube. That is why some favorites, such as the original Blue's Clues, are missing. Owners can also remove a video or block it in some places.</p></section>
<section><h3>Shows by age</h3><p>Untick a show or a story to hide it from the children. Ages are a guide, so you know best.</p>${[2, 3, 4, 5, 6, 7, 8, 9].filter((a) => K.some((k) => C[k].a[0] === a)).map((a) => `<h4>From age ${a}</h4><ul>${K.filter((k) => C[k].a[0] === a).map((k) => `<li${best(k) ? ' class="fit"' : ""}>${icon(k)}${sw(k, -1, !S.hide[k], (S.fav[k] ? "\u2605 " : "") + esc(C[k].n) + (C[k].calm ? " \u263E" : "") + `<small>Ages ${span(k)}${good(k).length ? (best(k) ? " \u2713" : "") + " Good for " + who(good(k)) : ""}</small>`)}<button class="lk" data-p="o" data-k="${k}" aria-expanded="${pop === k}">${nh(k)} of ${L(k).length} stories</button>${pop === k ? `<div class="eps">${L(k).map((e, i) => S.gone[kid(e)] ? `<p>${esc(first(e[0]))}: not on YouTube right now</p>` : sw(k, i, !S.hid[kid(e)], esc(e[0]))).join("")}<button class="lk" data-p="a" data-k="${k}">Show all of these</button></div>` : ""}</li>`).join("")}</ul>`).join("")}</section>
<section><h3>Your own shows</h3><p>Add any show that is on YouTube, one video at a time or a whole playlist. Choose the show's official channel, and watch a little first.</p><button class="k" data-p="gd">Guide: how to add a show</button>${S.own.length ? `<ul>${S.own.map((o) => `<li>${icon(o.id)}<b>${esc(o.n)}</b><span><button class="lk" data-p="oe" data-k="${o.id}">Change</button><button class="lk" data-p="oc" data-k="${o.id}">${copied === o.id ? "Copied" : "Copy to share"}</button><button class="lk" data-p="od" data-k="${o.id}">${del === o.id ? "Tap again to remove" : "Remove"}</button></span></li>`).join("")}</ul>` : ""}<button class="k" data-p="on">Add a show</button></section>
<section><h3>Memory</h3><p>Each show remembers its last story and where it stopped. A tick marks stories watched to the end.</p><button class="k" data-p="f">${sure ? "Tap again to forget everything" : "Forget what was watched"}</button></section>
<section><h3>Missing videos</h3><p>${SIM ? "On your website, the TV looks once a week for stories that YouTube has removed and skips them." : (S.chkn ? "Checking now. This takes a minute or two." : S.chk ? "Last checked " + new Date(S.chk).toLocaleDateString() + ". " + (gn ? gn + (gn === 1 ? " story is" : " stories are") + " missing, so the TV skips " + (gn === 1 ? "it." : "them.") : "Every story is there.") : "Not checked yet.") + " The TV checks by itself once a week."}</p>${SIM ? "" : `<button class="k" data-p="c"${S.chkn ? " disabled" : ""}>Check now</button>`}</section>`;
    if (h !== ok2) {
      const y = b.scrollTop, f = document.activeElement, q = f && b.contains(f) ? f.tagName.toLowerCase() + ["p", "k", "i", "r", "g"].map((a) => f.dataset[a] !== void 0 ? `[data-${a}="${f.dataset[a]}"]` : "").join("") : "";
      b.innerHTML = ok2 = h;
      b.scrollTop = y;
      if (q) {
        const n = b.querySelector(q);
        if (n) n.focus({ preventScroll: true });
      }
    }
  }, check2 = function() {
    if (REM || !SITE || S.chkn || PUB && !S.ok) return;
    S.chkn = 1;
    const a = [];
    K.forEach((k) => L(k).forEach((e) => a.push(e)));
    const miss = [];
    let seen = 0, i = 0, run2 = 0;
    const fin = () => {
      S.chkn = 0;
      if (seen > a.length / 2 && miss.length < seen * 0.4) {
        S.gone = {};
        miss.forEach((x) => S.gone[x] = 1);
        S.chk = Date.now();
      }
      save();
      draw2();
    };
    const next = () => {
      if (i >= a.length) {
        if (!run2) fin();
        return;
      }
      const e = a[i++], m = new Image();
      run2++;
      let t = 0;
      const end = () => {
        clearTimeout(t);
        m.onload = m.onerror = null;
        run2--;
        setTimeout(next, 60);
      };
      t = setTimeout(end, 12e3);
      m.onload = () => {
        seen++;
        if (m.naturalWidth <= 120) miss.push(kid(e));
        end();
      };
      m.onerror = end;
      m.src = "https://i.ytimg.com/vi/" + e[2] + "/mqdefault.jpg";
    };
    for (let q = 0; q < 3; q++) next();
    draw2();
  }, qr2 = function() {
    const q = qrcode(0, "M");
    q.addData(location.origin + location.pathname + "?remote#" + code);
    q.make();
    return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }, link2 = function() {
    const U = new TextEncoder(), id = Math.random().toString(36).slice(2, 10), socks = [], seen = [];
    let key, topic, dead = false, line = Promise.resolve();
    const str = (s) => {
      const b = U.encode(s);
      return [b.length >> 8, b.length & 255, ...b];
    };
    const pkt = (h, b) => {
      const o = [h];
      let n = b.length;
      do {
        let x = n % 128;
        n = n >> 7;
        if (n) x |= 128;
        o.push(x);
      } while (n);
      const r = new Uint8Array(o.length + b.length);
      r.set(o);
      r.set(b, o.length);
      return r;
    };
    const mine = () => topic + (TV ? "/c" : "/s"), other = () => topic + (TV ? "/s" : "/c");
    const open = (u, i, w) => {
      if (dead) return;
      let s, buf = new Uint8Array(0), t;
      try {
        s = new WebSocket(u, "mqtt");
      } catch (_) {
        return;
      }
      s.binaryType = "arraybuffer";
      socks[i] = s;
      s.up = false;
      s.onopen = () => s.send(pkt(16, [...str("MQTT"), 4, 2, 0, 50, ...str("kidstv-" + id + i)]));
      s.onmessage = (e) => {
        const a = new Uint8Array(e.data), m = new Uint8Array(buf.length + a.length);
        m.set(buf);
        m.set(a, buf.length);
        buf = m;
        for (; ; ) {
          let n = 0, sh = 0, p = 1, b;
          if (buf.length < 2) return;
          do {
            if (p >= buf.length) return;
            b = buf[p++];
            n |= (b & 127) << sh;
            sh += 7;
          } while (b & 128);
          if (n > 7e4) {
            s.close();
            return;
          }
          if (buf.length < p + n) return;
          const h = buf[0] >> 4, d = buf.slice(p, p + n);
          buf = buf.slice(p + n);
          if (h === 2) {
            if (d[1] !== 0) return s.close();
            s.send(pkt(130, [0, 1, ...str(mine()), 0]));
          }
          if (h === 9) {
            s.up = true;
            w = 1;
            clearInterval(t);
            t = setInterval(() => {
              try {
                s.send(pkt(192, []));
              } catch (_) {
              }
            }, 25e3);
            if (REM) hi();
          }
          if (h === 3) take(d.slice(2 + (d[0] << 8 | d[1])));
        }
      };
      s.onclose = () => {
        s.up = false;
        clearInterval(t);
        if (!dead) setTimeout(() => open(u, i, Math.min(30, w * 2)), w * 1e3);
      };
    };
    const take = (d) => {
      const v = d.slice(0, 12), tag = v.join();
      if (d.length < 29 || seen.includes(tag)) return;
      seen.push(tag);
      if (seen.length > 200) seen.shift();
      line = line.then(async () => {
        const o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: v }, key, d.slice(12))));
        if (!dead) (TV ? order : show)(o);
      }).catch(() => {
      });
    };
    let out = Promise.resolve();
    const send = (o) => {
      out = out.then(async () => {
        if (!key) return;
        const v = crypto.getRandomValues(new Uint8Array(12)), x = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: v }, key, U.encode(JSON.stringify(o))));
        const b = new Uint8Array(12 + x.length);
        b.set(v);
        b.set(x, 12);
        const p = pkt(48, [...str(other()), ...b]);
        socks.forEach((s) => {
          if (s.up && s.readyState === 1) s.send(p);
        });
      }).catch(() => {
      });
    };
    const hi = () => send({ c: "hi" });
    let ownT = 0;
    /* TV side: only listed actions, in order, for this sitting */
    const sit = id + Date.now().toString(36), last2 = {};
    let sq = 0, sig = "";
    const tellAll = () => {
      if (now() - heard < 70) send({
        n: sit,
        ov: ownSig(),
        q: ++sq,
        t: Date.now(),
        view,
        splash,
        err: errT,
        goal,
        msg: now() < msgT ? msg : "",
        run: !!(pl && ready && S.m === "on" && !S.paused && !held && !ad()),
        S: { m: S.m, ch: S.ch, at: S.at, bud: S.bud, tot: S.tot, fin: S.fin, join: S.join, kind: S.kind, lim: S.lim, bt: S.bt, wk: S.wk, calm: S.calm, day: S.day, used: Math.round(S.used), xtra: S.xtra, pass: S.pass, chk: S.chk, chkn: S.chkn, hide: S.hide, fav: S.fav, ages: S.ages, vol: S.vol, cc: S.cc, paused: S.paused, pin: S.pin ? "set" : "" },
        h: pack(S.hid),
        g: pack(S.gone),
        v: pack(S.fvt),
        w: S.lw,
        e: L().map((e) => S.seen[kid(e)] ? -1 : 0),
        r: L().map((e, i) => recall(S.ch, i))
      });
    };
    const order = (o) => {
      if (o.c === "hi") {
        heard = now();
        return tellAll();
      }
      if (o.c === "shows") return send({ ov: ownSig(), own: S.own });
      if (o.n !== sit || typeof o.id !== "string" || !(o.q > (last2[o.id] || 0)) || !Object.prototype.hasOwnProperty.call(DO, o.c) || !Array.isArray(o.a)) return;
      last2[o.id] = o.q;
      heard = now();
      if (!splash) DO[o.c](...o.a);
      tellAll();
    };
    /* remote side */
    let rn = "", rs = 0;
    const show = (o) => {
      if (o.own) {
        S.own = o.own;
        own();
        sk = ck = ok2 = "";
        return hi();
      }
      if (o.ov && o.ov !== ownSig()) {
        if (now() - ownT > 2) {
          ownT = now();
          send({ c: "shows" });
        }
        return;
      }
      if (!o.S || (o.n === rn ? o.q <= rs : o.t < lastTV)) return;
      rn = lost = o.n;
      rs = o.q;
      lastTV = o.t;
      heard = now();
      linked = true;
      meter2();
      view = o.view;
      splash = o.splash;
      errT = o.err;
      goal = o.goal;
      run1 = o.run;
      Object.assign(S, o.S);
      S.hid = unpack(o.h);
      S.gone = unpack(o.g);
      S.fvt = unpack(o.v);
      S.lw = o.w || {};
      L().forEach((e, i) => {
        const x = kid(e);
        delete S.seen[x];
        delete S.mem[x];
        if (o.e && o.e[i]) S.seen[x] = 1;
        if (o.r && o.r[i]) S.mem[x] = o.r[i];
      });
      lastT = now();
      if (o.msg) {
        msg = o.msg;
        msgT = now() + 3;
      }
      draw2();
    };
    let lastTV = 0;
    net = { id, send, hi, stop() {
      dead = true;
      socks.forEach((s) => {
        try {
          s.close();
        } catch (_) {
        }
      });
    }, push(x) {
      if (x !== sig) {
        sig = x;
        tellAll();
      }
    }, beat: tellAll, wake() {
      if (REM) {
        socks.forEach((s) => {
          if (!s.up) try {
            s.close();
          } catch (_) {
          }
        });
        hi();
      }
    } };
    (async () => {
      const base = await crypto.subtle.importKey("raw", U.encode(code), "PBKDF2", false, ["deriveBits"]);
      const b = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: U.encode("kids-tv-remote-1"), iterations: 15e4 }, base, 384));
      key = await crypto.subtle.importKey("raw", b.slice(0, 32), "AES-GCM", false, ["encrypt", "decrypt"]);
      topic = "kidstv/" + Array.from(b.slice(32), (x) => x.toString(16).padStart(2, "0")).join("");
      RELAY.forEach((u, i) => open(u, i, 1));
    })().catch(() => {
    });
  }, fit2 = function() {
    const w = innerWidth, h = innerHeight, f = Math.max(48, h * 0.088), p = h * 0.022, a = C[S.ch].wide ? 16 / 9 : 4 / 3, sw = Math.floor(Math.min(w - p * 6 - h * 0.35, (h * 0.892 - f - p * 3) * a)), x = $("screen").style;
    x.width = sw + "px";
    x.height = Math.floor(sw / a) + "px";
    document.querySelector(".tv").style.width = Math.ceil(sw + h * 0.056) + "px";
    document.documentElement.style.fontSize = h / 45 + "px";
  };
  var play = play2, meter = meter2, ended = ended2, bed = bed2, left = left2, start = start2, tune = tune2, tape = tape2, rack = rack2, spot = spot2, draw = draw2, head = head2, playlist = playlist2, saveOwn = saveOwn2, rules = rules2, check = check2, qr = qr2, link = link2, fit = fit2;
  const SIM = 0, PUB = 1, $ = (i) => document.getElementById(i), now = () => Date.now() / 1e3;
  /* channel: name, tape colour, picture shape, official YouTube page, stories [title, seconds, video id] */
  const C = window.SHOWS;
  /* fill in anything a hand-edited show list leaves out: times may be "24:55", the 4th value of an episode is an optional start time */
  const secs = (v) => typeof v === "number" ? v : String(v).split(":").reduce((a, x) => a * 60 + (+x || 0), 0);
  if (PUB) for (const k in C) {
    const h = C[k], e = (h.episodes || []).filter((e2) => Array.isArray(e2) && /^[\w-]{11}$/.test(e2[2])).map((e2) => e2.length > 3 ? [e2[0], secs(e2[1]), e2[2], 0, secs(e2[3])] : [e2[0], secs(e2[1]) || 1500, e2[2]]);
    if (e.length) C[k] = { n: h.name || "Channel " + k, c: h.color || "#5a6b7a", a: h.ages || [3, 6], calm: h.calm ? 1 : 0, wide: h.picture === "square" ? 0 : 1, e };
    else delete C[k];
  }
  const K = Object.keys(C).map(Number), many = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
  /* our own simple channel pictures (not the shows' logos or characters) */
  const IC = {
    2: '<path d="M24 9v30M9 24h30M13.4 13.4l21.2 21.2M34.6 13.4L13.4 34.6" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="24" r="10.5" fill="#fff"/><circle cx="24" cy="24" r="4.5" fill="#d9822b"/>',
    3: '<path d="M24 7l9 12h-5l8 10H12l8-10h-5z" fill="#bfe3a0"/><path d="M21.5 29h5v11h-5z" fill="#f3dcb8"/>',
    4: '<path d="M15 21h18a5 5 0 1 1 5 3 5 5 0 1 1-5 4H15a5 5 0 1 1-5-4 5 5 0 1 1 5-3z" fill="#fff4dc" transform="rotate(-30 24 24)"/>',
    5: '<path d="M19 9h10M21 9v11L11 36q-1 3 2 3h22q3 0 2-3L27 20V9" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M17 29h14l5 8H12z" fill="#3a9d6a"/><circle cx="22" cy="33" r="1.8" fill="#fff"/>',
    6: '<path d="M24 15q-7-5-16-3v23q9-2 16 3 7-5 16-3V12q-9-2-16 3z" fill="#fff"/><path d="M24 15v23M12.5 18q4-.5 7.5 1M12.5 24q4-.5 7.5 1M35.5 18q-4-.5-7.5 1M35.5 24q-4-.5-7.5 1" stroke="#2f7d4f" stroke-width="2" fill="none"/>',
    7: '<path d="M10 38C8 20 20 9 39 9c1 19-10 30-26 27z" fill="#d6f0a4"/><path d="M9 40L30 18M18 30v-9M22 26h9" stroke="#4d7a1f" stroke-width="2.5" stroke-linecap="round" fill="none"/>',
    8: '<ellipse cx="19" cy="15" rx="6" ry="8" fill="#fff" transform="rotate(-20 19 15)"/><ellipse cx="29" cy="15" rx="6" ry="8" fill="#fff" transform="rotate(20 29 15)"/><ellipse cx="24" cy="29" rx="14" ry="10" fill="#ffe14d"/><path d="M19 20v18M26 19.500v19M32 21v16" stroke="#3a2a12" stroke-width="3.4"/>',
    9: '<path d="M12 11c2 14 11 20 26 19 1 3 0 5-3 6-16 4-28-8-27-24z" fill="#fff07a" stroke="#6b4a08" stroke-width="2" stroke-linejoin="round"/><path d="M8 11l1-4 4 1-1 4z" fill="#6b4a08"/>',
    10: '<g fill="none" stroke-width="4"><path d="M8 33a16 16 0 0 1 32 0" stroke="#ff7d6b"/><path d="M12 33a12 12 0 0 1 24 0" stroke="#ffe14d"/><path d="M16 33a8 8 0 0 1 16 0" stroke="#7de0a4"/></g><g fill="#fff"><circle cx="10" cy="34" r="4.5"/><circle cx="15" cy="35" r="4"/><circle cx="38" cy="34" r="4.5"/><circle cx="33" cy="35" r="4"/></g>',
    11: '<path d="M24 39C2 24 9 10 17 10q5 0 7 5 2-5 7-5c8 0 15 14-7 29z" fill="#ffd9d2"/>',
    12: '<path d="M29 29l9 9" stroke="#ffe14d" stroke-width="6" stroke-linecap="round"/><circle cx="21" cy="21" r="11" fill="#d8efff" stroke="#fff" stroke-width="4"/>',
    13: '<path d="M29 8a16.5 16.5 0 1 0 11 24A14 14 0 0 1 29 8z" fill="#ffe9a0"/><circle cx="36" cy="14" r="2" fill="#fff"/><circle cx="39" cy="22" r="1.5" fill="#fff"/>',
    14: '<path d="M24 7c8 0 14 13 14 20a14 13 0 0 1-28 0C10 20 16 7 24 7z" fill="#f6ecd0"/><g fill="#d9822b"><circle cx="19" cy="20" r="3"/><circle cx="29" cy="25" r="3.6"/><circle cx="20" cy="31" r="2.6"/><circle cx="26" cy="14" r="2"/></g>',
    16: '<path d="M17 9l7 7 7-7 9 6-4 8-4-2v18H16V21l-4 2-4-8z" fill="#fff"/><path d="M24 16v23" stroke="#a83232" stroke-width="2.5"/><g fill="#a83232"><circle cx="28" cy="23" r="1.5"/><circle cx="28" cy="29" r="1.5"/><circle cx="28" cy="35" r="1.5"/></g>',
    17: '<circle cx="24" cy="24" r="16" fill="#cfe9ff"/><path d="M13 14q8 1 9 7t-6 8l-7 1q-3-9 4-16zM28 9q9 2 11 11l-6 3-5-4zM27 28q7-2 10 2-3 7-9 9-4-6-1-11z" fill="#5aa84f"/>',
    18: '<path d="M19 20l-5-9M24 19V8M29 20l5-9" stroke="#8fd16f" stroke-width="5" stroke-linecap="round"/><path d="M14 19q10-5 20 0l-9 21q-1 2-2 0z" fill="#ffa94d"/><path d="M18 25h7M23 31h6" stroke="#d9762b" stroke-width="2" stroke-linecap="round"/>',
    19: '<path d="M23 21h4q2 10 0 19h-7q4-9 3-19z" fill="#e8cfa0"/><path d="M25 21Q17 8 7 16q9-1 13 6-9-1-11 9 8-7 16-8 6 2 10 9 2-10-5-10 6-6 12-2-6-12-17 1z" fill="#c9f2a5"/>',
    20: '<circle cx="24" cy="24" r="16" fill="#ffe9a0" stroke="#fff" stroke-width="2.5"/><g fill="#6f7d2a"><circle cx="19" cy="19" r="2.7"/><circle cx="29" cy="19" r="2.7"/><circle cx="19" cy="29" r="2.7"/><circle cx="29" cy="29" r="2.7"/></g>',
    21: '<g fill="#fff"><ellipse cx="24" cy="13" rx="5" ry="8" transform="rotate(0 24 24)"/><ellipse cx="24" cy="13" rx="5" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="13" rx="5" ry="8" transform="rotate(120 24 24)"/><ellipse cx="24" cy="13" rx="5" ry="8" transform="rotate(180 24 24)"/><ellipse cx="24" cy="13" rx="5" ry="8" transform="rotate(240 24 24)"/><ellipse cx="24" cy="13" rx="5" ry="8" transform="rotate(300 24 24)"/></g><circle cx="24" cy="24" r="6" fill="#ffd54a"/>',
    22: '<g stroke="#fff" stroke-width="2.5" stroke-linejoin="round"><path d="M9 26h14v14H9z" fill="#ffd54a"/><path d="M25 26h14v14H25z" fill="#9fd8ff"/><path d="M17 10h14v14H17z" fill="#c9f2a5"/></g>',
    23: '<path d="M13 41l17-17" stroke="#e8cfa0" stroke-width="5" stroke-linecap="round"/><path d="M27 21l6-10q3-4 6 0t-1 6l-8 7z" fill="#ffd54a"/><path d="M25 22l5 5" stroke="#fff" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="#9fd8ff"/><circle cx="25" cy="10" r="3" fill="#ff9e80"/><circle cx="37" cy="35" r="4" fill="#c9f2a5"/>',
    24: '<path d="M24 36q-7-5-16-3V18q9-2 16 3 7-5 16-3v15q-9-2-16 3z" fill="#fff"/><path d="M24 21v15" stroke="#3a66b0" stroke-width="2"/><path d="M12 15q12-13 24 0" fill="none" stroke="#ffd54a" stroke-width="3.5" stroke-linecap="round"/><path d="M16 16q8-8 16 0" fill="none" stroke="#ff9e80" stroke-width="3.5" stroke-linecap="round"/>',
    25: '<path d="M24 8a12 12 0 0 1 7 21.7c-1.5 1.2-2 2.3-2 4.3H19c0-2-.5-3.1-2-4.3A12 12 0 0 1 24 8z" fill="#ffe27a" stroke="#fff" stroke-width="2"/><path d="M20 37h8M21 41h6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    26: '<g fill="#fff4dc"><ellipse cx="24" cy="31" rx="10" ry="8"/><ellipse cx="11" cy="22" rx="4" ry="5.5"/><ellipse cx="19" cy="14" rx="4" ry="5.5"/><ellipse cx="29" cy="14" rx="4" ry="5.5"/><ellipse cx="37" cy="22" rx="4" ry="5.5"/></g>',
    15: '<path d="M24 8L7 23h5v16h24V23h5z" fill="#fff4dc"/><path d="M18 39V29a6 6 0 0 1 12 0v10z" fill="#6d4024"/>'
  };
  const STAR = '<path d="M24 8l4.7 10.3 11.3 1.2-8.4 7.6 2.3 11.1L24 32.6l-9.9 5.6 2.3-11.1L8 19.5l11.3-1.2z" fill="#fff"/>';
  const icon = (k) => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="${C[k].c}"/><g transform="translate(3.6 3.6) scale(.85)">${IC[k] || STAR}</g></svg>`;
  const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const svg = (s, l) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${l}">${s}</svg>`;
  const sleepArt = svg(`<rect width="400" height="300" fill="#2d2a6b"/>${many(18, (k) => c(k * 83 % 400, k * 47 % 120, 2, "#fff"))}<path d="M330 40a34 34 0 1 0 26 56a40 40 0 0 1-26-56" fill="#ffe9a8"/><path d="M95 178q30 26 60 0M245 178q30 26 60 0" stroke="#fff3d6" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M178 222q22 18 44 0" stroke="#fff3d6" stroke-width="8" stroke-linecap="round" fill="none"/>${c(82, 215, 17, "#e8788a")}${c(318, 215, 17, "#e8788a")}<g class="z" fill="#ffd23f" font-family="VT323,monospace" font-weight="800"><text x="205" y="125" font-size="30">z</text><text x="228" y="98" font-size="42">z</text><text x="258" y="66" font-size="56">Z</text></g>`, "The television is fast asleep");
  const KEY = "kids-tv-2", SITE = !SIM && /^https?:$/.test(location.protocol), Q = location.search;
  /* three faces of one page: the ordinary page, the big TV, and the tablet remote */
  const REM = SITE && /[?&]remote\b/.test(Q), TV = SITE && !REM && (/[?&]tv\b/.test(Q) || /Tizen|Web0S|WebOS|SmartTV|SMART-TV|HbbTV|BRAVIA|GoogleTV|Android ?TV|VIDAA|CrKey|\bAFT/i.test(navigator.userAgent));
  let net = null, linked = false, splash = TV, errT = "", run1 = false, rq = 0, heard = 0, lost = 0;
  let S = { m: "off", ch: 5, at: {}, bud: 0, tot: 0, fin: true, join: false, pin: "", vol: 70, paused: false, hide: {}, hid: {}, gone: {}, lim: 0, bt: "", wk: "06:00", calm: true, day: "", used: 0, xtra: 0, pass: 0, chk: 0, chkn: 0, mem: {}, seen: {}, lw: {}, fav: {}, fvt: {}, ages: [], own: [], ok: 0, rem: !PUB, cc: 0 };
  try {
    if (REM) throw 0;
    const v = JSON.parse(localStorage.getItem(KEY) || "null"), o = v ? null : JSON.parse(localStorage.getItem("kids-tv-1") || "null");
    if (v) Object.assign(S, v);
    else if (o) {
      S.pin = o.pin || "";
      S.join = !!o.join;
      if (o.m === "asleep") S.m = "asleep";
      S.at[5] = { i: o.i | 0, p: 0 };
    }
  } catch (e) {
  }
  if (S.lay !== 2) {
    if (!REM) {
      const w = S.at[14];
      delete S.at[14];
      delete S.at[8];
      if (w) S.at[8] = w;
      if (S.ch === 8) S.ch = 5;
      if (S.ch === 14) S.ch = 8;
    }
    S.lay = 2;
  }
  /* shows that parents add themselves: kept on this device as channels 30 to 59 */
  const tidy = (o) => {
    if (!o || typeof o !== "object") return null;
    const n = String(o.n || "").replace(/\s+/g, " ").trim().slice(0, 60), ag = (v) => Math.max(2, Math.min(9, v | 0)), a = o.a || [3, 6], seen = {}, e = [];
    (Array.isArray(o.e) ? o.e : []).forEach((x) => {
      if (!Array.isArray(x) || !/^[\w-]{11}$/.test(x[2]) || seen[x[2]] || e.length >= 200) return;
      seen[x[2]] = 1;
      e.push([String(x[0] || "").slice(0, 120) || "Story " + (e.length + 1), x[1] > 0 ? +x[1] : 1500, x[2], x[3] === -1 ? -1 : 0]);
    });
    return n && e.length ? { id: o.id | 0, own: 1, n, c: /^#[0-9a-f]{6}$/i.test(o.c) ? o.c : "#5a6b7a", a: [ag(Math.min(a[0], a[1])), ag(Math.max(a[0], a[1]))], calm: o.calm ? 1 : 0, wide: o.wide ? 1 : 0, e } : null;
  };
  const own = () => {
    K.forEach((k) => {
      if (C[k].own) delete C[k];
    });
    S.own = (Array.isArray(S.own) ? S.own : []).map(tidy).filter((o) => o && o.id >= 30 && o.id < 60 && !C[o.id] && (C[o.id] = o));
    K.length = 0;
    Object.keys(C).map(Number).sort((a, b) => a - b).forEach((k) => {
      K.push(k);
      const a = S.at[k] || {};
      S.at[k] = { i: C[k].e[a.i] ? a.i : 0, p: a.p > 0 && C[k].e[a.i] ? a.p : 0 };
    });
    if (!C[S.ch]) S.ch = C[5] ? 5 : K[0];
  };
  const ownSig = () => {
    let h = 0;
    const s = S.own.map((o) => o.id + o.n + o.c + o.a + o.calm + o.wide + o.e.map((e) => e[0] + e[2]).join()).join();
    for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) | 0;
    return S.own.length + "." + h;
  };
  own();
  for (const k of K) {
    const a = S.at[k] || {};
    S.at[k] = { i: C[k].e[a.i] ? a.i : 0, p: a.p > 0 ? a.p : 0 };
  }
  if (S.m === "on" || S.m === "ask") S.m = "off";
  const save = () => {
    if (!REM) try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
    }
  };
  for (const o of ["hide", "hid", "gone", "mem", "seen", "lw", "fav", "fvt"]) if (!S[o] || typeof S[o] !== "object") S[o] = {};
  if (!Array.isArray(S.ages)) S.ages = [];
  /* age ranges are a guide; a show is highlighted when no other show suits more of the ages the parent ticked */
  const span = (k) => C[k].a[0] + "\u2013" + C[k].a[1], good = (k) => S.ages.filter((a) => a >= C[k].a[0] && a <= C[k].a[1]);
  const best = (k) => {
    const n = good(k).length;
    return n > 0 && !K.some((x) => good(x).length > n);
  };
  const who = (a) => (a.length > 1 ? "ages " : "age ") + a.join(", ").replace(/, (\d+)$/, " and $1");
  const A = () => S.at[S.ch], L = (k = S.ch) => C[k].e;
  /* an episode is its video plus where it starts, since some are cut from longer videos */
  const off = (e) => SIM ? 0 : e[4] || 0, cut = (e) => e.length > 4, kid = (e) => e[2] + (cut(e) ? "@" + e[4] : "");
  const can = (k, i) => {
    const x = kid(L(k)[i]);
    return !S.hid[x] && !S.gone[x];
  };
  const step = (k, i, d) => {
    const n = L(k).length;
    for (let g = 0; g < n; g++) {
      if (can(k, i)) {
        if (d-- <= 0) return i;
      }
      i = (i + 1) % n;
    }
    return i;
  };
  const nx = (d = 0, k = S.ch) => {
    let i = step(k, S.at[k].i, 0);
    for (; d > 0; d--) i = step(k, (i + 1) % L(k).length, 0);
    return i;
  };
  /* memory: where each story was left, which were seen to the end, and the last one finished in each show */
  const part = (p, e) => p > 20 && p < e[1] - 20 ? p : 0;
  const recall = (k, i) => part(S.mem[kid(L(k)[i])] || 0, L(k)[i]);
  const note = () => {
    const e = L()[A().i], x = kid(e);
    if (part(A().p, e)) S.mem[x] = Math.floor(A().p);
  };
  const ep = (d = 0, k = S.ch) => L(k)[nx(d, k)];
  /* family rules: daily limit, bedtime, calm shows before bed */
  const hm = (t) => {
    const a = String(t).split(":");
    return a[0] * 60 + +a[1];
  }, mins = () => {
    const d = /* @__PURE__ */ new Date();
    return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  };
  const today = () => {
    const d = new Date(Date.now() - 144e5);
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  };
  const roll = () => {
    if (!REM && S.day !== today()) {
      S.day = today();
      S.used = 0;
      S.xtra = 0;
    }
  };
  const toBed = () => {
    if (!S.bt) return Infinity;
    const b = hm(S.bt), w = hm(S.wk), m = mins(), shut = b > w ? m >= b || m < w : m >= b && m < w;
    return shut ? 0 : (b - m + 1440) % 1440 * 60;
  };
  const late = () => {
    if (toBed() > 0) return -1;
    const a = (mins() - hm(S.bt) + 1440) % 1440 * 60, p = (Date.now() - S.pass) / 1e3;
    return p < 0 ? -1 : Math.min(a, p);
  };
  const dayLeft = () => S.lim ? Math.max(0, S.lim * 60 + S.xtra - S.used) : Infinity;
  const allow = () => {
    const p = Math.max(0, (S.pass - Date.now()) / 1e3);
    return Math.min(dayLeft(), Math.max(toBed(), p));
  };
  const calmTime = () => S.calm && !!S.bt && toBed() < 3600;
  const has = (k) => L(k).some((_, i) => can(k, i)), on1 = (k) => !S.hide[k] && has(k);
  const vis = (k) => on1(k) && (!calmTime() || !!C[k].calm || !K.some((x) => C[x].calm && on1(x)));
  const KV = () => K.filter(vis);
  const spend = (d) => {
    S.bud -= d;
    roll();
    S.used += d;
  };
  let pl = null, ready = false, run = 0, bad = 0, apiP = null, last = 0, lastT = 0, shown = "", view = "", goal = "", snow = false, snowT = 0, tries = 0, lockT = 0, idle = 0, msg = "", msgT = 0, again = 0, failT = 0;
  const wide = matchMedia("(min-width:1100px)");
  let guide = innerWidth >= 1500, filt = "";
  try {
    const g = localStorage.getItem("kids-tv-guide");
    if (g) guide = g === "1";
  } catch (_) {
  }
  guide = guide && wide.matches && !TV && !REM;
  const keepG = () => {
    if (wide.matches) try {
      localStorage.setItem("kids-tv-guide", guide ? "1" : "0");
    } catch (_) {
    }
  };
  const fake = () => {
    let t0 = now(), b = A().p;
    const pic2 = () => {
      $("screen").innerHTML = svg(art[S.ch === 5 ? ep()[3] : (A().i * 3 + S.ch) % 7], "Stand-in picture for " + ep()[0]);
    };
    pic2();
    const o = { getCurrentTime: () => Math.min(ep()[1], b + now() - t0), load() {
      b = A().p;
      t0 = now();
      pic2();
    }, seekTo(s) {
      b = s;
      t0 = now();
    }, setVolume() {
    }, destroy() {
      clearInterval(h);
    } }, h = setInterval(() => {
      if (o.getCurrentTime() >= ep()[1]) ended2();
    }, 250);
    return o;
  };
  const api = () => apiP || (apiP = new Promise((ok, no) => {
    if (window.YT && window.YT.Player) return ok();
    const bad2 = () => {
      clearTimeout(t);
      apiP = null;
      no(new Error("blocked"));
    }, t = setTimeout(bad2, 15e3);
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(t);
      ok();
    };
    const x = document.createElement("script");
    x.src = "https://www.youtube.com/iframe_api";
    x.onerror = bad2;
    document.head.appendChild(x);
  }));
  let loadT = 0, doneT = 0, pend = [];
  /* while an ad runs YouTube reports the ad's clock and the state -1: that is not the show's time */
  const ad = () => {
    try {
      return pl.getPlayerState() === -1;
    } catch (e) {
      return false;
    }
  };
  const cur = () => {
    try {
      if (pl && ready && !ad()) {
        const t = pl.getCurrentTime() - off(ep());
        if (t > 0 && !(now() - loadT < 8 && Math.abs(t - A().p) > 30)) return t;
      }
    } catch (e) {
    }
    return A().p;
  };
  const mark = () => {
    last = A().p;
    lastT = now();
  };
  const kill = () => {
    if (pl && ready) A().p = cur();
    run++;
    try {
      pl == null ? void 0 : pl.destroy();
    } catch (e) {
    }
    pl = null;
    ready = held = false;
    ccs = "";
  };
  /* a pause keeps the same player waiting out of sight, so carrying on is instant and does not fetch the video (and an ad) again */
  let held = false, ccs = "";
  const hold = () => {
    const f = $("screen").querySelector("iframe");
    if (held) return true;
    if (SIM || !f || !pl || !ready || !pl.pauseVideo || S.m !== "on") return false;
    try {
      pl.pauseVideo();
    } catch (e) {
      return false;
    }
    f.classList.add("held");
    return held = true;
  };
  const unhold = () => {
    const f = $("screen").querySelector("iframe");
    if (!held || !f || !pl) return false;
    held = false;
    [...$("screen").children].forEach((x) => {
      if (x !== f) x.remove();
    });
    f.classList.remove("held");
    mark();
    const me = run;
    try {
      pl.playVideo();
    } catch (e) {
      return false;
    }
    setTimeout(() => {
      var _a;
      if (me === run && !held && shown.startsWith("tv") && [2, 5].includes((_a = pl == null ? void 0 : pl.getPlayerState) == null ? void 0 : _a.call(pl))) play2();
    }, 6e3);
    return true;
  };
  /* subtitles: YouTube's own, in English (or the video's language for a family's own show) */
  const subs = () => {
    if (SIM || !pl || !ready) return;
    try {
      if (S.cc) {
        pl.loadModule("captions");
        const t = pl.getOption("captions", "track");
        pl.setOption("captions", "track", { languageCode: S.ch < 30 ? "en" : t && t.languageCode || "en" });
      } else {
        pl.setOption("captions", "track", {});
        pl.unloadModule("captions");
      }
    } catch (e) {
    }
  };
  const say = (t, retry) => {
    kill();
    $("screen").innerHTML = '<div class="off"><p></p></div>';
    $("screen").querySelector("p").textContent = t;
    if (retry) {
      const b = document.createElement("button");
      b.className = "k";
      b.textContent = "Try again";
      b.dataset.a = "retry";
      $("screen").firstChild.appendChild(b);
    }
  };
  let inFrame = false;
  try {
    inFrame = window.top !== window.self;
  } catch (_) {
    inFrame = true;
  }
  const load = () => {
    A().i = nx();
    mark();
    loadT = now();
    SIM ? pl.load() : pl.loadVideoById({ videoId: ep()[2], startSeconds: Math.floor(off(ep()) + A().p) });
  };
  /* watch time: only seconds of video that really played */
  const fits = (s) => S.m !== "on" && !(S.m === "off" && S.bud > 0) || S.bud >= 0.75 * Math.min(s, S.tot);
  const tell = (t) => {
    msg = t;
    msgT = now() + 4;
    draw2();
  };
  const mmss = (s) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const first = (t) => t.split(" / ")[0], rest = (t) => t.split(" / ").slice(1).join(", ");
  const okS = (v) => {
    let s = -A().p;
    for (let k = 0; k < v; k++) s += ep(k)[1];
    return s <= allow() + 300;
  };
  const osd = {
    ask: () => `<div class="osd"><h2>How long shall we watch?</h2><div class="g"><button data-s="1"${okS(1) ? "" : " disabled"}>1 story</button><button data-s="2"${okS(2) ? "" : " disabled"}>2 stories</button><button data-t="15">${Math.min(15, Math.floor(allow() / 60))} minutes</button><button data-t="30"${allow() > 960 ? "" : " disabled"}>${allow() > 960 ? Math.min(30, Math.floor(allow() / 60)) : 30} minutes</button><label class="w"><input type="checkbox" id="fin"${S.fin ? " checked" : ""}>With minutes, let the last story finish</label></div></div>`,
    stop: () => `<div class="osd"><h2>${toBed() < 300 ? "It is bedtime" : "That is all for today"}</h2><p>${toBed() < 300 ? "The TV will be back in the morning." : "More stories tomorrow."}</p><button data-a="gate">Grown-ups</button></div>`,
    start: () => `<div class="osd"><h2>Welcome</h2><p>Press OK to start the TV</p><button class="go" data-a="go">Start</button></div>`,
    pair: () => PUB && !S.rem ? `<div class="osd"><h2>${S.bud > 0 ? "Paused for now" : "Ready to watch"}</h2><button class="go" data-a="pow">Turn on</button><button data-a="gate">Grown-ups</button></div>` : `<div class="osd pair"><div class="qr">${qr2()}</div><div><h2>${S.bud > 0 ? "Paused for now" : "Ready to watch"}</h2><p>Scan this with the tablet camera to get the remote.</p><p>Or open<br><b>${esc(location.host + location.pathname.replace(/index\.html$|\/$/, ""))}/?remote</b><br>and type <b>${nice(code)}</b></p><button data-a="pow">Turn on here</button></div></div>`,
    key: () => `<form class="osd"><h2>Connect to the TV</h2><p>Type the code shown on the TV screen.</p><input class="f txt" id="rc" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="TV code" aria-describedby="err"><p class="err" id="err" aria-live="polite"></p><button class="go">Connect</button></form>`,
    agree: () => `<div class="osd"><h2>Grown-ups first</h2><p>This free app plays shows from YouTube for children. It has no accounts or ads of its own, and remembers settings only on this device.</p><p class="warn"><b>About ads:</b> YouTube may show ads before or during a story, and they are not always made for children. We cannot block or choose them. Stay close when a story starts, and press Skip when it appears.</p><p>By choosing Agree, you accept the <a target="_blank" rel="noopener" href="terms.html">terms and privacy page</a> and the <a target="_blank" rel="noopener" href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>.</p><div class="g"><button class="go" data-a="agree">Agree</button><button data-a="back">Not now</button></div></div>`,
    find: () => `<div class="osd"><h2>Looking for the TV</h2><p>Open the TV page on the TV. This connects by itself.</p>${PUB ? "<p>On the TV, the tablet remote must be switched on in Grown-ups.</p>" : ""}<button data-a="newcode">Type a different code</button></div>`,
    wait: () => `<div class="osd"><h2>Almost there</h2><p>Press OK once on the TV's own remote to start it.</p></div>`,
    roff: () => `<div class="osd"><h2>The TV is off</h2><button class="go" data-a="pow">Turn on</button></div>`,
    now: () => `<div class="osd"><p>Channel ${S.ch}</p><h2>${esc(C[S.ch].n)}</h2><p>${esc(first(ep()[0]))}</p></div>`,
    pause: () => `<div class="osd"><h2>Paused</h2><p>${esc(first(ep()[0]))}</p><button class="go" data-a="play">Play</button>${TV ? `<button data-a="cc">Subtitles: ${S.cc ? "on" : "off"}</button><button data-a="gate">Grown-ups</button>` : ""}</div>`,
    code: () => `<form class="osd"><h2>${S.pin ? "Grown-ups: enter your code" : "Grown-ups: choose a 4-digit code"}</h2>${S.pin ? "" : "<p>You will need it to wake the TV or add time.</p>"}<input class="f" id="pin" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="4-digit code" aria-describedby="err"><p class="err" id="err" aria-live="polite"></p><div class="g"><button class="go">OK</button><button type="button" data-a="back">Cancel</button></div></form>`,
    parent: () => `<div class="osd"><h2>Parent menu</h2><div class="g">${TV ? (PUB && !S.rem ? '<p class="w">To choose shows, a daily limit and bedtime, switch on the tablet remote.</p>' : '<p class="w">Shows, daily limit and bedtime: use the tablet.</p>') + (PUB ? `<button class="w" data-a="rem">${S.rem ? "Switch off the tablet remote" : "Switch on the tablet remote"}</button>` : "") : '<button class="go w" data-a="rules">Define desired shows, limits and bedtime</button>'}${S.m !== "on" && allow() < 1800 ? '<button class="w" data-a="x30">Allow 30 more minutes</button>' : S.m === "asleep" ? '<button class="go w" data-a="wake">Wake the TV</button>' : S.bud > 0 ? '<button data-a="s1">Add 1 story</button><button data-a="m15">Add 15 minutes</button><button data-a="new">Choose a new time</button><button data-a="bed">Go to sleep now</button>' : ""}<label><input type="radio" name="jo" value=""${S.join ? "" : " checked"}>Start stories at the beginning</label><label><input type="radio" name="jo" value="1"${S.join ? " checked" : ""}>Join in progress</label><p class="w"><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${ep()[2]}">Open this story on YouTube</a></p><button class="go w" data-a="back">Done</button></div></div>`
  };
  /* every button ends up here; the remote sends the same names to the TV */
  const LIM = [0, 30, 45, 60, 90, 120, 180], half = (a, b) => {
    const o = [];
    for (let m = a; m <= b; m += 30) o.push(String(Math.floor(m / 60)).padStart(2, "0") + ":" + (m % 60 ? "30" : "00"));
    return o;
  }, BED = half(1020, 1320), WAKE = half(300, 600);
  const stay = (s = 300) => {
    clearTimeout(idle);
    idle = setTimeout(() => {
      if (view === "parent") {
        view = "";
        draw2();
      }
    }, s * 1e3);
  };
  const DO = {
    pow() {
      if (S.m === "asleep") return;
      if (PUB && !S.ok) {
        view = "agree";
        return draw2();
      }
      if (S.m !== "off") {
        meter2();
        kill();
        S.m = "off";
        view = "";
        save();
        return draw2();
      }
      if (!S.pin) {
        goal = "ask";
        view = "code";
        return draw2();
      }
      S.paused = false;
      if (S.bud > 0) S.bud = Math.min(S.bud, Math.max(0, allow()));
      S.m = S.bud > 60 ? "on" : "ask";
      if (S.m === "ask") S.bud = 0;
      save();
      draw2();
    },
    pause() {
      if (S.m !== "on" || view) return;
      meter2();
      S.paused = !S.paused;
      save();
      draw2();
    },
    hop(d) {
      const V = KV(), n = V.length;
      if (n) tune2(V[(V.indexOf(S.ch) + (d > 0 ? 1 : -1) + n) % n]);
    },
    tune(k) {
      if (C[k]) {
        tune2(+k);
        draw2();
      }
    },
    /* parent page: every change needs the code first */
    rule(n, v) {
      if (view !== "parent") return;
      stay();
      if (n === "lim" && LIM.includes(v)) S.lim = v;
      else if (n === "bt" && (v === "" || BED.includes(v))) S.bt = v;
      else if (n === "wk" && WAKE.includes(v)) S.wk = v;
      else if (n === "calm") S.calm = !!v;
      else return;
      S.pass = 0;
      save();
      draw2();
    },
    hide(k, i, v) {
      if (view !== "parent" || !C[k]) return;
      stay();
      if (i === -1) {
        if (v) S.hide[k] = 1;
        else delete S.hide[k];
        if (!K.some(on1)) delete S.hide[k];
      } else if (L(k)[i]) {
        const x = kid(L(k)[i]);
        if (v) S.hid[x] = 1;
        else delete S.hid[x];
        if (!has(k) || !K.some(on1)) delete S.hid[x];
      }
      if (S.m === "on" && (S.hide[S.ch] || !can(S.ch, A().i))) {
        meter2();
        const c2 = S.ch, z = !S.hide[c2];
        kill();
        if (z) S.at[c2] = { i: nx(), p: 0 };
        shown = "";
      }
      save();
      draw2();
    },
    all(k) {
      if (view !== "parent" || !C[k]) return;
      stay();
      L(k).forEach((e) => delete S.hid[kid(e)]);
      save();
      draw2();
    },
    check() {
      if (view !== "parent") return;
      stay();
      check2();
    },
    stay() {
      if (view === "parent") stay();
    },
    own(o) {
      if (view !== "parent") return;
      stay();
      o = tidy(o);
      if (!o) return;
      const at = S.own.findIndex((x) => x.id === o.id);
      if (at < 0) {
        let k = 30;
        while (C[k]) k++;
        if (k > 59) return tell("Remove a show first: 30 is the most");
        o.id = k;
        o.c = ["#2b7a8a", "#8a4f7d", "#a0632b", "#4a6fa5", "#5f7a2f", "#b04a4a"][k % 6];
      } else {
        o.c = S.own[at].c;
        const old = {};
        S.own[at].e.forEach((e) => old[e[2]] = e);
        o.e.forEach((e) => {
          const x = old[e[2]];
          if (x) {
            e[1] = x[1];
            e[3] = x[3];
          }
        });
      }
      const was = S.own.slice();
      if (at < 0) S.own.push(o);
      else S.own[at] = o;
      if (new TextEncoder().encode(JSON.stringify(S.own)).length > 5e4) {
        S.own = was;
        return tell("Too many stories. Make the list shorter");
      }
      if (S.ch === o.id && S.m === "on") {
        meter2();
        kill();
        shown = "";
      }
      own();
      sk = ck = ok2 = "";
      save();
      draw2();
    },
    unown(k) {
      if (view !== "parent" || !C[k] || !C[k].own) return;
      stay();
      if (S.ch === k) {
        meter2();
        kill();
        shown = "";
      }
      S.own = S.own.filter((o) => o.id !== k);
      [S.at, S.hide, S.fav, S.lw].forEach((m) => delete m[k]);
      delete C[k];
      K.splice(K.indexOf(k), 1);
      own();
      sk = ck = ok2 = "";
      save();
      draw2();
    },
    tape(i, k, re) {
      i = i | 0;
      k = k || S.ch;
      if (C[k] && C[k].e[i]) tape2(i, +k, !!re);
    },
    /* stars: i is -1 for the whole show, otherwise one tape */
    fav(k, i) {
      if (!C[k]) return;
      const m = i < 0 ? S.fav : S.fvt, x = i < 0 ? k : L(k)[i] && kid(L(k)[i]);
      if (!x) return;
      if (m[x]) delete m[x];
      else m[x] = 1;
      save();
      draw2();
    },
    age(a, v) {
      if (view !== "parent" || !(a >= 2 && a <= 9)) return;
      stay();
      S.ages = S.ages.filter((x) => x !== a);
      if (v) S.ages.push(a);
      S.ages.sort((x, y) => x - y);
      save();
      draw2();
    },
    forget() {
      if (view !== "parent") return;
      stay();
      S.mem = {};
      S.seen = {};
      S.lw = {};
      K.forEach((k) => {
        if (!(k === S.ch && S.m === "on")) S.at[k] = { i: 0, p: 0 };
      });
      save();
      draw2();
    },
    vol(d) {
      S.vol = Math.max(0, Math.min(100, S.vol + (d > 0 ? 10 : -10)));
      try {
        pl && pl.setVolume(S.vol);
      } catch (_) {
      }
      save();
      tell("Volume " + S.vol / 10);
    },
    cc(v) {
      S.cc = v === void 0 ? +!S.cc : +!!v;
      save();
      subs();
      ccs = pl && ready ? ep()[2] : "";
      const b = $("screen").querySelector("[data-a=cc]");
      if (b) b.textContent = "Subtitles: " + (S.cc ? "on" : "off");
      tell("Subtitles " + (S.cc ? "on" : "off"));
    },
    gate() {
      if (PUB && !S.ok) {
        view = "agree";
        return draw2();
      }
      goal = "parent";
      errT = "";
      view = "code";
      draw2();
    },
    begin(kind, v) {
      if (S.m === "ask" && !view && allow() >= 300 && (kind === "s" ? (v === 1 || v === 2) && okS(v) : kind === "m" && (v === 15 || v === 30))) start2(kind, v);
    },
    fin(v) {
      if (S.m === "ask") {
        S.fin = !!v;
        save();
      }
    },
    join(v) {
      if (view === "parent") {
        S.join = !!v;
        save();
      }
    },
    code(v) {
      if (view !== "code") return;
      v = String(v);
      const er = (t) => {
        errT = t;
        draw2();
      };
      if (now() < lockT) return er("Too many tries. Wait a minute.");
      if (!/^\d{4}$/.test(v)) return er("Enter 4 digits.");
      if (!S.pin) S.pin = v;
      else if (v !== S.pin) {
        if (++tries >= 5) {
          tries = 0;
          lockT = now() + 60;
          return er("Too many tries. Wait a minute.");
        }
        return er("That code is not right.");
      }
      tries = 0;
      errT = "";
      if (goal === "ask") {
        S.m = "ask";
        view = "";
      } else {
        view = "parent";
        stay(90);
      }
      save();
      draw2();
    },
    do(a) {
      if (a === "agree") {
        if (view !== "agree") return;
        S.ok = 1;
        view = "";
        save();
        return DO.pow();
      }
      if (a === "play") {
        S.paused = false;
      } else if (a === "back") {
        view = "";
        errT = "";
      } else if (view !== "parent") return;
      else if (a === "rem") {
        if (!TV) return;
        S.rem = !S.rem;
        view = "";
        if (S.rem) {
          if (!net) link2();
        } else if (net) {
          const n = net;
          net = null;
          setTimeout(() => n.stop(), 300);
        }
        S.m = S.m === "on" ? "on" : S.m;
        shown = "";
        save();
        if (S.m === "on") {
          DO.pow();
        }
        return draw2();
      } else if (a === "wake" || a === "new") {
        S.m = "ask";
        S.bud = 0;
        view = "";
      } else if (a === "s1") {
        const s = ep(1)[1];
        S.bud += s;
        S.tot += s;
        S.xtra += s;
        S.pass = Math.max(S.pass, Date.now() + S.bud * 1e3 + 6e5);
        view = "";
      } else if (a === "m15") {
        S.bud = Math.max(0, S.bud) + 900;
        S.tot += 900;
        S.xtra += 900;
        S.pass = Math.max(S.pass, Date.now() + S.bud * 1e3 + 6e5);
        view = "";
      } else if (a === "x30") {
        const need = 1800 - dayLeft();
        if (need > 0) S.xtra += need;
        S.pass = Date.now() + 18e5;
        S.m = "ask";
        S.bud = 0;
        view = "";
      } else if (a === "bed") return bed2();
      save();
      draw2();
    }
  };
  const act = (c2, ...a) => {
    if (!REM) return DO[c2](...a);
    if (net) {
      net.send({ c: c2, a, n: lost, q: ++rq, id: net.id });
      buzz();
    }
  };
  const buzz = () => {
    try {
      navigator.vibrate && navigator.vibrate(15);
    } catch (_) {
    }
  };
  $("screen").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.s) return act("begin", "s", +d.s);
    if (d.t) return act("begin", "m", +d.t);
    if (d.a === "go") {
      splash = false;
      try {
        const f = document.documentElement.requestFullscreen;
        f && f.call(document.documentElement).catch(() => {
        });
      } catch (_) {
      }
      return draw2();
    }
    if (d.a === "retry") return play2();
    if (d.a === "gate") return act("gate");
    if (d.a === "cc") return act("cc");
    if (d.a === "rules") {
      panel = true;
      act("stay");
      draw2();
      const x = $("px");
      if (x) x.focus();
      return;
    }
    if (d.a === "newcode") {
      code = "";
      linked = false;
      if (net) net.stop();
      net = null;
      return draw2();
    }
    if (d.a === "pow") return act("pow");
    if (d.a) act("do", d.a);
  };
  $("screen").onchange = (e) => {
    if (e.target.id === "fin") act("fin", e.target.checked);
    if (e.target.name === "jo") act("join", !!e.target.value);
  };
  $("screen").addEventListener("submit", (e) => {
    e.preventDefault();
    if ($("rc")) {
      const v2 = clean($("rc").value);
      if (v2.length !== 10) {
        $("err").textContent = "The code has 10 letters and numbers.";
        return;
      }
      return join(v2);
    }
    const v = $("pin").value.trim();
    $("pin").value = "";
    act("code", v);
  });
  $("pow").onclick = () => act("pow");
  $("pause").onclick = () => act("pause");
  $("up").onclick = () => act("hop", 1);
  $("dn").onclick = () => act("hop", -1);
  $("vu").onclick = () => act("vol", 1);
  $("vd").onclick = () => act("vol", -1);
  $("bigb").onclick = () => {
    const b = document.body.classList.toggle("big");
    $("bigb").setAttribute("aria-pressed", b);
    $("bigb").textContent = b ? "Smaller" : "Bigger";
    if (b) {
      guide = false;
      scrollTo(0, 0);
    }
    draw2();
  };
  $("gb").onclick = () => {
    guide = !guide;
    keepG();
    draw2();
  };
  $("gx").onclick = () => {
    guide = false;
    keepG();
    draw2();
  };
  wide.onchange = () => {
    guide = false;
    draw2();
  };
  $("tb").onclick = () => $("shelf").scrollIntoView({ behavior: "smooth" });
  $("gate").onclick = () => act("gate");
  $("ccb").onclick = () => act("cc");
  const favs = (b) => {
    const a = b.dataset.f.split(",");
    act("fav", +a[0], +a[1]);
  };
  $("sm").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.o) {
      onlyF = !onlyF;
      return draw2();
    }
    favs(b);
  };
  $("rt").onclick = (e) => {
    const b = e.target.closest("button");
    if (b && !(+b.dataset.r === nx() && S.m === "on")) act("tape", +b.dataset.r, S.ch);
  };
  $("rows").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.f) return favs(b);
    if (b.dataset.l !== void 0) {
      const f = b.dataset.l;
      filt = !f ? "" : filt.includes(f) ? filt.replace(f, "") : filt + f;
      return draw2();
    }
    if (!wide.matches) guide = false;
    act("tune", +b.dataset.k);
    draw2();
  };
  $("tapes").onclick = (e) => {
    const b = e.target.closest("button");
    if (b && b.dataset.f) return favs(b);
    if (b) {
      act("tape", +b.dataset.i, S.ch, b.dataset.c === "re");
      if (REM) scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  if ($("skip")) $("skip").onclick = () => {
    const go = left2() > 125 ? 121 : 4, s = ep()[1] - go;
    S.bud = 1;
    pl.seekTo(s);
    A().p = last = s;
    lastT = now();
    draw2();
  };
  let sk = "", rk = "", ok2 = "", panel = false, pop = 0;
  const allowSig = () => {
    const a = allow();
    return [okS(1), okS(2), a < 900 ? Math.floor(a / 60) : "", a > 960, S.ch].join();
  };
  const star = (k, i, n) => {
    const y = i < 0 ? S.fav[k] : S.fvt[kid(L(k)[i])];
    return `<button class="st" data-f="${k},${i}" aria-pressed="${!!y}" aria-label="Favorite: ${esc(n).replace(/"/g, "&quot;")}">${y ? "\u2605" : "\u2606"}</button>`;
  };
  /* the cassette shelf next to the TV: every tape of this show, with the one that is in the TV pulled out */
  let ck = "", cp = "";
  const pic = (k, e) => `<span class="pic">${icon(k)}${SITE && (!PUB || S.ok || REM) ? `<img alt="" loading="lazy" src="https://i.ytimg.com/vi/${e[2]}/mqdefault.jpg" onerror="this.remove()">` : ""}</span>`;
  addEventListener("resize", () => {
    if (!REM) spot2(true);
  });
  const GUIDE = "<p>You can add any show that YouTube allows to play on other websites. It becomes a channel of its own, with its own tapes, favorites and memory. The first one takes about five minutes.</p>\n<h3>1. Find the show's official channel</h3>\n<p>Search for the show on YouTube, then look at who uploaded it.</p>\n<ul><li><b>Good signs:</b> the channel has the name of the show, its studio or its TV network, and the studio's own website links to it.</li>\n<li><b>Warning signs:</b> a person's name, a mirrored or shrunken picture, strange voices, or titles such as \u201Call episodes HD free\u201D. These are usually copies made without permission. They often disappear, and nobody has checked them.</li></ul>\n<h3>2. Watch a little first</h3>\n<p>Watch the start, the middle and the end of one story. Ask yourself:</p>\n<ul><li>Is it slow and quiet enough for my child?</li><li>Is there anything frightening, unkind or trying to sell something?</li><li>Is it a whole story, and not a short clip or a mix of many?</li></ul>\n<h3>3. Copy the link</h3>\n<ul><li><b>One story:</b> open the video, press <b>Share</b>, then <b>Copy link</b>.</li>\n<li><b>Many stories:</b> open the show's playlist and copy its address. A playlist link has <b>list=</b> in it.</li></ul>\n<h3>4. Add it to the TV</h3>\n<ol><li>Open <b>Grown-ups</b> and type your code.</li>\n<li>Choose <b>Define desired shows, limits and bedtime</b>, go down to <b>Your own shows</b>, and press <b>Add a show</b>.</li>\n<li>Write the name and choose the ages. Tick <b>Extra calm show</b> only for quiet shows, because they can play in the last hour before bedtime. Tick <b>Older show with a square picture</b> if the video has black bars at its sides.</li>\n<li>For a playlist, paste the link under <b>Playlist link</b> and press <b>Get the stories</b>. For single videos, paste one link on each line under <b>Stories</b>.</li>\n<li>Press <b>Save this show</b>. Your show is now in the channel guide.</li></ol>\n<p>You can name a story by writing the name and a line before its link, like this:</p>\n<p><code>The Lost Kite | https://youtu.be/...</code></p>\n<p>A story without a name is called \u201CStory 1\u201D, and gets its real name the first time it plays.</p>\n<h3>5. Test it</h3>\n<p>Play one story before your child does. If it does not start, its owner probably does not allow it on other websites, or it is blocked in your country. The TV cannot change that, so choose another video.</p>\n<h3>Change, share or remove a show</h3>\n<ul><li><b>Change</b> lets you add or delete stories. <b>Remove</b> takes the show off the TV.</li>\n<li><b>Copy to share</b> copies the whole show as text. Send it to another family, and they paste it into their <b>Stories</b> box.</li></ul>\n<h3>Good to know</h3>\n<ul><li>Shows you add are saved only on the device where the TV plays. Add them there, or with the tablet remote connected to it.</li>\n<li>You can add up to 30 shows, with up to 200 stories in each.</li>\n<li>Only YouTube works. Netflix, Disney+ and files on your computer cannot be added.</li>\n<li>YouTube may show ads in these videos too.</li>\n<li>Nobody checks the shows you add, so the choice is yours. Please use only official channels, because the shows belong to their owners.</li></ul>\n";
  let sure = false, onlyF = false, mk = null, gd = false, gt = 0, copied = 0, del = 0, lp = null;
  /* the "add a show" form. A show can also be pasted as text, which is how families share them */
  const ageOpt = (v) => [2, 3, 4, 5, 6, 7, 8, 9].map((a) => `<option${a === v ? " selected" : ""}>${a}</option>`).join("");
  const asText = (o) => `Show: ${o.n}
Ages: ${o.a[0]}-${o.a[1]}
Calm: ${o.calm ? "yes" : "no"}
Picture: ${o.wide ? "wide" : "square"}
` + o.e.map((e) => (/^Story \d+$/.test(e[0]) ? "" : e[0] + " | ") + "https://youtu.be/" + e[2]).join("\n");
  const form = () => {
    const o = mk;
    return `<header><h2>${o.id ? "Change this show" : "Add a show"}</h2><button class="k" data-p="ox">Cancel</button></header><form id="of">
<section><div class="flds"><label><span>Name of the show</span><input id="on" maxlength="60" autocomplete="off" value="${esc(o.n).replace(/"/g, "&quot;")}"></label><label><span>Best from age</span><select id="oa">${ageOpt(o.a[0])}</select></label><label><span>Up to age</span><select id="ob">${ageOpt(o.a[1])}</select></label></div>
<label class="sw"><input type="checkbox" id="ocalm"${o.calm ? " checked" : ""}><span>Extra calm show (\u263E)</span></label><label class="sw"><input type="checkbox" id="osq"${o.wide ? "" : " checked"}><span>Older show with a square picture</span></label></section>
<section><h3>A whole playlist</h3><p>Paste the link of a YouTube playlist. Its stories are added to the list below.</p><div class="flds"><label><span>Playlist link</span><input id="olk" autocomplete="off" inputmode="url"></label></div><button type="button" class="k" data-p="ol">Get the stories</button><div id="opl"></div><p id="om" aria-live="polite"></p></section>
<section><h3>Stories</h3><p>One YouTube link on each line. You can write a name and | before the link. A show copied from another family can be pasted here too.</p><textarea id="ot" rows="10" spellcheck="false" aria-label="Stories, one link on each line" placeholder="The Lost Kite | https://youtu.be/...">${esc(o.t)}</textarea><p class="bad" id="oerr" role="alert"></p><button class="k big1">Save this show</button></section></form>`;
  };
  const vid = (s) => {
    const m = /(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/.exec(s);
    return m ? m[1] : "";
  };
  const lines = (t) => {
    const e = [], bad2 = [];
    String(t).split("\n").forEach((l) => {
      l = l.trim();
      if (!l) return;
      const v = vid(l);
      if (!v) return bad2.push(l);
      e.push([l.replace(/(?:https?:\/\/|www\.|m\.)?(?:[\w-]+\.)?youtu\S+/i, "").replace(/[\s|]+$/, "").replace(/^[\s|]+/, ""), 1500, v, -1]);
    });
    return { e, bad: bad2 };
  };
  /* a pasted show starts with lines such as "Show: name": move those into the boxes above */
  /* ---- parent page: which shows, how long, until when ---- */
  /* reading the guide counts as using the parent page, so it does not close by itself */
  $("panel").addEventListener("scroll", () => {
    if (gd && now() - gt > 30) {
      gt = now();
      act("stay");
    }
  });
  $("panel").addEventListener("submit", (e) => {
    e.preventDefault();
    saveOwn2();
  });
  $("panel").addEventListener("input", (e) => {
    if (!e.target.closest("#of")) return;
    act("stay");
    $("oerr").textContent = "";
    if (e.target.id === "ot") head2();
  });
  $("panel").onclick = (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const p = t.dataset.p, k = +t.dataset.k;
    if (p === "on" || p === "oe") {
      const o = p === "oe" && C[k];
      mk = o ? { id: k, n: o.n, a: o.a, calm: o.calm, wide: o.wide, t: asText(o).split("\n").slice(4).join("\n") } : { id: 0, n: "", a: [3, 6], calm: 0, wide: 1, t: "" };
      act("stay");
      rules2();
      $("on").focus();
      return;
    }
    if (p === "gd" || p === "gx") {
      gd = p === "gd";
      ok2 = "";
      act("stay");
      rules2();
      const n = $("panel").querySelector(gd ? "[data-p=gx]" : "[data-p=gd]");
      if (n) n.focus({ preventScroll: gd });
      return;
    }
    if (p === "ox") {
      mk = null;
      ok2 = "";
      clearInterval(lp);
      return rules2();
    }
    if (p === "ol") return playlist2();
    if (p === "oc") {
      const f = () => {
        mk = null;
        tell("Copying did not work. Tap Change and copy the list there");
      };
      try {
        navigator.clipboard.writeText(asText(C[k])).then(() => {
          copied = k;
          setTimeout(() => {
            copied = 0;
            draw2();
          }, 4e3);
          draw2();
        }, f);
      } catch (_) {
        f();
      }
      return;
    }
    if (p === "od") {
      if (del === k) {
        del = 0;
        act("unown", k);
      } else {
        del = k;
        setTimeout(() => {
          del = 0;
          draw2();
        }, 5e3);
      }
      return draw2();
    }
    if (p === "x") {
      panel = false;
      act("do", "back");
      return draw2();
    }
    if (p === "o") {
      pop = pop === k ? 0 : k;
      act("stay");
      return rules2();
    }
    if (p === "f") {
      if (sure) {
        sure = false;
        act("forget");
      } else {
        sure = true;
        setTimeout(() => {
          sure = false;
          draw2();
        }, 5e3);
        act("stay");
      }
      return draw2();
    }
    if (p === "a") act("all", k);
    if (p === "c") act("check");
  };
  $("panel").onchange = (e) => {
    if (e.target.closest("#of")) return;
    const d = e.target.dataset, v = e.target;
    if (d.g) act("age", +d.g, v.checked);
    else if (d.r) act("rule", d.r, d.r === "calm" ? v.checked : d.r === "lim" ? +v.value : v.value);
    else act("hide", +d.k, +d.i, !v.checked);
    ok2 = "";
  };
  $("panel").onkeydown = (e) => {
    if (e.key === "Escape") {
      if (gd) {
        gd = false;
        ok2 = "";
        return rules2();
      }
      if (mk) {
        mk = null;
        ok2 = "";
        return rules2();
      }
      panel = false;
      act("do", "back");
      draw2();
    }
  };
  /* YouTube serves a small grey stand-in picture for a video that is gone. Pictures that fail to load prove nothing. */
  /* ---- TV <-> tablet link: small MQTT client, messages locked with the TV's code ---- */
  const ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ", clean = (s) => String(s).toUpperCase().split("").filter((c2) => ABC.includes(c2)).join("");
  const nice = (c2) => c2.slice(0, 5) + "-" + c2.slice(5);
  const RELAY = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  const RK = REM ? "kids-tv-remote" : "kids-tv-code";
  let code = "";
  if (REM) code = clean(location.hash);
  if (TV || REM && code.length !== 10) try {
    code = clean(localStorage.getItem(RK) || "");
  } catch (_) {
  }
  if ((TV || REM) && code.length !== 10) code = TV ? Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => ABC[b % 31]).join("") : "";
  const keep = () => {
    try {
      localStorage.setItem(RK, code);
    } catch (_) {
    }
  };
  const join = (c2) => {
    code = c2;
    keep();
    if (net) net.stop();
    link2();
    draw2();
  };
  /* hidden and missing stories travel as positions, to keep messages small */
  const pack = (m) => {
    const o = {};
    K.forEach((k) => L(k).forEach((e, i) => {
      if (m[kid(e)]) (o[k] = o[k] || []).push(i);
    }));
    return o;
  };
  const unpack = (o) => {
    const m = {};
    for (const k in o || {}) if (C[k]) o[k].forEach((i) => {
      if (L(k)[i]) m[kid(L(k)[i])] = 1;
    });
    return m;
  };
  /* fill a real TV without the page's own scrollbars */
  if (TV) {
    document.body.classList.add("tvmode");
    const f = document.querySelector(".front");
    f.appendChild($("pie"));
    f.appendChild(document.querySelector(".lcd"));
    addEventListener("resize", fit2);
    /* the TV's own remote works too */
    addEventListener("keydown", (e) => {
      const k = e.key || "", c2 = e.keyCode, el = document.activeElement, b = [...$("screen").querySelectorAll("button,input,a")], dir = /Down|Right/.test(k) || c2 === 40 || c2 === 39 ? 1 : /Up|Left/.test(k) || c2 === 38 || c2 === 37 ? -1 : 0;
      if (b.length) {
        if (dir && !(el && el.id === "pin" && (c2 === 37 || c2 === 39))) {
          e.preventDefault();
          const n = b.length;
          b[(b.indexOf(el) + dir + n) % n].focus();
        }
        return;
      }
      if (k === "Enter" || c2 === 13) {
        e.preventDefault();
        if (S.m === "asleep") DO.gate();
        else DO.pause();
      } else if (c2 === 38 || c2 === 40) {
        e.preventDefault();
        DO.hop(c2 === 38 ? 1 : -1);
      } else if (c2 === 37 || c2 === 39) {
        e.preventDefault();
        DO.vol(c2 === 39 ? 1 : -1);
      }
    });
  }
  if (REM) document.body.classList.add("rem");
  if (TV || REM && code) keep();
  if ($("repo")) {
    const u = /^([\w-]+)\.github\.io$/i.exec(location.hostname), p = location.pathname.split("/")[1];
    if (u) {
      $("repo").href = "https://github.com/" + u[1] + "/" + (p && !/\.html$/.test(p) ? p : u[0]);
      $("repo").parentNode.hidden = false;
    }
  }
  draw2();
  if (TV && S.rem || REM && code) link2();
  if (TV) setInterval(() => net && net.beat(), 4e3);
  if (REM) {
    setInterval(() => {
      if (!net) return;
      if (!document.hidden) net.hi();
      if (linked && now() - heard > 25) {
        linked = false;
        draw2();
      }
    }, 8e3);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && net) net.wake();
    });
  }
  setInterval(() => {
    meter2();
    if (!REM && S.m === "on" && !S.fin && S.kind === "m" && S.bud <= 0) return bed2();
    if (!REM && S.m === "on" && !view && late() >= (S.fin ? 600 : 0)) return bed2();
    draw2();
  }, 500);
  if (SITE && !REM) setTimeout(() => {
    if (Date.now() - S.chk > 6048e5) check2();
  }, 2e4);
  S.chkn = 0;
  setInterval(save, 5e3);
  addEventListener("pagehide", () => {
    if (!REM) {
      meter2();
      save();
    }
  });
}
