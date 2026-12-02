/* 警告板の見本（alert.html・index.html で使う）。名前・番号は架空。
   本物のアプリの警告板と同じ並び：工事｜段階（見積→受注→工事→完了→請求→送付→入金）｜見落とし・次にすること
   「→」のボタンを押すと、本物のアプリではその画面が開く。見本では「済ませた」ことにして、次の段階へ進める */
(function () {
  const STEPS = ['見積', '受注', '工事', '完了', '請求', '送付', '入金'];
  const ICON = { red: '🔴', yel: '🟡', wait: '⚪', ok: '✅' };
  const RANK = { red: 0, yel: 1, wait: 2, ok: 3 };
  const P = (t) => '仕様パネル → ' + t;
  // then：その項目を済ませたあと（step＝段階を進める、add＝次に出る項目）
  const START = [
    { id: 'K0021', label: '中村様邸 外壁', name: '中村 様', step: 3, items: [
      { lv: 'red', text: '請求書を出していません（完了から 14日を過ぎています）', act: '🧾 請求 → 請求待ち → 請求書を作る',
        then: { step: 4, add: { lv: 'yel', text: '請求書 S-0031（12/2 発行）をまだ送っていません', act: '🧾 請求 → 発行済み → ✉ メール か 📮 送付済みにする',
          then: { step: 5, add: { lv: 'wait', text: '請求書 S-0031 の入金を待っています（期限 12/31）', act: '' } } } } }] },
    { id: 'K0023', label: '中島様邸 屋根', name: '中島 由美 様', step: 1, items: [
      { lv: 'red', text: '外注の発注がまだ：足場架設・解体（見積の明細の手配が「外注」）', act: '📦 発注 → 発注が要るもの → 発注を作る' },
      { lv: 'yel', text: '工期は 12/9 から。ボードに職人が入っていません', act: P('工期をボードに反映') }] },
    { id: 'K0024', label: '西村様邸', name: '西村 誠 様', step: 1, items: [
      { lv: 'red', text: '次にやること「色の打ち合わせ」の期日 11/30 を過ぎています', act: P('次にやること・期日を直す（済んだら状態を進める）') }] },
    { id: 'K0019', label: 'グリーンハイツ', name: '(株)昭島ハウジング', step: 2, items: [
      { lv: 'yel', text: '施工中の写真がまだです（11/28 から工事中）', act: '📷 スマホの「現場写真」で区分を「施工中」にして撮る' }] },
    { id: 'K0016', label: '岡本様邸 防水', name: '岡本 隆 様', step: 3, items: [
      { lv: 'yel', text: '請求待ち（完了 11/26）', act: '🧾 請求 → 請求待ち → 請求書を作る', then: { step: 4 } },
      { lv: 'yel', text: '完了報告書をまだ送っていません（送らない工事は「送付不要」に）', act: P('📸 写真・報告書の提出') }] },
    { id: 'K0027', label: '田村様', name: '田村 様', step: 0, items: [
      { lv: 'yel', text: '外注の見積依頼（足場架設・解体）の回答がまだです（期限 12/4）', act: '📝 見積 → 📨 外注の見積依頼',
        then: { add: { lv: 'wait', text: '次にやること：見積書を出す（12/8）', act: '' } } }] },
    { id: 'K0012', label: '田中様 雨どい補修', name: '田中 様', small: true, step: 4, items: [
      { lv: 'yel', text: '請求済なのに請求書の記録がありません（入金を記録できません）', act: '🧾 請求 → 請求待ち → 請求書を作る', then: { step: 5, add: { lv: 'wait', text: '請求書 S-0029 の入金を待っています（期限 12/25）', act: '' } } }] },
    { id: 'K0007', label: '原田様邸', name: '原田 様', step: 5, items: [
      { lv: 'wait', text: '請求書 S-0027 の入金を待っています（期限 12/20）', act: '' }] },
    { id: 'K0026', label: 'ひだまり店舗', name: 'カフェ ひだまり 様', step: 1, items: [
      { lv: 'ok', text: '工期 12/14〜12/19・予定どおり', act: '' }] },
    { id: 'K0028', label: '吉村様 木部 保護塗装', name: '吉村 様', small: true, step: 2, items: [
      { lv: 'ok', text: '予定どおり', act: '' }] },
  ];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  document.querySelectorAll('[data-alert-demo]').forEach((box) => {
    const limit = Number(box.dataset.limit || 0);
    let rows, f = 'act', k = 'all', flash = '';
    const reset = () => { rows = JSON.parse(JSON.stringify(START)); f = 'act'; k = 'all'; draw(); say('「→」のボタンを押してみてください。済ませたことにして、次の段階へ進みます（見本なので、名前・番号は架空です）。'); };
    const lvOf = (r) => r.items.reduce((a, x) => (RANK[x.lv] < RANK[a] ? x.lv : a), 'ok');
    box.innerHTML = '<div class="kk"><div class="kk-head"><b class="kk-title">🚦 警告板</b>' +
      '<span class="kk-chips" data-g="f"><button type="button" data-f="act">要操作だけ（赤・黄）</button><button type="button" data-f="all">全部</button></span>' +
      '<span class="kk-chips" data-g="k"><button type="button" data-k="all">普通の工事と小工事</button><button type="button" data-k="big">普通の工事</button><button type="button" data-k="small">小工事</button></span>' +
      '<button type="button" class="kk-reset">はじめに戻す</button></div>' +
      '<div class="kk-note">⚠ 入力された記録だけで判定します。押し間違い（送っていないのに「送付済み」など）があると、正しく出ません。</div>' +
      '<div class="kk-sum"></div><div class="kk-scroll"><table class="kk-t"><thead><tr><th class="ic"></th><th class="nm">工事</th><th class="st">段階</th><th>見落とし・次にすること</th></tr></thead><tbody></tbody></table></div>' +
      '<p class="kk-msg" aria-live="polite"></p></div>';
    const $ = (s) => box.querySelector(s);
    const say = (t) => { $('.kk-msg').textContent = t; };
    function draw() {
      box.querySelectorAll('[data-f]').forEach((b) => b.classList.toggle('on', b.dataset.f === f));
      box.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', b.dataset.k === k));
      const kinds = rows.filter((r) => k === 'all' || (k === 'small') === !!r.small);
      const c = { red: 0, yel: 0, wait: 0, ok: 0 };
      kinds.forEach((r) => { c[lvOf(r)]++; });
      $('.kk-sum').innerHTML = '<span class="n red">🔴 赤 ' + c.red + '件</span><span class="n yel">🟡 黄 ' + c.yel + '件</span><span class="n">⚪ 待ち ' + c.wait + '件</span><span class="n">✅ 問題なし ' + c.ok + '件</span><span class="today">今日 12/2・終わっていない工事 ' + kinds.length + '件</span>';
      let list = kinds.filter((r) => f === 'all' || ['red', 'yel'].includes(lvOf(r)));
      list.sort((a, b) => RANK[lvOf(a)] - RANK[lvOf(b)]);
      if (limit) list = list.slice(0, limit);
      $('tbody').innerHTML = list.length ? list.map((r) => {
        const lv = lvOf(r), ri = rows.indexOf(r);
        return '<tr class="lv-' + lv + (flash === r.id ? ' kk-fl' : '') + '"><td class="ic">' + ICON[lv] + '</td>' +
          '<td class="nm"><span class="cid">' + r.id + '</span><b>' + esc(r.label) + '</b>' + (r.small ? '<span class="sm">小工事</span>' : '') + '<br><span class="sub">' + esc(r.name) + '</span></td>' +
          '<td class="st"><div class="steps">' + STEPS.map((s, i) => '<span class="' + (i < r.step ? 'past' : i === r.step ? 'now' : '') + '">' + s + '</span>').join('') + '</div></td>' +
          '<td>' + r.items.map((it, ii) => '<div class="it ' + it.lv + '"><span>' + ICON[it.lv] + '</span><span class="tx">' + esc(it.text) + '</span>' +
            (it.act ? '<button type="button" class="go" data-go="' + ri + '|' + ii + '">→ ' + esc(it.act) + '</button>' : '') + '</div>').join('') + '</td></tr>';
      }).join('') : '<tr><td colspan="4" class="none">🎉 赤・黄の工事はありません。見落としはありません。</td></tr>';
      flash = '';
    }
    box.addEventListener('click', (e) => {
      const fb = e.target.closest('[data-f]'); if (fb) { f = fb.dataset.f; draw(); return; }
      const kb = e.target.closest('[data-k]'); if (kb) { k = kb.dataset.k; draw(); return; }
      if (e.target.closest('.kk-reset')) { reset(); return; }
      const g = e.target.closest('[data-go]'); if (!g) return;
      const [ri, ii] = g.dataset.go.split('|').map(Number);
      const r = rows[ri], it = r.items[ii];
      r.items.splice(ii, 1);
      const t = it.then || {};
      if (t.step !== undefined) r.step = t.step;
      if (t.add) r.items.push(t.add);
      if (!r.items.length) r.items.push({ lv: 'ok', text: '予定どおり', act: '' });
      flash = r.id; draw();
      say('本物のアプリなら、ここで「' + it.act + '」の画面にそのまま飛びます。済ませれば、この警告は消えます' + (t.step !== undefined ? '（青い帯も「' + STEPS[r.step] + '」に進みました）' : '') + '。');
    });
    reset();
  });
})();
