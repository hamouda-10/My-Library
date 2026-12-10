(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&t(r)}).observe(document,{childList:!0,subtree:!0});function o(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function t(i){if(i.ep)return;i.ep=!0;const n=o(i);fetch(i.href,n)}})();const N={appName:"مكتبتي",welcome:"أهلاً بك في مكتبتك 📚",dashboard:"لوحة القيادة",library:"المكتبة",currentlyReading:"أقرأ حالياً",goals:"الأهداف",statistics:"الإحصائيات",favorites:"المفضلة",settings:"الإعدادات",totalBooks:"إجمالي الكتب",completed:"مكتمل",wantToRead:"أريد قراءته",totalPages:"إجمالي الصفحات",pagesRead:"صفحات مقروءة",progress:"التقدم",addBook:"إضافة كتاب",editBook:"تعديل كتاب",deleteBook:"حذف كتاب",searchPlaceholder:"البحث عن كتاب...",noBooks:"لا توجد كتب بعد.",startBuilding:"ابدأ ببناء مكتبتك الأولى.",title:"العنوان",author:"المؤلف",category:"التصنيف",pages:"الصفحات",rating:"التقييم",status:"الحالة",save:"حفظ",cancel:"إلغاء",delete:"حذف",confirmDelete:"هل أنت متأكد أنك تريد حذف هذا؟",bookAdded:"تمت إضافة الكتاب.",bookUpdated:"تم تحديث الكتاب.",bookDeleted:"تم حذف الكتاب.",dark:"داكن",light:"مضيء",system:"النظام",language:"اللغة",import:"استيراد",export:"تصدير",resetData:"إعادة ضبط البيانات",markCompleted:"تحديد كمكتمل",pagesReadValidation:"الصفحات المقروءة لا يمكن أن تتجاوز إجمالي الصفحات",requiredFields:"يرجى تعبئة الحقول المطلوبة",streak:"أيام متتالية",monthlyGoal:"الهدف الشهري",confirm:"تأكيد",loadDemoData:"تحميل بيانات تجريبية",confirmDemoOverwrite:"هذا سيستبدل بياناتك الحالية. هل أنت متأكد؟",demoDataLoaded:"تم تحميل البيانات التجريبية",coverImage:"رابط غلاف الكتاب",description:"الوصف / نبذة",publicationYear:"سنة النشر",ratingLabel:"التقييم (من 5)",languageBook:"لغة الكتاب",readingSession:"جلسة قراءة",selectBook:"اختر كتاباً...",start:"بدء الجلسة",pause:"إيقاف مؤقت",stop:"إنهاء",logProgress:"سجل تقدمك",sessionEnded:"انتهت الجلسة",howManyPages:"ما هي الصفحة التي وصلت إليها الآن؟",booksByCategory:"الكتب حسب التصنيف",totalReadingTime:"إجمالي وقت القراءة",minutes:"دقيقة",noReadingBooks:"لا توجد كتب تقرأها حالياً. أضف كتاباً للبدء!",sessionSaved:"تم حفظ الجلسة بنجاح",quotesAndNotes:"الاقتباسات",addQuote:"إضافة اقتباس",quoteText:"نص الاقتباس",saveQuote:"حفظ الاقتباس",noQuotes:"لا توجد اقتباسات بعد. ابدأ بإضافة بعض السطور المفضلة لك!",yearlyGoal:"هدف القراءة السنوي",booksGoal:"كتاباً",editGoal:"تعديل الهدف",setYearlyGoal:"تحديد هدف الكتب السنوي"},G={appName:"My Library",welcome:"Welcome to your library 📚",dashboard:"Dashboard",library:"Library",currentlyReading:"Currently Reading",goals:"Goals",statistics:"Statistics",favorites:"Favorites",settings:"Settings",totalBooks:"Total Books",completed:"Completed",wantToRead:"Want to Read",totalPages:"Total Pages",pagesRead:"Pages Read",progress:"Progress",addBook:"Add Book",editBook:"Edit Book",deleteBook:"Delete Book",searchPlaceholder:"Search for a book...",noBooks:"No books yet.",startBuilding:"Start building your first library.",title:"Title",author:"Author",category:"Category",pages:"Pages",rating:"Rating",status:"Status",save:"Save",cancel:"Cancel",delete:"Delete",confirmDelete:"Are you sure you want to delete this?",bookAdded:"Book added.",bookUpdated:"Book updated.",bookDeleted:"Book deleted.",dark:"Dark",light:"Light",system:"System",language:"Language",import:"Import",export:"Export",resetData:"Reset Data",markCompleted:"Mark as Completed",pagesReadValidation:"Pages read cannot exceed total pages",requiredFields:"Please fill required fields",streak:"Day Streak",monthlyGoal:"Monthly Goal",confirm:"Confirm",loadDemoData:"Load Demo Data",confirmDemoOverwrite:"This will overwrite your library. Are you sure?",demoDataLoaded:"Demo data loaded",coverImage:"Cover Image URL",description:"Description / Synopsis",publicationYear:"Publication Year",ratingLabel:"Rating (out of 5)",languageBook:"Book Language",readingSession:"Reading Session",selectBook:"Select a book...",start:"Start Session",pause:"Pause",stop:"Stop",logProgress:"Log Progress",sessionEnded:"Session Ended",howManyPages:"What page are you on now?",booksByCategory:"Books by Category",totalReadingTime:"Total Reading Time",minutes:"minutes",noReadingBooks:"You have no books currently being read. Add one to start!",sessionSaved:"Session saved successfully",quotesAndNotes:"Quotes",addQuote:"Add Quote",quoteText:"Quote Text",saveQuote:"Save Quote",noQuotes:"No quotes added yet. Start saving your favorite lines!",yearlyGoal:"Yearly Reading Goal",booksGoal:"books",editGoal:"Edit Goal",setYearlyGoal:"Set Yearly Book Goal"},q={language:"ar",theme:"dark"},k=(a,e)=>{try{const o=localStorage.getItem(a);return o?JSON.parse(o):e}catch{return e}},$=(a,e)=>localStorage.setItem(a,JSON.stringify(e)),b=()=>k("library_books",[]),E=a=>$("library_books",a),T=()=>k("library_sessions",[]),O=a=>$("library_sessions",a),Q=()=>k("library_quotes",[]),I=a=>$("library_quotes",a),D=()=>k("library_goals",{yearly:20}),z=a=>$("library_goals",a),A=()=>k("library_settings",q),V=a=>$("library_settings",a),w=a=>A()[a]??q[a],M=(a,e)=>{const o=A();o[a]=e,V(o)},Y={ar:N,en:G};function s(a){const e=w("language")||"ar";return Y[e][a]||a}function _(){const a=w("language")||"ar";document.documentElement.lang=a,document.documentElement.dir=a==="ar"?"rtl":"ltr"}const l={bookOpen:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',library:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',book:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',edit:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',search:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',chart:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect width="4" height="7" x="7" y="10" rx="1"/><rect width="4" height="12" x="15" y="5" rx="1"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/></svg>',square:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>',quote:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',target:'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>'};function S(a,e,o=[]){const t=document.createElement("div");t.className="modal-overlay";const i=document.createElement("style");document.getElementById("modal-styles")||(i.id="modal-styles",i.innerHTML=`
            .modal-overlay {
                position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
                background: rgba(0,0,0,0.85); z-index: 1000;
                backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
                display: flex; align-items: center; justify-content: center;
                opacity: 0; transition: opacity var(--transition-fast);
            }
            .modal-overlay.show { opacity: 1; }
            .modal-content {
                background: var(--surface-color); border: 1px solid var(--border-color);
                border-radius: var(--radius-lg); padding: var(--spacing-8);
                width: 90%; max-width: 750px; max-height: 90vh; overflow-y: auto;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                transform: scale(0.95); transition: transform var(--transition-fast);
            }
            .modal-overlay.show .modal-content { transform: scale(1); }
            .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-4); }
            .modal-body { margin-bottom: var(--spacing-6); }
            .modal-actions { display: flex; justify-content: flex-end; gap: var(--spacing-3); }
        `,document.head.appendChild(i));let n=o.map((g,c)=>`<button class="btn ${g.primary?"btn-primary":"btn-outline"}" id="modal-btn-${c}">${g.label}</button>`).join("");t.innerHTML=`
        <div class="modal-content">
            <div class="modal-header">
                <h3>${a}</h3>
                <button class="btn-icon" id="modal-close">&times;</button>
            </div>
            <div class="modal-body">${e}</div>
            <div class="modal-actions">${n}</div>
        </div>
    `,document.body.appendChild(t),t.offsetHeight,t.classList.add("show");const r=()=>{t.classList.remove("show"),setTimeout(()=>t.remove(),150)};return t.querySelector("#modal-close").addEventListener("click",r),t.addEventListener("click",g=>{g.target===t&&r()}),o.forEach((g,c)=>{t.querySelector(`#modal-btn-${c}`).addEventListener("click",()=>{g.onClick?g.onClick(r):r()})}),{container:t,close:r}}function C(a,e,o){S(a,`<p>${e}</p>`,[{label:s("cancel"),onClick:t=>t()},{label:s("confirm"),primary:!0,onClick:t=>{o(),t()}}])}class F{constructor(){this.books=b()}render(){const e=document.createElement("div");e.className="dashboard";const o=this.books.length,t=this.books.filter(d=>d.status==="completed").length,i=this.books.filter(d=>d.status==="reading").length,n=this.books.reduce((d,v)=>d+(v.pages||0),0),r=this.books.reduce((d,v)=>d+(v.pagesRead||0),0),g=D(),c=Math.min(t/(g.yearly||1)*100,100);e.innerHTML=`
            <h1 style="margin-bottom: var(--spacing-6);">${s("welcome")}</h1>
            
            <div class="grid grid-cols-4 gap-6" style="margin-bottom: var(--spacing-8);">
                <!-- Goal Widget -->
                <div class="card" style="grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: var(--spacing-4); align-items: center; justify-content: space-between; background: linear-gradient(45deg, var(--surface-color), rgba(191, 255, 0, 0.05)); border: 1px solid var(--accent-color);">
                    <div style="flex: 1; min-width: 250px;">
                        <h3 style="margin-bottom: var(--spacing-2); display: flex; align-items: center; gap: var(--spacing-2);">${l.target} ${s("yearlyGoal")}</h3>
                        <p class="text-muted" style="margin-bottom: var(--spacing-4);">${t} / ${g.yearly} ${s("booksGoal")}</p>
                        <div style="width: 100%; max-width: 300px; height: 8px; background: var(--surface-hover); border-radius: var(--radius-full); overflow: hidden;">
                            <div style="height: 100%; width: ${c}%; background: var(--accent-color); transition: width 1s ease-in-out;"></div>
                        </div>
                    </div>
                    <button class="btn btn-outline" id="btn-edit-goal" style="white-space: nowrap;">${s("editGoal")}</button>
                </div>

                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${s("totalBooks")}</h4>
                        ${l.library}
                    </div>
                    <h2>${o}</h2>
                </div>
                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${s("completed")}</h4>
                        ${l.check}
                    </div>
                    <h2>${t}</h2>
                </div>
                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${s("currentlyReading")}</h4>
                        ${l.bookOpen}
                    </div>
                    <h2>${i}</h2>
                </div>
                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${s("pagesRead")}</h4>
                        ${l.book}
                    </div>
                    <h2>${r} <span class="text-sm text-muted">/ ${n}</span></h2>
                </div>
            </div>
            
            <h3>${s("currentlyReading")}</h3>
            <div id="dashboard-reading-list" class="grid grid-cols-3 gap-6" style="margin-top: var(--spacing-4);">
                <!-- Reading books will go here -->
            </div>
        `;const p=e.querySelector("#dashboard-reading-list"),B=this.books.filter(d=>d.status==="reading");return B.length===0?p.innerHTML=`<p class="text-muted" style="grid-column: 1 / -1;">${s("noBooks")} ${s("startBuilding")}</p>`:B.forEach(d=>{const v=document.createElement("div");v.className="card",v.innerHTML=`
                    <h4>${d.title}</h4>
                    <p class="text-sm text-muted" style="margin-bottom: var(--spacing-4);">${d.author}</p>
                    <div style="background: var(--surface-hover); height: 8px; border-radius: var(--radius-full); overflow: hidden; margin-bottom: var(--spacing-2);">
                        <div style="background: var(--accent-color); height: 100%; width: ${d.pagesRead/d.pages*100}%;"></div>
                    </div>
                    <p class="text-xs text-muted text-right">${Math.round(d.pagesRead/d.pages*100)}%</p>
                `,p.appendChild(v)}),e.querySelector("#btn-edit-goal").addEventListener("click",()=>{const d=D(),v=`
                <div style="margin-bottom: var(--spacing-4);">
                    <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("setYearlyGoal")}</label>
                    <input type="number" class="input" id="input-yearly-goal" value="${d.yearly}" min="1" max="1000">
                </div>
            `;S(s("editGoal"),v,[{label:s("cancel"),onClick:y=>y()},{label:s("save"),primary:!0,onClick:y=>{const f=parseInt(document.getElementById("input-yearly-goal").value)||20;z({yearly:f}),e.parentNode&&e.replaceWith(this.render()),y()}}])}),e}}class m{static generateId(){return Date.now().toString(36)+Math.random().toString(36).substr(2)}static getAll(){return b()}static getById(e){return b().find(o=>o.id===e)}static add(e){const o=b(),t={id:this.generateId(),addedDate:new Date().toISOString(),...e};return o.push(t),E(o),t}static update(e,o){const t=b(),i=t.findIndex(n=>n.id===e);return i!==-1?(t[i]={...t[i],...o},t[i].pagesRead>=t[i].pages&&t[i].pages>0&&(t[i].status="completed",t[i].finishDate||(t[i].finishDate=new Date().toISOString())),E(t),t[i]):null}static remove(e){const t=b().filter(i=>i.id!==e);E(t)}}class W{constructor(){this.container=document.createElement("div"),this.container.className="toast-container",document.body.appendChild(this.container);const e=document.createElement("style");e.innerHTML=`
            .toast-container {
                position: fixed;
                bottom: var(--spacing-6);
                right: var(--spacing-6);
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: var(--spacing-2);
            }
            :root[dir="rtl"] .toast-container {
                right: auto;
                left: var(--spacing-6);
            }
            .toast {
                background: var(--surface-color);
                color: var(--text-primary);
                padding: var(--spacing-3) var(--spacing-4);
                border-radius: var(--radius-sm);
                box-shadow: var(--shadow-lg);
                border: 1px solid var(--border-color);
                display: flex;
                align-items: center;
                gap: var(--spacing-3);
                transform: translateY(100%);
                opacity: 0;
                transition: all var(--transition-normal);
            }
            .toast.show {
                transform: translateY(0);
                opacity: 1;
            }
        `,document.head.appendChild(e)}show(e,o="info"){const t=document.createElement("div");t.className=`toast toast-${o}`,t.innerHTML=`<span>${e}</span>`,this.container.appendChild(t),t.offsetHeight,t.classList.add("show"),setTimeout(()=>{t.classList.remove("show"),setTimeout(()=>t.remove(),250)},3e3)}}const h=new W;function j(a=null,e=null){const o=!!a,t=`
        <form id="book-form" class="flex" style="flex-direction: column; gap: var(--spacing-6);">
            <!-- Basic Info Section -->
            <div style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--spacing-6);">
                <div class="grid grid-cols-2 gap-4">
                    <div style="grid-column: 1 / -1;">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("title")} *</label>
                        <input type="text" class="input" id="book-title" placeholder="e.g. Dune, 1984..." required value="${(a==null?void 0:a.title)||""}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("author")}</label>
                        <input type="text" class="input" id="book-author" placeholder="e.g. Frank Herbert" value="${(a==null?void 0:a.author)||""}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("category")}</label>
                        <input type="text" class="input" id="book-category" placeholder="e.g. Sci-Fi, Productivity" value="${(a==null?void 0:a.category)||""}">
                    </div>
                </div>
            </div>
            
            <!-- Details Section -->
            <div style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--spacing-6);">
                <div class="grid grid-cols-2 gap-4">
                    <div style="grid-column: 1 / -1;">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("coverImage")}</label>
                        <input type="url" class="input" id="book-cover" placeholder="https://example.com/cover.jpg" value="${(a==null?void 0:a.cover)||""}">
                    </div>
                    <div style="grid-column: 1 / -1;">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("description")}</label>
                        <textarea class="input" id="book-description" placeholder="Short synopsis...">${(a==null?void 0:a.description)||""}</textarea>
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("publicationYear")}</label>
                        <input type="number" class="input" id="book-year" placeholder="2024" value="${(a==null?void 0:a.year)||""}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("languageBook")}</label>
                        <input type="text" class="input" id="book-language" placeholder="English, Arabic..." value="${(a==null?void 0:a.language)||""}">
                    </div>
                </div>
            </div>
            
            <!-- Progress Section -->
            <div>
                <div class="grid grid-cols-2 gap-4">
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("status")}</label>
                        <select class="input" id="book-status">
                            <option value="wantToRead" ${(a==null?void 0:a.status)==="wantToRead"?"selected":""}>${s("wantToRead")}</option>
                            <option value="reading" ${(a==null?void 0:a.status)==="reading"?"selected":""}>${s("currentlyReading")}</option>
                            <option value="completed" ${(a==null?void 0:a.status)==="completed"?"selected":""}>${s("completed")}</option>
                        </select>
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("ratingLabel")}</label>
                        <input type="number" class="input" id="book-rating" min="0" max="5" step="0.5" placeholder="0-5" value="${(a==null?void 0:a.rating)||""}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("pages")} *</label>
                        <input type="number" class="input" id="book-pages" min="1" placeholder="300" required value="${(a==null?void 0:a.pages)||""}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("pagesRead")}</label>
                        <input type="number" class="input" id="book-pages-read" min="0" placeholder="0" value="${(a==null?void 0:a.pagesRead)||"0"}">
                    </div>
                </div>
            </div>
        </form>
    `,i=n=>{const r=document.getElementById("book-title").value.trim(),g=document.getElementById("book-author").value.trim(),c=document.getElementById("book-category").value.trim(),p=document.getElementById("book-cover").value.trim(),B=document.getElementById("book-description").value.trim(),d=document.getElementById("book-year").value.trim(),v=document.getElementById("book-language").value.trim(),y=document.getElementById("book-rating").value.trim(),f=parseInt(document.getElementById("book-pages").value,10),L=parseInt(document.getElementById("book-pages-read").value,10)||0,H=document.getElementById("book-status").value;if(!r||!f){h.show(s("requiredFields"),"warning");return}if(L>f){h.show(s("pagesReadValidation"),"warning");return}const R={title:r,author:g,category:c,cover:p,description:B,year:d,language:v,rating:y?parseFloat(y):null,pages:f,pagesRead:L,status:H};o?(m.update(a.id,R),h.show(s("bookUpdated"),"success")):(m.add(R),h.show(s("bookAdded"),"success")),e&&e(),n()};S(s(o?"editBook":"addBook"),t,[{label:s("cancel"),onClick:n=>n()},{label:s("save"),primary:!0,onClick:i}])}class J{constructor(e){this.books=m.getAll(),this.reRenderApp=e}render(){const e=document.createElement("div");return e.className="library",e.innerHTML=`
            <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-6);">
                <div style="position: relative; width: 100%; max-width: 300px;">
                    <span style="position: absolute; top: 50%; transform: translateY(-50%); right: var(--spacing-3); color: var(--text-muted);">
                        ${l.search}
                    </span>
                    <input type="text" id="library-search" class="input" placeholder="${s("searchPlaceholder")}" style="padding-inline-start: var(--spacing-10);">
                </div>
            </div>
            
            <div id="library-grid" class="grid grid-cols-4 gap-6"></div>
        `,this.grid=e.querySelector("#library-grid"),this.searchInput=e.querySelector("#library-search"),this.searchInput.addEventListener("input",o=>this.renderGrid(o.target.value)),this.renderGrid(),e}renderGrid(e=""){this.grid.innerHTML="",this.books=m.getAll();let o=this.books;if(e){const t=e.toLowerCase();o=this.books.filter(i=>i.title.toLowerCase().includes(t)||i.author&&i.author.toLowerCase().includes(t))}if(o.length===0){this.grid.innerHTML=`<p class="text-muted" style="grid-column: 1 / -1; text-align: center; padding: var(--spacing-10);">${s("noBooks")}</p>`;return}o.forEach(t=>{const i=document.createElement("div");i.className="card flex",i.style.flexDirection="column",i.style.position="relative";const n=t.pages>0?t.pagesRead/t.pages*100:0;i.innerHTML=`
                <div style="flex: 1;">
                    <h3 style="margin-bottom: var(--spacing-1); font-size: 1.125rem;">${t.title}</h3>
                    <p class="text-sm text-muted" style="margin-bottom: var(--spacing-4);">${t.author||"-"}</p>
                    
                    <div style="margin-bottom: var(--spacing-2); display: flex; justify-content: space-between; font-size: 0.75rem;">
                        <span class="text-muted">${t.pagesRead} / ${t.pages}</span>
                        <span class="text-muted">${Math.round(n)}%</span>
                    </div>
                    <div style="background: var(--surface-hover); height: 6px; border-radius: var(--radius-full); overflow: hidden; margin-bottom: var(--spacing-4);">
                        <div style="background: var(--accent-color); height: 100%; width: ${n}%;"></div>
                    </div>
                </div>
                
                <div class="flex gap-2" style="margin-top: auto; border-top: 1px solid var(--border-color); padding-top: var(--spacing-3);">
                    <button class="btn btn-outline" style="flex: 1; padding: var(--spacing-1);" id="edit-btn-${t.id}">
                        ${l.edit}
                    </button>
                    <button class="btn btn-outline" style="flex: 1; padding: var(--spacing-1); color: var(--danger-color);" id="del-btn-${t.id}">
                        ${l.trash}
                    </button>
                </div>
            `,i.querySelector(`#edit-btn-${t.id}`).addEventListener("click",()=>{j(t,()=>{this.renderGrid(this.searchInput.value),this.reRenderApp&&this.reRenderApp()})}),i.querySelector(`#del-btn-${t.id}`).addEventListener("click",()=>{C(s("deleteBook"),s("confirmDelete"),()=>{m.remove(t.id),h.show(s("bookDeleted"),"success"),this.renderGrid(this.searchInput.value),this.reRenderApp&&this.reRenderApp()})}),this.grid.appendChild(i)})}}function U(){const a=[{id:m.generateId(),title:"JavaScript: The Good Parts",author:"Douglas Crockford",pages:172,pagesRead:172,status:"completed",addedDate:new Date().toISOString()},{id:m.generateId(),title:"Clean Code",author:"Robert C. Martin",pages:464,pagesRead:120,status:"reading",addedDate:new Date().toISOString()},{id:m.generateId(),title:"Atomic Habits",author:"James Clear",pages:320,pagesRead:0,status:"wantToRead",addedDate:new Date().toISOString()}];E(a)}class K{constructor(e){this.reInitApp=e}render(){const e=document.createElement("div");e.className="settings flex",e.style.flexDirection="column",e.style.gap="var(--spacing-6)";const o=w("language"),t=w("theme");return e.innerHTML=`
            <div class="card" style="max-width: 600px;">
                <h3 style="margin-bottom: var(--spacing-4);">${s("settings")}</h3>
                
                <div class="flex" style="flex-direction: column; gap: var(--spacing-4);">
                    <div>
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-1); display: block;">${s("language")}</label>
                        <select class="input" id="setting-lang">
                            <option value="ar" ${o==="ar"?"selected":""}>العربية</option>
                            <option value="en" ${o==="en"?"selected":""}>English</option>
                        </select>
                    </div>
                    
                    <div>
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-1); display: block;">${s("system")}</label>
                        <select class="input" id="setting-theme">
                            <option value="dark" ${t==="dark"?"selected":""}>${s("dark")}</option>
                            <option value="light" ${t==="light"?"selected":""}>${s("light")}</option>
                        </select>
                    </div>
                    
                    <div style="margin-top: var(--spacing-4); padding-top: var(--spacing-4); border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: var(--spacing-3);">
                        <button class="btn btn-outline" id="btn-load-demo">
                            ${s("loadDemoData")}
                        </button>
                        <button class="btn btn-outline" style="color: var(--danger-color);" id="btn-reset-data">
                            ${s("resetData")}
                        </button>
                    </div>
                </div>
            </div>
        `,e.querySelector("#setting-lang").addEventListener("change",i=>{M("language",i.target.value),this.reInitApp()}),e.querySelector("#setting-theme").addEventListener("change",i=>{M("theme",i.target.value),this.reInitApp()}),e.querySelector("#btn-load-demo").addEventListener("click",()=>{C(s("loadDemoData"),s("confirmDemoOverwrite"),()=>{U(),h.show(s("demoDataLoaded"),"success"),setTimeout(()=>location.reload(),500)})}),e.querySelector("#btn-reset-data").addEventListener("click",()=>{C(s("resetData"),s("confirmDelete"),()=>{localStorage.clear(),h.show(s("resetData"),"success"),setTimeout(()=>location.reload(),500)})}),e}}class Z{constructor(e){this.reRenderApp=e,this.books=m.getAll().filter(o=>o.status==="reading"),this.selectedBookId=this.books.length>0?this.books[0].id:null,this.startTime=null,this.elapsedSeconds=0,this.timerInterval=null,this.isRunning=!1}render(){const e=document.createElement("div");if(e.className="timer-view flex",e.style.flexDirection="column",e.style.alignItems="center",e.style.justifyContent="center",e.style.minHeight="60vh",this.books.length===0)return e.innerHTML=`
                <div style="text-align: center; max-width: 400px;">
                    <div style="color: var(--text-muted); margin-bottom: var(--spacing-4); transform: scale(2);">${l.book}</div>
                    <h3 style="margin-bottom: var(--spacing-2);">${s("noReadingBooks")}</h3>
                </div>
            `,e;const o=this.books.map(t=>`<option value="${t.id}" ${t.id===this.selectedBookId?"selected":""}>${t.title}</option>`).join("");return e.innerHTML=`
            <div class="card flex" style="flex-direction: column; align-items: center; padding: var(--spacing-8); width: 100%; max-width: 400px;">
                <select id="timer-book-select" class="input" style="margin-bottom: var(--spacing-8); text-align: center; font-size: 1.1rem; font-weight: 800; text-transform: uppercase;">
                    ${o}
                </select>

                <div id="timer-display" style="font-size: 5rem; font-weight: 900; letter-spacing: -0.05em; line-height: 1; margin-bottom: var(--spacing-8); color: var(--accent-color); font-variant-numeric: tabular-nums;">
                    00:00
                </div>

                <div class="flex gap-4">
                    <button class="btn btn-outline" id="btn-timer-play" style="width: 60px; height: 60px; border-radius: var(--radius-full); padding: 0;">
                        ${l.play}
                    </button>
                    <button class="btn btn-outline" id="btn-timer-stop" style="width: 60px; height: 60px; border-radius: var(--radius-full); padding: 0; color: var(--danger-color); opacity: 0.5; pointer-events: none;">
                        ${l.square}
                    </button>
                </div>
            </div>
        `,this.display=e.querySelector("#timer-display"),this.btnPlay=e.querySelector("#btn-timer-play"),this.btnStop=e.querySelector("#btn-timer-stop"),this.selectBox=e.querySelector("#timer-book-select"),this.selectBox.addEventListener("change",t=>{this.selectedBookId=t.target.value}),this.btnPlay.addEventListener("click",()=>this.toggleTimer()),this.btnStop.addEventListener("click",()=>this.stopTimer()),e}updateDisplay(){const e=Math.floor(this.elapsedSeconds/60).toString().padStart(2,"0"),o=(this.elapsedSeconds%60).toString().padStart(2,"0");this.display.textContent=`${e}:${o}`}toggleTimer(){this.isRunning?(clearInterval(this.timerInterval),this.isRunning=!1,this.btnPlay.innerHTML=l.play,this.display.style.opacity="0.5"):(this.isRunning=!0,this.btnPlay.innerHTML=l.pause,this.display.style.opacity="1",this.btnStop.style.opacity="1",this.btnStop.style.pointerEvents="auto",this.timerInterval=setInterval(()=>{this.elapsedSeconds++,this.updateDisplay()},1e3))}stopTimer(){if(!this.isRunning&&this.elapsedSeconds===0)return;clearInterval(this.timerInterval),this.isRunning=!1;const e=Math.ceil(this.elapsedSeconds/60),o=m.getById(this.selectedBookId),t=`
            <div style="text-align: center;">
                <p style="margin-bottom: var(--spacing-4); font-size: 1.2rem; font-weight: 800; text-transform: uppercase;">
                    <span style="color: var(--accent-color); font-size: 2rem;">${e}</span> ${s("minutes")}
                </p>
                <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("howManyPages")}</label>
                <input type="number" id="session-pages-input" class="input" style="text-align: center; font-size: 1.5rem;" value="${o.pagesRead}" min="${o.pagesRead}" max="${o.pages}">
            </div>
        `;S(s("sessionEnded"),t,[{label:s("cancel"),onClick:i=>{this.resetTimer(),i()}},{label:s("save"),primary:!0,onClick:i=>{const n=parseInt(document.getElementById("session-pages-input").value,10);if(n>=o.pagesRead&&n<=o.pages){const r=T();r.push({id:Date.now().toString(),bookId:o.id,date:new Date().toISOString(),durationMinutes:e,pagesDelta:n-o.pagesRead}),O(r),m.update(o.id,{pagesRead:n}),h.show(s("sessionSaved"),"success"),this.resetTimer(),i()}else h.show(s("pagesReadValidation"),"danger")}}])}resetTimer(){this.elapsedSeconds=0,this.updateDisplay(),this.btnPlay.innerHTML=l.play,this.btnStop.style.opacity="0.5",this.btnStop.style.pointerEvents="none",this.display.style.opacity="1"}}class X{constructor(){this.books=m.getAll(),this.sessions=T()}render(){const e=document.createElement("div");e.className="statistics flex",e.style.flexDirection="column",e.style.gap="var(--spacing-6)";const o=this.books.length,t=this.books.reduce((c,p)=>c+(p.pagesRead||0),0),i=this.sessions.reduce((c,p)=>c+(p.durationMinutes||0),0),n={};this.books.forEach(c=>{const p=c.category||"Other";n[p]=(n[p]||0)+1});const r=Object.entries(n).sort((c,p)=>p[1]-c[1]),g=r.length>0?r[0][1]:1;return e.innerHTML=`
            <div class="grid grid-cols-3 gap-6">
                <div class="card flex" style="flex-direction: column; align-items: center; text-align: center;">
                    <div style="color: var(--accent-color); margin-bottom: var(--spacing-2);">${l.book}</div>
                    <h2 style="font-size: 3rem; margin-bottom: var(--spacing-1);">${o}</h2>
                    <span class="text-muted">${s("totalBooks")}</span>
                </div>
                <div class="card flex" style="flex-direction: column; align-items: center; text-align: center;">
                    <div style="color: var(--accent-color); margin-bottom: var(--spacing-2);">${l.bookOpen}</div>
                    <h2 style="font-size: 3rem; margin-bottom: var(--spacing-1);">${t}</h2>
                    <span class="text-muted">${s("pagesRead")}</span>
                </div>
                <div class="card flex" style="flex-direction: column; align-items: center; text-align: center;">
                    <div style="color: var(--accent-color); margin-bottom: var(--spacing-2);">${l.clock}</div>
                    <h2 style="font-size: 3rem; margin-bottom: var(--spacing-1);">${i}</h2>
                    <span class="text-muted">${s("totalReadingTime")} (${s("minutes")})</span>
                </div>
            </div>

            <div class="card" style="margin-top: var(--spacing-4);">
                <h3 style="margin-bottom: var(--spacing-6); display: flex; align-items: center; gap: var(--spacing-2);">
                    ${l.chart} ${s("booksByCategory")}
                </h3>
                <div class="flex" style="flex-direction: column; gap: var(--spacing-4);">
                    ${r.length===0?`<p class="text-muted">${s("noBooks")}</p>`:""}
                    ${r.map(([c,p])=>`
                        <div class="flex items-center gap-4">
                            <span class="text-sm font-bold uppercase tracking-widest" style="width: 120px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${c}</span>
                            <div style="flex: 1; height: 12px; background: var(--surface-hover); position: relative;">
                                <div style="position: absolute; top: 0; inline-size: ${p/g*100}%; inset-inline-start: 0; height: 100%; background: var(--accent-color);"></div>
                            </div>
                            <span class="text-sm font-bold" style="width: 30px; text-align: end;">${p}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        `,e}}class ee{constructor(){this.quotes=Q(),this.books=m.getAll()}render(){const e=document.createElement("div");e.className="quotes-view",e.style.padding="var(--spacing-6)",e.style.height="100%",e.style.display="flex",e.style.flexDirection="column",e.style.gap="var(--spacing-6)",e.style.overflowY="auto";const o=document.createElement("div");o.className="flex items-center justify-between",o.innerHTML=`
            <h2>${s("quotesAndNotes")}</h2>
            <button class="btn btn-primary" id="btn-add-quote">${l.quote} ${s("addQuote")}</button>
        `,e.appendChild(o);const t=document.createElement("div");return t.className="grid grid-cols-3 gap-6",this.quotes.length===0?t.innerHTML=`<div style="grid-column: 1 / -1; text-align: center; margin-top: 50px; color: var(--text-muted);">
                <div style="transform: scale(2); margin-bottom: var(--spacing-4);">${l.quote}</div>
                <p>${s("noQuotes")}</p>
            </div>`:t.innerHTML=this.quotes.map(i=>{const n=this.books.find(r=>r.id===i.bookId);return`
                    <div class="card flex" style="flex-direction: column; gap: var(--spacing-4); justify-content: space-between; border-inline-start: 4px solid var(--accent-color);">
                        <p style="font-style: italic; font-size: 1.1rem; line-height: 1.6;">"${i.text}"</p>
                        <div class="flex items-center justify-between" style="border-top: 1px solid var(--border-color); padding-top: var(--spacing-2);">
                            <span class="text-sm font-bold uppercase tracking-widest text-muted">${n?n.title:"-"}</span>
                            <button class="btn btn-outline btn-delete-quote" data-id="${i.id}" style="padding: 4px; border: none; color: var(--danger-color);">${l.trash}</button>
                        </div>
                    </div>
                `}).join(""),e.appendChild(t),e.querySelector("#btn-add-quote").addEventListener("click",()=>this.showAddQuoteModal(e)),e.addEventListener("click",i=>{const n=i.target.closest(".btn-delete-quote");n&&this.deleteQuote(n.dataset.id,e)}),e}showAddQuoteModal(e){if(this.books.length===0){h.show(s("noBooks"),"danger");return}const o=this.books.map(i=>`<option value="${i.id}">${i.title}</option>`).join(""),t=`
            <div class="flex" style="flex-direction: column; gap: var(--spacing-4);">
                <div>
                    <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("title")}</label>
                    <select class="input" id="quote-book-select">${o}</select>
                </div>
                <div>
                    <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${s("quoteText")}</label>
                    <textarea class="input" id="quote-text-input" placeholder="..." required></textarea>
                </div>
            </div>
        `;S(s("addQuote"),t,[{label:s("cancel"),onClick:i=>i()},{label:s("saveQuote"),primary:!0,onClick:i=>{const n=document.getElementById("quote-book-select").value,r=document.getElementById("quote-text-input").value.trim();r&&(this.quotes.push({id:Date.now().toString(),bookId:n,text:r}),I(this.quotes),e.parentNode&&e.replaceWith(this.render()),i())}}])}deleteQuote(e,o){this.quotes=this.quotes.filter(i=>i.id!==e),I(this.quotes),o.parentNode&&o.replaceWith(this.render())}}let u="dashboard";function P(){te(),_(),x()}function x(){const a=document.getElementById("app");a.innerHTML=`
        <nav class="sidebar">
            <div class="sidebar-brand" style="font-weight: 900; font-size: 2rem; display: flex; align-items: center; gap: var(--spacing-3); text-transform: uppercase; letter-spacing: -0.05em;">
                ${l.bookOpen} ${s("appName")}
            </div>
            <div class="nav-links">
                <button class="btn ${u==="dashboard"?"btn-primary":"btn-outline"}" data-view="dashboard">
                    ${s("dashboard")}
                </button>
                <button class="btn ${u==="library"?"btn-primary":"btn-outline"}" data-view="library">
                    ${s("library")}
                </button>
                <button class="btn ${u==="timer"?"btn-primary":"btn-outline"}" data-view="timer">
                    ${s("readingSession")}
                </button>
                <button class="btn ${u==="quotes"?"btn-primary":"btn-outline"}" data-view="quotes">
                    ${s("quotesAndNotes")}
                </button>
                <button class="btn ${u==="statistics"?"btn-primary":"btn-outline"}" data-view="statistics">
                    ${s("statistics")}
                </button>
                <button class="btn ${u==="settings"?"btn-primary":"btn-outline"}" data-view="settings">
                    ${s("settings")}
                </button>
            </div>
        </nav>
        <main class="main-content">
            <header class="top-bar">
                <h2 id="page-title">${s(u)}</h2>
                <button class="btn btn-primary" id="btn-add-book">
                    ${l.plus} ${s("addBook")}
                </button>
            </header>
            <div id="view-container" class="page-content"></div>
        </main>
    `,document.querySelectorAll("[data-view]").forEach(o=>{o.addEventListener("click",t=>{u=t.currentTarget.getAttribute("data-view"),x()})}),document.getElementById("btn-add-book").addEventListener("click",()=>{j(null,()=>x())});const e=document.getElementById("view-container");u==="dashboard"?e.appendChild(new F().render()):u==="quotes"?e.appendChild(new ee().render()):u==="library"?e.appendChild(new J(()=>x()).render()):u==="timer"?e.appendChild(new Z(()=>x()).render()):u==="statistics"?e.appendChild(new X().render()):u==="settings"&&e.appendChild(new K(()=>P()).render())}function te(){const a=w("theme");document.body.className=`theme-${a}`}document.addEventListener("DOMContentLoaded",()=>{P()});
