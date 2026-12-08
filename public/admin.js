(() => {
  const API = "/api";
  const $ = (id) => document.getElementById(id);
  let token = localStorage.getItem("token") || "";
  let activeView = "overview";
  const titles = { overview:"Обзор", submissions:"Заявки на модерацию", users:"Пользователи", cargos:"Все грузы", trips:"Все рейсы", audit:"Журнал действий", express:"Экспресс-заявки" };
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const date = (v) => v ? new Date(v).toLocaleString("ru-RU", {dateStyle:"short", timeStyle:"short"}) : "—";
  const money = (v) => v == null ? "—" : `${Number(v).toLocaleString("ru-RU")} MDL`;
  async function api(path, options={}) {
    const response = await fetch(`${API}${path}`, { ...options, headers: { "Content-Type":"application/json", Authorization:`Bearer ${token}`, ...(options.headers||{}) } });
    let data = {}; try { data = await response.json(); } catch (_) {}
    if (!response.ok) {
      const error = new Error(data.message || "Ошибка запроса");
      error.status = response.status;
      throw error;
    }
    return data;
  }
  function notice(message, error=false) { const el=$("notice"); el.textContent=message; el.className=`notice show${error?" error":""}`; setTimeout(()=>el.className="notice",4500); }
  function showLogin(message = "Сначала войдите в аккаунт администратора.") { sessionStorage.setItem("adminAccessMessage", message); location.href = "cabinet.html"; }
  function showApp() { $("adminApp").hidden=false; }
  function setView(view) {
    activeView=view; document.querySelectorAll(".view").forEach(el=>el.classList.toggle("active",el.id===`view-${view}`));
    document.querySelectorAll(".nav-item").forEach(el=>el.classList.toggle("active",el.dataset.view===view));
    $("pageTitle").textContent=titles[view]||"Панель"; loadView(view).catch(e=>notice(e.message,true));
  }
  const table = (headers, rows) => rows.length ? `<table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>` : `<div class="empty">Записей пока нет</div>`;
  const status = (s) => `<span class="status ${esc(s)}">${({pending:"На проверке",approved:"Опубликовано",rejected:"Отклонено",hidden:"Скрыто",active:"Активно",completed:"Завершено",blocked:"Заблокирован"})[s]||esc(s||"—")}</span>`;
  function submissionRow(x) {
    const kind=x.type==="cargo"?"Груз":"Рейс";
    const moderation=x.moderation_status;
    const actions=moderation==="pending"?`<div class="actions"><button class="mini accept" data-moderate="approved" data-type="${x.type}" data-id="${x.id}">Принять</button><button class="mini reject" data-moderate="rejected" data-type="${x.type}" data-id="${x.id}">Отклонить</button></div>`:
      `<div class="actions">${moderation!=="approved"?`<button class="mini accept" data-moderate="approved" data-type="${x.type}" data-id="${x.id}">Опубликовать</button>`:""}${moderation==="approved"?`<button class="mini danger" data-moderate="hidden" data-type="${x.type}" data-id="${x.id}">Скрыть</button>`:""}</div>`;
    const telegramAction=moderation==="approved"?(x.telegram_published?`<span class="status approved">В Telegram</span>`:`<button class="mini telegram" data-telegram-publish data-type="${x.type}" data-id="${x.id}">В Telegram</button>`):"";
    return `<tr><td><strong>${kind} #${x.id}</strong><small>${date(x.created_at)}</small></td><td><span class="route">${esc(x.origin_city)} → ${esc(x.destination_city)}</span><small>${esc(x.details||"")} ${x.amount?`· ${esc(x.amount)} кг`:""}</small></td><td><strong>${esc(x.owner_name)}</strong><small>${esc(x.owner_email)} · ${esc(x.owner_phone)}</small></td><td>${money(x.price)}</td><td>${status(moderation)}${x.moderation_reason?`<small>${esc(x.moderation_reason)}</small>`:""}</td><td><div class="actions">${actions}${telegramAction}</div></td></tr>`;
  }
  const roleNames = { client: "Клиенты", carrier: "Перевозчики", admin: "Администраторы" };
  const statusNames = { active: "Активные", completed: "Завершённые", cancelled: "Отменённые", canceled: "Отменённые", pending: "Ожидают", approved: "Опубликованные", rejected: "Отклонённые", hidden: "Скрытые", in_progress: "В работе", new: "Новые" };
  const chartColors = { users: "#25834d", cargos: "#4e8bd8", trips: "#e5a12b" };
  function renderActivityChart(rows) {
    const el=$("activityChart"); if(!rows.length){el.innerHTML='<div class="empty">Нет данных за выбранный период</div>';return;}
    const width=760,height=240,pad={l:42,r:14,t:18,b:34}, innerW=width-pad.l-pad.r, innerH=height-pad.t-pad.b;
    const series=[{key:"users",label:"Пользователи",color:chartColors.users},{key:"cargos",label:"Грузы",color:chartColors.cargos},{key:"trips",label:"Рейсы",color:chartColors.trips}];
    const max=Math.max(1,...rows.flatMap(r=>series.map(s=>Number(r[s.key])||0)));
    const y=(v)=>pad.t+innerH-(v/max)*innerH, x=(i)=>pad.l+(rows.length<=1?innerW/2:i/(rows.length-1)*innerW);
    const grid=[0,.25,.5,.75,1].map(f=>{const yy=pad.t+innerH-innerH*f;return `<line x1="${pad.l}" y1="${yy}" x2="${width-pad.r}" y2="${yy}" class="chart-gridline"/><text x="${pad.l-8}" y="${yy+4}" class="chart-axis" text-anchor="end">${Math.round(max*f)}</text>`}).join("");
    const lines=series.map(s=>`<polyline fill="none" stroke="${s.color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" points="${rows.map((r,i)=>`${x(i)},${y(Number(r[s.key])||0)}`).join(" ")}"/>${rows.map((r,i)=>`<circle cx="${x(i)}" cy="${y(Number(r[s.key])||0)}" r="3.2" fill="${s.color}"><title>${esc(r.day)}: ${s.label} — ${r[s.key]}</title></circle>`).join("")}`).join("");
    const step=rows.length>90?30:rows.length>30?14:rows.length>14?7:1;
    const labels=rows.map((r,i)=>i%step===0||i===rows.length-1?`<text x="${x(i)}" y="${height-8}" class="chart-axis" text-anchor="middle">${esc(r.day.slice(5))}</text>`:"").join("");
    el.innerHTML=`<div class="chart-scroll"><svg class="activity-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="График регистрации пользователей, грузов и рейсов">${grid}${lines}${labels}</svg></div>`;
  }
  function renderRoles(rows) {
    const el=$("rolesChart"); const total=rows.reduce((sum,r)=>sum+Number(r.total||0),0);
    if(!total){el.innerHTML='<div class="empty">Пока нет пользователей</div>';return;}
    const palette=["#25834d","#4e8bd8","#e5a12b","#8c67c9","#e2795c"];
    let cursor=0; const slices=rows.map((r,i)=>{const val=Number(r.total)||0,pct=val/total*100,from=cursor;cursor+=pct;return `${palette[i%palette.length]} ${from}% ${cursor}%`;}).join(",");
    const legend=rows.map((r,i)=>`<div class="role-legend-row"><i style="background:${palette[i%palette.length]}"></i><span>${esc(roleNames[r.role]||r.role||"Другие")}</span><strong>${Number(r.total)||0}</strong><small>${Math.round(Number(r.total||0)/total*100)}%</small></div>`).join("");
    el.innerHTML=`<div class="roles-chart-content"><div class="role-donut" style="background:conic-gradient(${slices})"><div><strong>${total}</strong><span>всего</span></div></div><div class="role-legend">${legend}</div></div>`;
  }
  function renderStatusBars(target,rows) {
    const el=$(target); if(!rows.length){el.innerHTML='<div class="empty">Нет объявлений</div>';return;}
    const total=rows.reduce((sum,r)=>sum+Number(r.total||0),0)||1;
    const palette={active:"#25834d",completed:"#4e8bd8",pending:"#e5a12b",approved:"#25834d",rejected:"#df6c63",hidden:"#98a39b",cancelled:"#df6c63",canceled:"#df6c63",new:"#e5a12b",in_progress:"#4e8bd8"};
    el.innerHTML=rows.map(r=>{const n=Number(r.total)||0;return `<div class="status-bar-row"><div class="status-bar-label"><span>${esc(statusNames[r.status]||r.status||"Без статуса")}</span><strong>${n}</strong></div><div class="status-bar-track"><i style="width:${Math.min(100,n/total*100)}%;background:${palette[r.status]||"#25834d"}"></i></div></div>`}).join("");
  }
  function renderRecent(rows) {
    const el=$("recentActivity"); const icons={user:"♙",cargo:"▣",trip:"▱",express:"⚡",audit:"◷"};
    if(!rows.length){el.innerHTML='<div class="empty">Событий пока нет</div>';return;}
    el.innerHTML=rows.map(r=>`<div class="recent-row"><span class="recent-icon ${esc(r.type)}">${icons[r.type]||"•"}</span><div class="recent-main"><strong>${esc(r.title)}</strong><span>${esc(r.detail||"—")}</span></div><time>${date(r.created_at)}</time></div>`).join("");
  }
  function renderKpis(t) {
    const items=[
      ["Завершённые грузы",t.completed_cargos||0],
      ["Завершённые рейсы",t.completed_trips||0],
      ["Отзывы",t.reviews||0],
      ["Экспресс-заявки",t.express_total||0],
      ["Новые пользователи за 30 дней",t.new_users_30d||0]
    ];
    $("analyticsKpis").innerHTML=items.map(([label,value])=>`<div class="analytics-kpi"><span>${label}</span><strong>${Number(value).toLocaleString("ru-RU")}</strong></div>`).join("");
  }
  function renderTopRoutes(rows) {
    const el=$("topRoutes");
    if(!rows.length){el.innerHTML='<div class="empty">Пока нет маршрутов</div>';return;}
    const max=Math.max(1,...rows.map(r=>Number(r.total)||0));
    el.innerHTML=rows.map((r,i)=>`<div class="top-route-row"><div><span class="top-route-rank">${i+1}</span><strong>${esc(r.route)}</strong><b>${Number(r.total)||0}</b></div><i><span style="width:${Math.round((Number(r.total)||0)/max*100)}%"></span></i></div>`).join("");
  }
  async function loadAnalytics() {
    const range=Number($("analyticsRange").value||30), data=await api(`/admin/analytics?range=${range}`);
    renderActivityChart(data.daily||[]); renderRoles(data.roles||[]);
    renderStatusBars("cargoStatusChart",data.cargoStatuses||[]); renderStatusBars("tripStatusChart",data.tripStatuses||[]);
    renderStatusBars("expressAnalytics",data.expressStatuses||[]);
    renderKpis(data.totals||{}); renderTopRoutes(data.topRoutes||[]);
    renderRecent(data.recent||[]);
  }
  async function loadOverview() {
    const d=await api("/admin/overview"), s=d.stats;
    const cards=[["Пользователи",s.users,"♙","Всего аккаунтов"],["Заявки на проверке",s.pending,"◷","Нужна модерация"],["Грузы",s.cargos,"▣","Все объявления"],["Рейсы",s.trips,"▱","Все предложения"],["Заблокировано",s.blocked,"⊘","Аккаунты"],["Опубликовано",s.approved,"✓","Прошли модерацию"]];
    $("statsGrid").innerHTML=cards.map(c=>`<div class="stat-card"><div class="stat-top"><span>${c[0]}</span><span class="stat-icon">${c[2]}</span></div><div class="stat-value">${c[1]}</div><div class="stat-note">${c[3]}</div></div>`).join("");
    $("pendingBadge").textContent=s.pending;
    const q=await api("/admin/submissions?type=all&status=pending");
    $("overviewPending").innerHTML=table(["Заявка","Маршрут","Автор","Цена","Статус","Действия"],q.submissions.slice(0,6).map(submissionRow));
    try { await loadAnalytics(); } catch (analyticsError) { console.error("Analytics load:",analyticsError); notice("Основной обзор загружен, аналитика временно недоступна",true); }
  }
  async function loadSubmissions() {
    const type=$("submissionType").value, statusValue=$("submissionStatus").value;
    const d=await api(`/admin/submissions?type=${type}&status=${statusValue}`);
    $("submissionsTable").innerHTML=table(["Заявка","Маршрут","Автор","Цена","Статус","Действия"],d.submissions.map(submissionRow));
  }
  async function loadUsers() {
    const q=encodeURIComponent($("userSearch").value.trim()), d=await api(`/admin/users?q=${q}`);
    $("usersTable").innerHTML=table(["Пользователь","Контакты","Роль","Объявления","Статус","Действия"],d.users.map(u=>`<tr><td><strong>${esc(u.full_name)}</strong><small>#${u.id} · ${date(u.created_at)}</small></td><td>${esc(u.email)}<small>${esc(u.phone)}</small></td><td>${u.role==="carrier"?"Перевозчик":"Клиент"}<small>${esc(u.company_name||"")}</small></td><td>${u.cargo_count} грузов · ${u.trip_count} рейсов</td><td>${u.is_blocked?status("blocked"):status("active")}</td><td><div class="actions"><button class="mini ${u.is_blocked?"accept":"danger"}" data-user-block="${u.id}" data-blocked="${!u.is_blocked}">${u.is_blocked?"Разблокировать":"Заблокировать"}</button><button class="mini danger" data-user-delete="${u.id}">Удалить</button></div></td></tr>`));
  }
  async function loadAnnouncements(kind) {
    // Navigation uses plural view keys (cargos/trips), API moderation uses singular type keys.
    const isCargo = kind === "cargos" || kind === "cargo";
    const apiType = isCargo ? "cargo" : "trip";
    const target = $(isCargo ? "cargosTable" : "tripsTable");
    try {
      const d = await api("/admin/announcements");
      const list = isCargo ? (d.cargos || []) : (d.trips || []);
      const rows = list.map(x => `<tr><td><strong>#${x.id}</strong><small>${date(x.created_at)}</small></td><td><span class="route">${esc(x.origin_city)} → ${esc(x.destination_city)}</span><small>${esc(x.cargo_type||x.comment||"")}</small></td><td>${esc(x.owner_name)}<small>${esc(x.owner_email||x.owner_phone||"")}</small></td><td>${money(x.price)}</td><td>${status(x.moderation_status)}<small>Системный статус: ${esc(x.status)}</small></td><td><div class="actions">${x.moderation_status!=="approved"?`<button class="mini accept" data-moderate="approved" data-type="${apiType}" data-id="${x.id}">Опубликовать</button>`:`<button class="mini danger" data-moderate="hidden" data-type="${apiType}" data-id="${x.id}">Скрыть</button>${x.telegram_published?`<span class="status approved">В Telegram</span>`:`<button class="mini telegram" data-telegram-publish data-type="${apiType}" data-id="${x.id}">В Telegram</button>`}`}<button class="mini delete-announcement" data-delete-announcement="${isCargo ? "cargo" : "trip"}" data-id="${x.id}">Удалить</button></div></td></tr>`);
      target.innerHTML = table(["ID","Маршрут","Владелец","Цена","Статус","Действия"], rows);
    } catch (err) {
      console.error(`Admin ${apiType} list load failed:`, err);
      target.innerHTML = `<div class="empty">Не удалось загрузить ${isCargo ? "грузы" : "рейсы"}. ${esc(err.message)} <button class="mini" data-retry-list="${kind}">Повторить</button></div>`;
      throw err;
    }
  }
  async function loadExpressRequests() {
    const filter = $("expressStatusFilter").value;
    const d = await api(`/admin/express-requests?status=${filter}`);
    const rows = d.requests.map(x => `<tr><td><strong>#${x.id} · ${esc(x.contact_name)}</strong><small>${date(x.created_at)}</small></td><td>${esc(x.phone)}</td><td><span class="route">${esc(x.origin_address)} → ${esc(x.destination_address)}</span><small>${esc(x.cargo_description)}</small></td><td>${x.desired_date ? date(x.desired_date) : "—"}</td><td>${status(x.status)}${x.published_cargo_id ? `<small>Опубликован груз #${x.published_cargo_id}</small>` : ""}</td><td><div class="actions">${x.status === "completed" ? `<span class="status completed">Завершено</span>` : `${x.published_cargo_id ? `<span class="status approved">Опубликовано</span>` : `<button class="mini accept" data-express-publish="${x.id}">Опубликовать для перевозчиков</button>`}<button class="mini" data-express-status="completed" data-id="${x.id}">Завершить</button>`}${x.telegram_published?`<span class="status approved">В Telegram</span>`:`<button class="mini telegram" data-telegram-publish data-type="express" data-id="${x.id}">В Telegram</button>`}</div></td></tr>`);
    $("expressRequestsTable").innerHTML = table(["Заявка","Телефон","Маршрут и груз","Дата","Статус","Действия"], rows);
    $("expressBadge").textContent = d.requests.filter(x => x.status === "new").length;
  }
  async function loadAudit() {
    const d=await api("/admin/audit");
    $("auditTable").innerHTML=table(["Дата","Администратор","Действие","Объект","Детали"],d.entries.map(a=>`<tr><td>${date(a.created_at)}</td><td>${esc(a.admin_name||"—")}</td><td>${esc(a.action)}</td><td>${esc(a.entity_type)} #${esc(a.entity_id)}</td><td>${esc(a.details||"—")}</td></tr>`));
  }
  async function loadView(view) {
    if(view==="overview") return loadOverview(); if(view==="submissions") return loadSubmissions(); if(view==="users") return loadUsers(); if(view==="cargos"||view==="trips") return loadAnnouncements(view); if(view==="audit") return loadAudit(); if(view==="express") return loadExpressRequests();
  }
  async function checkAccess() {
    if(!token){showLogin("Сначала войдите в аккаунт.");return;}
    try{await api("/admin/overview");showApp();setView(activeView);}catch(e){
      if(e.status===401){localStorage.removeItem("token");token="";showLogin("Сессия истекла. Войдите снова.");return;}
      if(e.status===403){showLogin("У вашего аккаунта нет прав администратора.");return;}
      notice(e.message,true);
    }
  }
  $("adminNav").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)setView(b.dataset.view);});
  document.addEventListener("click",async e=>{
    const telegram=e.target.closest("[data-telegram-publish]");
    if(telegram){
      const type=telegram.dataset.type, id=telegram.dataset.id;
      const label=type==="cargo"?"груз":type==="trip"?"рейс":"экспресс-заявку";
      if(!confirm(`Отправить ${label} #${id} в Telegram-группу?`))return;
      telegram.disabled=true; telegram.textContent="Отправка…";
      try{
        const d=await api("/admin/telegram/publish",{method:"POST",body:JSON.stringify({type,id:Number(id)})});
        notice(d.message);
        await loadView(activeView);
      }catch(err){notice(err.message,true);}
      finally{if(telegram.isConnected){telegram.disabled=false;telegram.textContent="В Telegram";}}
      return;
    }
    const removeAnnouncement=e.target.closest("[data-delete-announcement]");
    if(removeAnnouncement){
      const kind=removeAnnouncement.dataset.deleteAnnouncement;
      const id=removeAnnouncement.dataset.id;
      const label=kind==="cargo"?"груз":"рейс";
      if(!confirm(`Удалить ${label} #${id}? Это действие нельзя отменить.`))return;
      try{
        const d=await api(`/admin/${kind==="cargo"?"cargos":"trips"}/${id}`,{method:"DELETE"});
        notice(d.message);
        await loadAnnouncements(activeView);
        await loadOverview();
      }catch(err){notice(err.message,true);}
      return;
    }
    const retry=e.target.closest("[data-retry-list]");if(retry){loadAnnouncements(retry.dataset.retryList).catch(()=>{});return;}
    const go=e.target.closest("[data-go]");if(go){setView(go.dataset.go);return;}
    const mod=e.target.closest("[data-moderate]");if(mod){let reason="";if(mod.dataset.moderate==="rejected"){reason=prompt("Укажите причину отклонения:")||"";if(reason.trim().length<3){notice("Нужно указать причину отказа (не менее 3 символов).",true);return;}}else if(mod.dataset.moderate==="hidden"){reason=prompt("Причина скрытия (необязательно):")||"";}
      try{const d=await api(`/admin/${mod.dataset.type}/${mod.dataset.id}/moderation`,{method:"PATCH",body:JSON.stringify({status:mod.dataset.moderate,reason})});notice(d.message);await loadView(activeView);if(activeView!=="overview")await loadOverview();}catch(err){notice(err.message,true);}return;}
    const publish=e.target.closest("[data-express-publish]");if(publish){if(!confirm("Опубликовать эту заявку как груз, доступный всем перевозчикам?"))return;try{const d=await api(`/admin/express-requests/${publish.dataset.expressPublish}/publish`,{method:"POST"});notice(d.message);await loadExpressRequests();}catch(err){notice(err.message,true);}return;}
    const express=e.target.closest("[data-express-status]");if(express){try{const d=await api(`/admin/express-requests/${express.dataset.id}/status`,{method:"PATCH",body:JSON.stringify({status:express.dataset.expressStatus})});notice(d.message);await loadExpressRequests();}catch(err){notice(err.message,true);}return;}
    const deleteUser=e.target.closest("[data-user-delete]");
    if(deleteUser){
      const id=deleteUser.dataset.userDelete;
      if(!confirm(`Удалить пользователя #${id}? Это действие необратимо: связанные с аккаунтом данные могут быть удалены согласно связям базы данных.`))return;
      try{
        const d=await api(`/admin/users/${id}`,{method:"DELETE"});
        notice(d.message); await loadUsers(); await loadOverview();
      }catch(err){notice(err.message,true);}
      return;
    }
    const user=e.target.closest("[data-user-block]");if(user){const blocked=user.dataset.blocked==="true";if(!confirm(blocked?"Заблокировать этого пользователя?":"Снять блокировку пользователя?"))return;try{const d=await api(`/admin/users/${user.dataset.userBlock}/block`,{method:"PATCH",body:JSON.stringify({blocked})});notice(d.message);await loadUsers();await loadOverview();}catch(err){notice(err.message,true);}}
  });
  $("analyticsRange").addEventListener("change",()=>loadAnalytics().catch(e=>notice(e.message,true)));
  $("expressStatusFilter").addEventListener("change",()=>loadExpressRequests().catch(e=>notice(e.message,true)));
  $("submissionType").addEventListener("change",()=>loadSubmissions().catch(e=>notice(e.message,true)));
  $("submissionStatus").addEventListener("change",()=>loadSubmissions().catch(e=>notice(e.message,true)));
  let searchTimer;$("userSearch").addEventListener("input",()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>loadUsers().catch(e=>notice(e.message,true)),250);});
  $("refreshBtn").addEventListener("click",()=>loadView(activeView).then(()=>notice("Данные обновлены")).catch(e=>notice(e.message,true)));
  $("logoutBtn").addEventListener("click",()=>{localStorage.removeItem("token");token="";location.href="index.html";});
  checkAccess();
})();
