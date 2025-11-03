function getById(id){ return document.getElementById(id); }

// --- Login check ---
const logoutBtn = getById("logoutBtn");
if(logoutBtn){
  const loggedIn = localStorage.getItem("loggedIn");
  const userName = localStorage.getItem("userName");

  if(loggedIn!=="true"){
    window.location.href="index.html";
  }

  logoutBtn.addEventListener("click",()=>{
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("loggedIn");
    window.location.href="index.html";
  });

  // --- Usuários simulados ---
  const usersSimulados = [
    {name:"Ana Silva", username:"ana_silva", avatar:"https://i.pravatar.cc/50?img=1", post:"🌅 Bom dia! Curtindo o sol."},
    {name:"Carlos Souza", username:"carlos_souza", avatar:"https://i.pravatar.cc/50?img=2", post:"Meu novo projeto de código está incrível! 💻"},
    {name:"Mariana Lima", username:"mariana_lima", avatar:"https://i.pravatar.cc/50?img=3", post:"Receita de bolo de chocolate 🍫😋"},
    {name:"Pedro Oliveira", username:"pedro_oliveira", avatar:"https://i.pravatar.cc/50?img=4", post:"Treino concluído! 💪"},
    {name:"Julia Fernandes", username:"julia_fernandes", avatar:"https://i.pravatar.cc/50?img=5", post:"Foto da viagem 🌍✈️"}
  ];

  // --- Feed ---
  const feedDiv = getById("feed");
  function renderFeed(){
    feedDiv.innerHTML="";
    feedDiv.innerHTML+=`<h3>Olá, <span style="color:#007bff">${userName}</span>! 💙</h3>`;
    usersSimulados.forEach(u=>{
      feedDiv.innerHTML+=`
        <div class="post">
          <div class="post-header">
            <img src="${u.avatar}" class="avatar" />
            <strong>${u.name}</strong> <span>@${u.username}</span>
          </div>
          <p class="post-text">${u.post}</p>
        </div>
      `;
    });
  }
  renderFeed();

  // --- Explorar ---
  const exploreGrid = getById("exploreGrid");
  const exploreImages = [
    "https://picsum.photos/150/150?random=1",
    "https://picsum.photos/150/150?random=2",
    "https://picsum.photos/150/150?random=3",
    "https://picsum.photos/150/150?random=4",
    "https://picsum.photos/150/150?random=5",
    "https://picsum.photos/150/150?random=6"
  ];

  function renderExplore(){
    exploreGrid.innerHTML="";
    exploreImages.forEach(img=>{
      exploreGrid.innerHTML+=`<div class="explore-item"><img src="${img}" /></div>`;
    });
  }

  // --- Mensagens ---
  const chatList = getById("chatList");
  const mensagensSimuladas = [
    {from:"Ana Silva", message:"Oi! Tudo bem?"},
    {from:"Carlos Souza", message:"Quer ver meu projeto novo?"},
    {from:"Mariana Lima", message:"Vou te enviar a receita do bolo."}
  ];

  function renderMensagens(){
    chatList.innerHTML="";
    mensagensSimuladas.forEach(m=>{
      chatList.innerHTML+=`<li><strong>${m.from}:</strong> ${m.message}</li>`;
    });
  }

  // --- Notificações ---
  const notificationList = getById("notificationList");
  const notificacoesSimuladas = [
    "Ana Silva curtiu sua foto.",
    "Carlos Souza comentou no seu post.",
    "Pedro Oliveira começou a seguir você."
  ];

  function renderNotifications(){
    notificationList.innerHTML="";
    notificacoesSimuladas.forEach(n=>{
      notificationList.innerHTML+=`<li>${n}</li>`;
    });
  }

  // --- Navegação ---
  const feedBtn = getById("feedBtn");
  const exploreBtn = getById("exploreBtn");
  const messagesBtn = getById("messagesBtn");
  const notificationsBtn = getById("notificationsBtn");
  const exploreDiv = getById("explore");
  const messagesDiv = getById("messages");
  const notificationsDiv = getById("notifications");

  feedBtn.addEventListener("click",()=>{
    feedDiv.style.display="block";
    exploreDiv.style.display="none";
    messagesDiv.style.display="none";
    notificationsDiv.style.display="none";
  });

  exploreBtn.addEventListener("click",()=>{
    feedDiv.style.display="none";
    exploreDiv.style.display="grid";
    messagesDiv.style.display="none";
    notificationsDiv.style.display="none";
    renderExplore();
  });

  messagesBtn.addEventListener("click",()=>{
    feedDiv.style.display="none";
    exploreDiv.style.display="none";
    messagesDiv.style.display="block";
    notificationsDiv.style.display="none";
    renderMensagens();
  });

  notificationsBtn.addEventListener("click",()=>{
    feedDiv.style.display="none";
    exploreDiv.style.display="none";
    messagesDiv.style.display="none";
    notificationsDiv.style.display="block";
    renderNotifications();
  });
}
