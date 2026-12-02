// 飲食.Pi — 店舗写真(アップロード・表示)。EXIFは縮小時に必ず除去される。
(function () {
  "use strict";

  var MAX_SIDE = 1280;
  var MAX_PHOTOS = 10;

  var STR = {
    ja: {
      title: "店舗の写真(外観・店内・料理)",
      hint: "外観・店内・料理の写真を登録できます(通常は4枚まで、スポンサー掲載中は10枚まで)。AIが自動で確認し、問題のない写真だけが公開されます。人の顔・QRコード・URLが写った写真、料理や店舗と関係のない写真は公開されず削除されます。AI確認は7日間で15枚まで無料です(スポンサー掲載中は30枚。超えた分は0.5πで10枚分を追加できます)。",
      choose: "写真を選ぶ(複数可)",
      uploading: "送信中…",
      approved: "公開中",
      pending: "AI確認待ち(非公開)",
      rejected: "不適切のため削除されました",
      delete: "削除",
      confirmDelete: "この写真を削除しますか?",
      doneApproved: "公開されました",
      donePending: "送信しました。AIの確認が終わると公開されます",
      doneRejected: "この写真は公開できないため削除されました",
      limit: "写真の上限に達しています(通常4枚、スポンサー掲載中は10枚)",
      failed: "送信に失敗しました",
      noPhotos: "まだ写真がありません",
      alt: "店舗の写真",
      quotaLine: "7日間の無料確認枠:残り{n}枚 / 追加枠:{c}枚",
      resetsOn: "(無料枠は{d}に戻ります)",
      dailyLimit: "7日間の無料枠を使い切りました。0.5πで10枚分の確認枠を追加できます",
      buyPack: "0.5πで確認枠を10枚分追加",
      packOk: "確認枠を追加しました",
      packFail: "確認枠の追加に失敗しました",
      pendingLimit: "確認待ち(本日の確認上限。翌日に自動確認)",
    },
    en: {
      title: "Store photos (exterior, interior, dishes)",
      hint: "You can add photos (up to 4, or up to 10 while sponsored). An AI checks each photo automatically and only suitable photos are published. Photos showing people's faces, QR codes or URLs, or unrelated to the store or food are not published and are deleted. AI checks are free for up to 15 photos per 7 days (30 while sponsored; add 10 more for 0.5π).",
      choose: "Choose photos (multiple)",
      uploading: "Uploading…",
      approved: "Published",
      pending: "Waiting for AI check (not public)",
      rejected: "Removed as unsuitable",
      delete: "Delete",
      confirmDelete: "Delete this photo?",
      doneApproved: "Published",
      donePending: "Uploaded. It will be published after the AI check",
      doneRejected: "This photo could not be published and was deleted",
      limit: "Photo limit reached (4 normally, 10 while sponsored)",
      failed: "Upload failed",
      noPhotos: "No photos yet",
      alt: "Store photo",
      quotaLine: "Free checks left (7-day period): {n} / Extra checks: {c}",
      resetsOn: " (free checks reset on {d})",
      dailyLimit: "You used the free checks for this 7-day period. Add 10 more for 0.5π",
      buyPack: "Add 10 checks for 0.5π",
      packOk: "Checks added",
      packFail: "Could not add checks",
      pendingLimit: "Waiting (daily check limit; will be checked tomorrow)",
    },
    zh: {
      title: "店铺照片(外观・店内・菜品)",
      hint: "可上传外观、店内、菜品的照片(普通最多4张，赞助期间最多10张)。AI会自动审核，只有没有问题的照片才会公开。含有人脸、二维码、网址的照片，以及与菜品或店铺无关的照片不会公开并会被删除。AI审核每7天可免费15张(赞助期间30张；超出部分可用0.5π追加10张的额度)。",
      choose: "选择照片(可多选)",
      uploading: "上传中…",
      approved: "已公开",
      pending: "等待AI审核(未公开)",
      rejected: "因不合适已被删除",
      delete: "删除",
      confirmDelete: "要删除这张照片吗？",
      doneApproved: "已公开",
      donePending: "已提交。AI审核完成后将公开",
      doneRejected: "这张照片无法公开，已被删除",
      limit: "已达到照片数量上限(普通4张，赞助期间10张)",
      failed: "上传失败",
      noPhotos: "还没有照片",
      alt: "店铺照片",
      quotaLine: "7天内的免费审核额度：剩余{n}张 / 追加额度：{c}张",
      resetsOn: "(免费额度将在{d}恢复)",
      dailyLimit: "7天内的免费额度已用完。可用0.5π追加10张的审核额度",
      buyPack: "用0.5π追加10张审核额度",
      packOk: "已追加审核额度",
      packFail: "追加审核额度失败",
      pendingLimit: "等待审核(已达今日审核上限，次日自动审核)",
    },
    "zh-TW": {
      title: "店家照片(外觀・店內・餐點)",
      hint: "可上傳外觀、店內、餐點的照片(一般最多4張，贊助期間最多10張)。AI會自動審核，只有沒有問題的照片才會公開。含有人臉、QR Code、網址的照片，以及與餐點或店家無關的照片不會公開並會被刪除。AI審核每7天可免費15張(贊助期間30張；超出部分可用0.5π追加10張的額度)。",
      choose: "選擇照片(可多選)",
      uploading: "上傳中…",
      approved: "已公開",
      pending: "等待AI審核(未公開)",
      rejected: "因不適當已被刪除",
      delete: "刪除",
      confirmDelete: "要刪除這張照片嗎？",
      doneApproved: "已公開",
      donePending: "已送出。AI審核完成後將公開",
      doneRejected: "這張照片無法公開，已被刪除",
      limit: "已達照片數量上限(一般4張，贊助期間10張)",
      failed: "上傳失敗",
      noPhotos: "還沒有照片",
      alt: "店家照片",
      quotaLine: "7天內的免費審核額度：剩餘{n}張 / 追加額度：{c}張",
      resetsOn: "(免費額度將在{d}恢復)",
      dailyLimit: "7天內的免費額度已用完。可用0.5π追加10張的審核額度",
      buyPack: "用0.5π追加10張審核額度",
      packOk: "已追加審核額度",
      packFail: "追加審核額度失敗",
      pendingLimit: "等待審核(已達今日審核上限，隔天自動審核)",
    },
  };
  function s(key) {
    var loc = typeof getLocale === "function" ? getLocale() : "ja";
    var chain = loc === "zh-TW" ? ["zh-TW", "zh", "en", "ja"] : loc === "zh" ? ["zh", "en", "ja"] : [loc, "ja"];
    for (var i = 0; i < chain.length; i++) {
      if (STR[chain[i]] && STR[chain[i]][key] != null) return STR[chain[i]][key];
    }
    return key;
  }

  // 画像を縮小してJPEGに再エンコード(これでEXIF/位置情報が消える)
  function resizeToJpeg(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth;
          var h = img.naturalHeight;
          var scale = Math.min(1, MAX_SIDE / Math.max(w, h));
          var cw = Math.max(1, Math.round(w * scale));
          var ch = Math.max(1, Math.round(h * scale));
          var canvas = document.createElement("canvas");
          canvas.width = cw;
          canvas.height = ch;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#fff";
          ctx.fillRect(0, 0, cw, ch);
          ctx.drawImage(img, 0, 0, cw, ch);
          URL.revokeObjectURL(url);
          canvas.toBlob(
            function (blob) {
              if (blob) resolve(blob);
              else reject(new Error("encode failed"));
            },
            "image/jpeg",
            0.82
          );
        } catch (e) {
          reject(e);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("image load failed"));
      };
      img.src = url;
    });
  }

  function upload(restaurantId, token, blob) {
    return fetch("/api/photos/" + encodeURIComponent(restaurantId), {
      method: "POST",
      headers: { "Content-Type": "image/jpeg", Authorization: "Bearer " + token },
      body: blob,
    }).then(function (r) {
      return r.json().then(function (j) {
        return { ok: r.ok, body: j };
      });
    });
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }

  // 店舗オーナー向けアップローダー(登録直後・マイ店舗で共通)
  function renderUploader(container, restaurantId, token, username) {
    container.innerHTML = "";
    var box = el("div", { class: "field" });
    box.appendChild(el("label", null, s("title")));
    box.appendChild(el("div", { class: "stall-meta", style: "font-size:12px;margin-bottom:8px;" }, s("hint")));
    var input = el("input", { type: "file", accept: "image/*", multiple: "multiple" });
    box.appendChild(input);
    var msg = el("div", { class: "stall-meta", style: "margin-top:8px;" });
    box.appendChild(msg);
    var list = el("div", { style: "display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;" });
    box.appendChild(list);
    var quotaEl = el("div", { class: "stall-meta", style: "margin-top:8px;font-size:12px;" });
    box.insertBefore(quotaEl, list);
    var buyBtn = el("button", { type: "button", class: "action-btn primary", style: "display:none;margin-top:8px;" });
    box.insertBefore(buyBtn, list);
    container.appendChild(box);
    buyBtn.addEventListener("click", buyPack);

    function showBuy(show) {
      buyBtn.textContent = s("buyPack");
      buyBtn.style.display = show ? "inline-block" : "none";
    }

    function buyPack() {
      if (!window.Pi || !username) {
        msg.textContent = s("packFail");
        return;
      }
      buyBtn.disabled = true;
      Pi.createPayment(
        { amount: 0.5, memo: "Eats & Drinks Finder photo check pack (10)", metadata: { type: "photo_pack", username: username } },
        {
          onReadyForServerApproval: function (paymentId) {
            fetch("/api/payments/approve", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ paymentId: paymentId }) });
          },
          onReadyForServerCompletion: function (paymentId, txid) {
            fetch("/api/payments/complete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ paymentId: paymentId, txid: txid }) })
              .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, body: j }; }); })
              .then(function (r) {
                msg.textContent = r.ok ? s("packOk") : s("packFail");
                buyBtn.disabled = false;
                refresh();
              })
              .catch(function () {
                msg.textContent = s("packFail");
                buyBtn.disabled = false;
              });
          },
          onCancel: function () { buyBtn.disabled = false; },
          onError: function () {
            msg.textContent = s("packFail");
            buyBtn.disabled = false;
          },
        }
      );
    }

    function refresh() {
      fetch("/api/photos/mine/" + encodeURIComponent(restaurantId), { headers: { Authorization: "Bearer " + token } })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          list.innerHTML = "";
          var qt = data && data.quota;
          if (qt) {
            quotaEl.textContent = s("quotaLine").replace("{n}", qt.free_left).replace("{c}", qt.credits) + (qt.resets_on && qt.free_left <= 0 ? s("resetsOn").replace("{d}", qt.resets_on.slice(5).replace("-", "/")) : "");
            showBuy(qt.free_left <= 0 && qt.credits <= 0);
          }
          var photos = (data && data.photos) || [];
          photos.forEach(function (p) {
            var card = el("div", { style: "width:96px;font-size:11px;" });
            if (p.status === "approved") {
              var im = el("img", { src: "/api/photos/file/" + p.id, alt: s("alt"), style: "width:96px;height:96px;object-fit:cover;border-radius:6px;display:block;" });
              card.appendChild(im);
            }
            card.appendChild(el("div", null, s(p.status === "approved" ? "approved" : p.status === "rejected" ? "rejected" : p.pending_reason === "daily_limit" ? "pendingLimit" : "pending")));
            if (p.status !== "approved" && p.pending_reason !== "daily_limit" && (p.reason || p.pending_reason)) {
              card.appendChild(el("div", { style: "color:#999;word-break:break-word;" }, "[" + (p.reason || p.pending_reason) + "]"));
            }
            if (p.status !== "rejected") {
              var del = el("button", { type: "button", class: "action-btn" }, s("delete"));
              del.addEventListener("click", function () {
                if (!confirm(s("confirmDelete"))) return;
                fetch("/api/photos/" + encodeURIComponent(p.id), { method: "DELETE", headers: { Authorization: "Bearer " + token } }).then(refresh);
              });
              card.appendChild(del);
            }
            list.appendChild(card);
          });
          if (photos.length === 0) list.appendChild(el("div", { class: "stall-meta" }, s("noPhotos")));
        })
        .catch(function () {});
    }

    input.addEventListener("change", function () {
      var files = Array.prototype.slice.call(input.files || []);
      input.value = "";
      if (files.length === 0) return;
      input.disabled = true;
      var results = [];
      var chain = Promise.resolve();
      files.forEach(function (f, idx) {
        chain = chain.then(function () {
          msg.textContent = s("uploading") + " (" + (idx + 1) + "/" + files.length + ")";
          return resizeToJpeg(f)
            .then(function (blob) { return upload(restaurantId, token, blob); })
            .then(function (r) {
              if (r.ok) {
                var base = r.body.status === "approved" ? s("doneApproved") : r.body.status === "rejected" ? s("doneRejected") : s("donePending");
                var detail = r.body.status === "approved" ? "" : r.body.reason || r.body.pending_reason || "";
                results.push(detail ? base + " [" + detail + "]" : base);
              } else if (r.body && r.body.error === "daily limit") {
                results.push(s("dailyLimit"));
                showBuy(true);
              } else if (r.body && r.body.error === "photo limit reached") {
                results.push(s("limit"));
              } else {
                results.push(s("failed"));
              }
            })
            .catch(function () { results.push(s("failed")); });
        });
      });
      chain.then(function () {
        msg.textContent = results.map(function (x, i) { return (i + 1) + ". " + x; }).join(" / ");
        input.disabled = false;
        refresh();
      });
    });

    refresh();
  }

  // 公開ギャラリー(承認済みのみ)
  function renderGallery(container, restaurantId) {
    fetch("/api/photos/restaurant/" + encodeURIComponent(restaurantId))
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var photos = (data && data.photos) || [];
        if (photos.length === 0) return;
        var wrap = el("div", { style: "display:flex;gap:8px;overflow-x:auto;margin:8px 0;" });
        photos.slice(0, MAX_PHOTOS).forEach(function (p) {
          var a = el("img", {
            src: "/api/photos/file/" + p.id,
            alt: s("alt"),
            loading: "lazy",
            style: "height:140px;width:auto;border-radius:8px;flex:0 0 auto;",
          });
          wrap.appendChild(a);
        });
        container.insertBefore(wrap, container.firstChild);
      })
      .catch(function () {});
  }

  window.PiPhotos = { renderUploader: renderUploader, renderGallery: renderGallery, resizeToJpeg: resizeToJpeg };
})();
