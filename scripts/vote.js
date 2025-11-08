// Скрипт для мобильного меню, открытия формы и модалки претендента
(function(){
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.getElementById("mobileClose");
  const participateBtnMobile = document.getElementById("participateBtnMobile");

  const modal = document.getElementById("modal");
  const closeModalBtn = document.getElementById("closeModal");
  const participateBtn = document.getElementById("participateBtn");

  function openMobile(){
    mobileMenu.classList.add("active");
    mobileMenu.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
  }
  function closeMobile(){
    mobileMenu.classList.remove("active");
    mobileMenu.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }

  if(burger){
    burger.addEventListener("click", ()=> {
      if(mobileMenu.classList.contains("active")) closeMobile(); else openMobile();
    });
  }
  if(mobileClose) mobileClose.addEventListener("click", closeMobile);
  document.querySelectorAll(".mobile-link").forEach(a=>a.addEventListener("click", closeMobile));

  if(participateBtnMobile){
    participateBtnMobile.addEventListener("click", (e)=>{
      e.preventDefault();
      closeMobile();
      if(modal){
        modal.classList.add("active");
        modal.setAttribute("aria-hidden","false");
        document.body.style.overflow="hidden";
        if(closeModalBtn) closeModalBtn.focus();
      }
    });
  }

  if(participateBtn){
    participateBtn.addEventListener("click", (e)=>{
      e.preventDefault();
      if(modal){
        modal.classList.add("active");
        modal.setAttribute("aria-hidden","false");
        document.body.style.overflow="hidden";
        if(closeModalBtn) closeModalBtn.focus();
      }
    });
  }
  if(closeModalBtn){
    closeModalBtn.addEventListener("click", ()=>{
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden","true");
      document.body.style.overflow="";
    });
  }

  // Escape handling
  document.addEventListener("keydown", (e)=>{
    if(e.key === "Escape"){
      if(mobileMenu && mobileMenu.classList.contains("active")) closeMobile();
      if(modal && modal.classList.contains("active")){ modal.classList.remove("active"); modal.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
      if(personModal && personModal.classList.contains("show")) closePersonModal();
    }
  });

  // PERSON MODAL
  const personModal = document.getElementById("personModal");
  const personClose = document.getElementById("personClose");
  const personPhoto = document.getElementById("personPhoto");
  const personName = document.getElementById("personName");
  const personRole = document.getElementById("personRole");
  const voteBtn = document.getElementById("voteBtn");
  const moreBtn = document.getElementById("moreBtn");

  function openPersonModal(data){
    if(!personModal) return;
    personPhoto.src = data.img || "assets/images/user-default.png";
    personName.textContent = data.name || "—";
    personRole.textContent = data.role || "";
    if(moreBtn){
      // если есть ссылка на профиль, можно использовать data.profile
      if(data.profile) moreBtn.href = data.profile;
      else moreBtn.href = "#";
    }
    personModal.classList.add("show");
    personModal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
  }
  function closePersonModal(){
    personModal.classList.remove("show");
    personModal.setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".rank").forEach(card => {
    card.addEventListener("click", ()=> {
      const data = {
        name: card.dataset.name || card.querySelector(".name")?.textContent || "—",
        role: card.dataset.role || "",
        img: card.dataset.img || card.querySelector("img")?.src || "assets/images/user-default.png",
        profile: card.dataset.profile || ""
      };
      openPersonModal(data);
    });
  });

  if(personClose) personClose.addEventListener("click", closePersonModal);
  if(personModal){
    personModal.addEventListener("click", (e)=>{
      // закрываем при клике по backdrop
      if(e.target.classList.contains("person-modal-backdrop")) closePersonModal();
    });
  }

  // Голосование (заглушка)
  if(voteBtn){
    voteBtn.addEventListener("click", async ()=>{
      voteBtn.disabled = true;
      voteBtn.textContent = "Сохранение...";
      // Здесь можно отправить fetch на ваш бэкенд. Пока заглушка:
      setTimeout(()=>{
        voteBtn.textContent = "Спасибо — голос учтён";
        voteBtn.style.background = "#4caf50";
        // блокируем кнопку
        voteBtn.disabled = true;
        // Закрыть через 1.2 с
        setTimeout(closePersonModal, 1200);
      }, 900);
    });
  }

})();