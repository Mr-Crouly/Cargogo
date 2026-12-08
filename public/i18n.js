(() => {
  const translations = {
    ru: {
      navCargos: 'Грузы', navTrips: 'Рейсы', navHow: 'Как это работает', login: 'Войти', register: 'Регистрация', cabinet: 'Личный кабинет', logout: 'Выйти',
      heroEyebrow: 'Умная логистика начинается здесь', heroPoint1: 'Без посредников', heroPoint2: 'Быстрый поиск', heroPoint3: 'Вся Молдова', searchTitle: 'Найти перевозку', searchHint: 'Выберите направление', searchSecure: 'Ваши контакты доступны только после входа', trust1: 'Прямые контакты', trust2: 'Прозрачные условия', trust3: 'Локальная платформа', feature3Title: 'Без посредников', feature3Text: 'Связывайтесь напрямую — никаких скрытых комиссий за сделку.', heroTitle: 'Найдите груз или перевозчика за минуты', heroText: 'Биржа грузоперевозок для Молдовы — напрямую, удобно и прозрачно.', from: 'Откуда', to: 'Куда', search: 'Найти', reset: 'Сбросить',
      feature1Title: 'Разместить груз', feature1Text: 'Укажите маршрут, вес и бюджет — перевозчики увидят ваш груз сразу.', client: 'Я клиент', feature2Title: 'Стать перевозчиком', feature2Text: 'Добавьте автомобиль, выставляйте рейсы и находите грузы под свой маршрут.', carrier: 'Я перевозчик', feature3Title: 'Без посредников', feature3Text: 'Связывайтесь напрямую — никаких скрытых комиссий за сделку.',
      cargosTitle: 'Актуальные грузы', cargosSubtitle: 'Грузы, размещённые клиентами прямо сейчас', tripsTitle: 'Актуальные рейсы', tripsSubtitle: 'Свободные рейсы от перевозчиков', loadingCargos: 'Загружаем грузы...', loadingTrips: 'Загружаем рейсы...', emptyCargos: 'Подходящих грузов пока нет.', emptyTrips: 'Подходящих рейсов пока нет.', respond: 'Откликнуться',
      howTitle: 'Как это работает', step1Title: 'Зарегистрируйтесь', step1Text: 'Выберите, кто вы — клиент или перевозчик. Это займёт меньше минуты.', step2Title: 'Разместите груз или рейс', step2Text: 'Клиент указывает маршрут и груз, перевозчик — автомобиль и свободный рейс.', step3Title: 'Свяжитесь напрямую', step3Text: 'В личном кабинете видны контакты второй стороны — договаривайтесь сами.', footer: 'Биржа грузоперевозок для Молдовы',
      registerTitle: 'Регистрация', registerSubtitle: 'Выберите тип аккаунта, чтобы начать.', clientRole: 'Клиент', carrierRole: 'Перевозчик', name: 'Имя', email: 'Email', phone: 'Телефон', password: 'Пароль', passwordHint: 'Минимум 8 символов, буквы и цифры', show: 'Показать', hide: 'Скрыть', createAccount: 'Создать аккаунт', hasAccount: 'Уже есть аккаунт?', noAccount: 'Нет аккаунта?', signUp: 'Зарегистрироваться', loginSubtitle: 'Войдите в свой аккаунт CARGOGO.',
      fillAll: 'Заполните все поля', creating: 'Создаём аккаунт...', registered: 'Регистрация прошла успешно!', registerError: 'Ошибка регистрации', serverError: 'Не удалось связаться с сервером', fillLogin: 'Заполните email и пароль', loggingIn: 'Входим...', wrongLogin: 'Неверный email или пароль',
      expressTitle: 'Экспресс-заявка без регистрации', expressHint: 'Оставьте заявку — мы свяжемся с вами.', expressOpen: 'Оставить заявку', expressSubtitle: 'Заполните короткую форму. Создавать аккаунт не нужно.', expressFrom: 'Откуда забрать груз', expressTo: 'Куда доставить', expressCargo: 'Что нужно перевезти', expressDate: 'Желаемая дата (необязательно)', expressPrivacy: 'Контактные данные будут использованы только для ответа на вашу заявку.', expressSend: 'Отправить заявку', expressSending: 'Отправляем...', expressSent: 'Заявка отправлена! Мы скоро свяжемся с вами.', expressError: 'Не удалось отправить заявку. Попробуйте ещё раз.',
      expressTitle: 'Cerere rapidă fără înregistrare', expressHint: 'Trimite cererea — vă vom contacta.', expressOpen: 'Trimite cererea', expressSubtitle: 'Completează formularul scurt. Nu este necesar un cont.', expressFrom: 'Adresa de preluare', expressTo: 'Adresa de livrare', expressCargo: 'Ce trebuie transportat', expressDate: 'Data dorită (opțional)', expressPrivacy: 'Datele de contact vor fi folosite doar pentru a răspunde solicitării.', expressSend: 'Trimite cererea', expressSending: 'Se trimite...', expressSent: 'Cererea a fost trimisă! Vă vom contacta în curând.', expressError: 'Cererea nu a putut fi trimisă. Încearcă din nou.',
      cityMoldova: 'Молдова', cityNeighbor: 'Соседние страны', selectCity: 'Выберите город', ready: 'готов к', upTo: 'до', kg: 'кг'
    },
    ro: {
      navCargos: 'Mărfuri', navTrips: 'Curse', navHow: 'Cum funcționează', login: 'Autentificare', register: 'Înregistrare', cabinet: 'Cont personal', logout: 'Ieșire',
      heroEyebrow: 'Logistica inteligentă începe aici', heroPoint1: 'Fără intermediari', heroPoint2: 'Căutare rapidă', heroPoint3: 'Toată Moldova', searchTitle: 'Găsește un transport', searchHint: 'Alege direcția', searchSecure: 'Datele de contact sunt disponibile doar după autentificare', trust1: 'Contact direct', trust2: 'Condiții transparente', trust3: 'Platformă locală', feature3Title: 'Fără intermediari', feature3Text: 'Comunică direct — fără comisioane ascunse pentru tranzacție.', heroTitle: 'Găsește marfă sau transportator în câteva minute', heroText: 'Platformă de transport marfă pentru Moldova — direct, simplu și transparent.', from: 'De unde', to: 'Încotro', search: 'Caută', reset: 'Resetează',
      feature1Title: 'Publică o marfă', feature1Text: 'Indică ruta, greutatea și bugetul — transportatorii vor vedea imediat anunțul.', client: 'Sunt client', feature2Title: 'Devino transportator', feature2Text: 'Adaugă vehiculul, publică curse și găsește mărfuri potrivite rutei tale.', carrier: 'Sunt transportator', feature3Title: 'Fără intermediari', feature3Text: 'Comunică direct — fără comisioane ascunse pentru tranzacție.',
      cargosTitle: 'Mărfuri disponibile', cargosSubtitle: 'Mărfuri publicate acum de clienți', tripsTitle: 'Curse disponibile', tripsSubtitle: 'Curse libere oferite de transportatori', loadingCargos: 'Se încarcă mărfurile...', loadingTrips: 'Se încarcă cursele...', emptyCargos: 'Momentan nu există mărfuri potrivite.', emptyTrips: 'Momentan nu există curse potrivite.', respond: 'Răspunde',
      howTitle: 'Cum funcționează', step1Title: 'Înregistrează-te', step1Text: 'Alege cine ești — client sau transportator. Durează mai puțin de un minut.', step2Title: 'Publică marfa sau cursa', step2Text: 'Clientul indică ruta și marfa, transportatorul — vehiculul și cursa disponibilă.', step3Title: 'Contactează direct', step3Text: 'În contul personal sunt disponibile datele celeilalte părți — negociați direct.', footer: 'Platformă de transport marfă pentru Moldova',
      registerTitle: 'Înregistrare', registerSubtitle: 'Alege tipul contului pentru a începe.', clientRole: 'Client', carrierRole: 'Transportator', name: 'Nume', email: 'Email', phone: 'Telefon', password: 'Parolă', passwordHint: 'Minimum 8 caractere, litere și cifre', show: 'Arată', hide: 'Ascunde', createAccount: 'Creează cont', hasAccount: 'Ai deja un cont?', noAccount: 'Nu ai cont?', signUp: 'Înregistrează-te', loginSubtitle: 'Autentifică-te în contul tău CARGOGO.',
      fillAll: 'Completează toate câmpurile', creating: 'Se creează contul...', registered: 'Înregistrarea a fost efectuată cu succes!', registerError: 'Eroare la înregistrare', serverError: 'Nu s-a putut conecta la server', fillLogin: 'Completează emailul și parola', loggingIn: 'Se autentifică...', wrongLogin: 'Email sau parolă incorectă',
      cityMoldova: 'Moldova', cityNeighbor: 'Țările vecine', selectCity: 'Alege orașul', ready: 'gata pentru', upTo: 'până la', kg: 'kg'
    }
  };
  const cityRo = { 'Кишинёв':'Chișinău','Бельцы':'Bălți','Тирасполь':'Tiraspol','Бендеры':'Bender','Рыбница':'Rîbnița','Кахул':'Cahul','Унгены':'Ungheni','Сорока':'Soroca','Оргеев':'Orhei','Дубоссары':'Dubăsari','Комрат':'Comrat','Чадыр-Лунга':'Ceadîr-Lunga','Единцы':'Edineț','Дрокия':'Drochia','Фалешты':'Fălești','Флорешты':'Florești','Страшены':'Strășeni','Хынчешты':'Hîncești','Кэушень':'Căușeni','Криуляны':'Criuleni','Ниспорены':'Nisporeni','Яловены':'Ialoveni','Штефан-Водэ':'Ștefan Vodă','Леова':'Leova','Басарабяска':'Basarabeasca','Слобозия':'Slobozia','Григориополь':'Grigoriopol','Каменка':'Camenca','Вулканешты':'Vulcănești','Тараклия':'Taraclia','Вадул-луй-Водэ':'Vadul lui Vodă','Яссы':'Iași','Бухарест':'București','Галац':'Galați','Бакэу':'Bacău','Сучава':'Suceava','Клуж-Напока':'Cluj-Napoca','Тимишоара':'Timișoara','Одесса':'Odesa','Черновцы':'Cernăuți','Винница':'Vinița','Киев':'Kiev','Львов':'Liov'};
  let current = localStorage.getItem('cargogo-language') === 'ro' ? 'ro' : 'ru';
  const t = key => (translations[current] && translations[current][key]) || translations.ru[key] || key;
  function applyLanguage() {
    document.documentElement.lang = current;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = t(el.dataset.i18n);
      if (value && el.textContent !== value) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const value = t(el.dataset.i18nPlaceholder);
      if (value && el.placeholder !== value) el.placeholder = value;
    });
    const toggle = document.getElementById('languageToggle');
    if (toggle) { toggle.textContent = current === 'ru' ? 'RO' : 'RU'; toggle.setAttribute('aria-label', current === 'ru' ? 'Schimbă limba în română' : 'Schimbă limba în rusă'); }
    document.dispatchEvent(new CustomEvent('cargogo:languagechange', { detail: { language: current } }));
  }
  function setLanguage(lang) { if (!translations[lang]) return; current = lang; localStorage.setItem('cargogo-language', lang); applyLanguage(); }
  window.CARGOGO_I18N = { t, setLanguage, get language() { return current; }, cityName(name) { return current === 'ro' ? (cityRo[name] || name) : name; } };
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('languageToggle');
    if (toggle) toggle.addEventListener('click', () => setLanguage(current === 'ru' ? 'ro' : 'ru'));
    applyLanguage();

    // Повторно применяем перевод к блокам, которые добавляются скриптами после загрузки.
    if (window.MutationObserver) {
      const observer = new MutationObserver(records => {
        if (records.some(record => Array.from(record.addedNodes).some(node =>
          node.nodeType === 1 && (node.matches?.('[data-i18n], [data-i18n-placeholder]') ||
            node.querySelector?.('[data-i18n], [data-i18n-placeholder]'))
        ))) applyLanguage();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  });
  // Возвращаем актуальный язык при восстановлении страницы из кеша браузера.
  window.addEventListener('pageshow', applyLanguage);
})();
