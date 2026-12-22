/* Static inquiry form. The visitor sends the message directly in WhatsApp. */
(() => {
  'use strict';
  const whatsapp = 'https://wa.me/819083038369';
  const photos = {
    tokyo: 'plan/tokyo-prewedding-cover.jpg',
    shonan: 'plan/kamakura-prewedding-cover.jpg',
    fuji: 'plan/fuji-prewedding-cover.jpg',
    kansai: 'plan/traditional-iro-uchikake-cover.jpg',
    hokkaido: 'plan/hokkaido-prewedding-cover.jpg',
    traditional: 'plan/traditional-iro-uchikake-cover.jpg',
    kanto_day: 'gallery/230307Tokyo/210A3839.jpg',
    one_hour: 'plan/tokyo-kimono-story-cover.jpg'
  };
  const tiers = ['nameEssential','nameNight','nameSignature'];
  const text = {
    en: ['Request a date','Package','Select a package','Name','Email (optional)','First choice · Japan time','Backup date (optional)','Your ideas (optional)','Check availability with the studio. Your date is reserved only after confirmation.','Continue to share these details with WhatsApp. Tap Send there to complete your inquiry.','Continue to WhatsApp','Other ways to contact us','Privacy','Close'],
    'zh-Hant': ['預約拍攝','拍攝方案','請選擇拍攝方案','姓名','電子信箱（選填）','首選日期（日本時間）','備選日期（選填）','拍攝想法（選填）','先向攝影師詢問檔期。雙方確認後，才會為你保留拍攝日期。','繼續後會將以上資料帶入 WhatsApp，請在對話中按「傳送」完成詢問。','前往 WhatsApp','其他聯絡方式','隱私權政策','關閉'],
    ja: ['撮影のご相談','撮影プラン','プランを選択','お名前','メールアドレス（任意）','第一希望日（日本時間）','第二希望日（任意）','ご要望（任意）','まずは空き状況をお問い合わせください。ご予約はスタジオからの確定連絡後に成立します。','入力内容を WhatsApp に引き継ぎます。チャットで送信ボタンを押してください。','WhatsApp に進む','その他のお問い合わせ方法','プライバシー','閉じる'],
    ko: ['촬영 날짜 문의','촬영 상품','상품을 선택하세요','이름','이메일 (선택)','희망일 (일본 시간)','두 번째 희망일 (선택)','요청 사항 (선택)','촬영 가능 여부를 먼저 문의해 주세요. 스튜디오 확인 후 예약이 확정됩니다.','입력 내용이 WhatsApp으로 전달됩니다. 채팅창에서 보내기를 눌러 문의를 완료하세요.','WhatsApp으로 이동','다른 문의 방법','개인정보 처리방침','닫기'],
    ru: ['Узнать о свободных датах','Пакет','Выберите пакет','Имя','Электронная почта (необязательно)','Дата съёмки (Япония)','Запасная дата (необязательно)','Пожелания (необязательно)','Уточните доступность даты. Бронирование действует после подтверждения студии.','Данные будут переданы в WhatsApp. Нажмите «Отправить» в чате, чтобы студия получила запрос.','Перейти в WhatsApp','Другие способы связи','Конфиденциальность','Закрыть'],
    es: ['Consultar disponibilidad','Paquete','Elige un paquete','Nombre','Correo (opcional)','Fecha preferida (Japón)','Otra fecha (opcional)','Ideas para la sesión (opcional)','Consulta la disponibilidad. La fecha queda reservada cuando el estudio la confirme.','Los datos pasarán a WhatsApp. Pulsa «Enviar» en el chat para completar la consulta.','Continuar a WhatsApp','Otras formas de contacto','Privacidad','Cerrar']
  };

  function init() {
    const page = document.getElementById('mv-booking-page');
    if (!page && !window.HTMLDialogElement?.prototype.showModal) return;
    const root = document.createElement(page ? 'section' : 'dialog');
    root.id = 'mv-inquiry';
    root.setAttribute('aria-labelledby','mv-heading');
    root.innerHTML = (page ? '' : '<button class="mv-close" type="button">×</button>') +
      `<div class="mv-spread">
        <div class="mv-photo"><img alt=""></div>
        <div class="mv-paper">
          <small>MASHIRO VISUALS · JAPAN</small>
          <h2 id="mv-heading"></h2><p data-copy="8"></p>
          <form method="dialog">
            <label><span data-copy="1"></span><select name="package" required></select></label>
            <div class="mv-pair">
              <label><span data-copy="3"></span><input name="customer" autocomplete="name" maxlength="80" pattern=".*\\S.*" required></label>
              <label><span data-copy="4"></span><input name="email" autocomplete="email" type="email" maxlength="160"></label>
            </div>
            <div class="mv-pair">
              <label><span data-copy="5"></span><input type="date" name="preferred" required></label>
              <label><span data-copy="6"></span><input type="date" name="alternative"></label>
            </div>
            <label><span data-copy="7"></span><textarea name="notes" maxlength="240" rows="2"></textarea></label>
            <p data-copy="9" class="mv-note"></p>
            <button type="submit" data-copy="10"></button>
          </form>
          <div class="mv-foot"><a href="./contact.html" data-copy="11"></a><a href="./privacy.html" data-copy="12"></a></div>
        </div>
      </div>`;
    const form = root.querySelector('form');
    const select = form.elements.package;
    const photo = root.querySelector('img');
    const close = root.querySelector('.mv-close');
    const current = location.pathname.split('/').pop().replace('.html','')
      .replace('asakusa-kimono','one_hour').replace(/^plan-/,'').replace(/-/g,'_');
    const translate = (key,lang) => window.MashiroI18n?.get(key,lang);
    const title = (id,lang) => tiers.includes(id)
      ? translate('plan.pageTokyo.'+id,lang)
      : translate('plan.pkg.'+id+'.title',lang);
    const words = () => text[document.documentElement.lang] || text.en;
    function update() {
      const id = select.value;
      const key = tiers.includes(id) ? 'tokyo' : id;
      const heading = id ? select.selectedOptions[0].textContent : words()[0];
      root.querySelector('h2').textContent = heading;
      const hero = current === key && document.querySelector('.plan-detail-hero img');
      photo.src = hero && hero.naturalWidth ? hero.src : './images/'+photos[key || 'tokyo'];
      if (page) document.title = heading+' | Mashiro Visuals';
    }
    function render(id) {
      const t = words();
      root.querySelectorAll('[data-copy]').forEach(el => el.textContent = t[el.dataset.copy]);
      if (close) close.setAttribute('aria-label',t[13]);
      select.replaceChildren(new Option(t[2],''));
      for (const key of Object.keys(photos)) {
        select.add(new Option(title(key,document.documentElement.lang) || key,key));
        if (key === 'tokyo' && tiers.includes(id)) {
          select.add(new Option(title(id,document.documentElement.lang),id));
        }
      }
      select.value = Object.prototype.hasOwnProperty.call(photos,id) || tiers.includes(id) ? id : '';
      const jst = new Date(Date.now()+9*3600000).toISOString().slice(0,10);
      form.querySelectorAll('input[type=date]').forEach(input => input.min = jst);
      update();
    }
    select.addEventListener('change',update);
    form.addEventListener('submit',event => {
      event.preventDefault();
      const data = new FormData(form);
      const value = key => String(data.get(key) || '').trim();
      if (!select.value || !value('customer') || !form.reportValidity()) return;
      const msg = [
        'Mashiro Visuals · '+title(select.value,'en'),
        words()[3]+': '+value('customer'),
        value('email') && 'Email: '+value('email'),
        words()[5]+': '+value('preferred')+' JST',
        value('alternative') && words()[6]+': '+value('alternative')+' JST',
        value('notes')
      ].filter(Boolean).join('\n');
      const link = document.createElement('a');
      link.href = whatsapp+'?text='+encodeURIComponent(msg);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    });
    const query = new URLSearchParams(location.search);
    const initial = query.get('package') || query.get('pkg') || query.get('location') || current;
    if (page) {
      render(initial);
      page.replaceChildren(root);
      new MutationObserver(() => { if (root.isConnected) render(select.value); }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    } else {
      document.body.append(root);
      close.addEventListener('click',()=>root.close());
    }
    function show(id) {
      render(id);
      if (page) root.scrollIntoView({block:'center'});
      else {
        root.showModal();
        root.scrollTop = 0;
      }
    }
    document.addEventListener('click',event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const a = event.target.closest('a[href]');
      if (!a) return;
      const url = new URL(a.href,location.href);
      if (url.origin !== location.origin || url.pathname !== new URL('./reserve.html',location.href).pathname) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const tier = a.closest('.plan-tier-card')?.querySelector('.plan-tier-card__name')?.dataset.i18n?.split('.').pop();
      show(tiers.includes(tier) ? tier : url.searchParams.get('package') || url.searchParams.get('pkg') || (page && select.value) || current);
    },true);
    if (!page && location.hash === '#booking') show(initial);
  }
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
