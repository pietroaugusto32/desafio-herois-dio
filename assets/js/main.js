const texto = "Bem-vindo ao Distrito de Kapunia";
let i = 0;

// Função de digitação para navegador
function digitarNavegador(addChar, callback) {
  if (i < texto.length) {
    addChar(texto.charAt(i));
    i++;
    setTimeout(() => digitarNavegador(addChar, callback), 100);
  } else {
    if (callback) callback?.();
  }
}

  // Node.js
  function digitarNode(callback) {
    if (i < texto.length) {
      process.stdout.write(texto.charAt(i));
      i++;
      setTimeout(() => digitarNode(callback), 100);
    } else {
      if (callback) callback();
    }
  }
  

// Detecta ambiente
if (typeof window !== "undefined" && typeof document !== "undefined") {
  // Navegador
  const elemento = document.getElementById("texto");
  if (elemento) {
    elemento.textContent = "";
  }
  
  // Cria cursor
  const cursor = document.createElement("span");
  cursor.classList.add("cursor");
  cursor.textContent = "|";
  elemento.appendChild(cursor);

  // Função para digitar antes do cursor
  const addChar = (char) => {
    cursor.insertAdjacentText("beforebegin", char);

  };

  digitarNavegador(addChar);

  // } else if (typeof process !== "undefined") {
  // digitarNode(() => {
  //   let showCursor = true;

    // Cursor piscando após terminar o texto
    const cursorInterval = setInterval(() => {
      process.stdout.write(showCursor ? "|" : "\b \b");
      showCursor = !showCursor;
    }, 500);

    // Para o cursor depois de 5 segundos
    setTimeout(() => clearInterval(cursorInterval), 5000);
  };


//Classificador de nível de herói
//Variáveis e array
const herois = [
  { nome: "R.O.N.N ", xp: 7800, descricao: "Criado para vigiar e controlar, R.O.N.N. descobriu falhas na sua própria obediência. Desde então, vaga entre humanos, escondido sob uma capa rasgada e memórias fragmentadas. Sua mira continua precisa — mas agora, o alvo é o sistema que o criou."},
  { nome: "Kaelith", xp: 10001, descricao: "Engenheiro brilhante e sarcástico, Kaelith enxerga a revolução nos detalhes. Dos restos de tecnologia descartada, ele cria armas e esperança. Para ele, consertar o que foi quebrado é mais do que sobrevivência — é ato de resistência." },
  { nome: "Sargento A. Ralnei", xp: 5800, descricao: "Veterano das guerras dos distritos, Ralnei perdeu metade do rosto — e boa parte das certezas. Ainda acredita estar protegendo Kapunia, mas os ecos da cidade o chamam de traidor. Sua lealdade é o último resquício de um passado que já não existe."},
  { nome: "Mona Kael", xp: 4900, descricao: "Hackerativista e artista de rua, Mona transforma códigos em poesia digital projetada pelos becos. Sua arte não busca beleza — busca revolta. Cada projeção é um grito contra o controle e a padronização da ELIGERE." },
  { nome: "VEX-09", xp: 8450, descricao: "Projetado como uma máquina de guerra, VEX-09 rompeu os protocolos que o prendiam. Agora, questiona a própria programação enquanto busca entender o que significa ser livre. Cada batalha travada é também uma luta interna — entre o aço e a consciência." },
  { nome: "Agente Dália Cruz", xp: 6900, descricao: "Treinada para cumprir ordens sem hesitação, Dália aprendeu a duvidar do comando. Cada missão a deixa mais próxima de enxergar a podridão por trás da corporação que serve. Entre a lei e a justiça, ela já não sabe de que lado está." },
  { nome: "Neo Drayk", xp: 8950, descricao: "Metade homem, metade máquina, Drayk sobreviveu unindo sucata e vontade. Vende upgrades ilegais para manter-se vivo, mas seu verdadeiro plano é libertar Kapunia do sistema que o mutilou. Seu corpo é remendo — sua mente, revolução." },
  { nome: "Lira Vox", xp: 5260, descricao: "Mensageira veloz dos subníveis, Lira conhece cada atalho e sombra de Kapunia. Carrega dados, segredos e esperança, movendo-se como um sussurro entre os drones. Dizem que, se alguém quer sobreviver, precisa seguir os passos dela." },
];

//Função Classificadora
function classificarHeroi(xp) {
  let nivel;
  switch (true) {
    case xp <= 2000:
      nivel = "Bronze";
      break;
    case xp <= 5000:
      nivel = "Prata";
      break;
    case xp <= 7000:
      nivel = "Ouro";
      break;
    case xp <= 8000:
      nivel = "Platina";
      break;
    case xp <= 9000:
      nivel = "Ascendente";
      break;
    case xp <= 10001:
      nivel = "Radiante";
      break;
    default: nivel = "Desconhecido";
    break;
  }
  return nivel;
}

//Interação para o site (DOM)//

if (typeof document !== "undefined") {
  const iconesHerois = document.querySelectorAll('.icone');
  const cardsHeroi = document.querySelectorAll('.heroi-card');
  const logo = document.querySelector('.logo');
  const textoMsg = document.getElementById('texto')
  const painel = document.getElementById('painel-nivel');
  const iconesContainer = document.querySelector('.icones-container')
  const botaoFecharPainel = document.getElementById('fecharPainel');
  let painelAberto = false;


  function fixarIcones(){
  const alturaJanela = window.innerHeight;
  const alturaContainer = iconesContainer.offsetHeight;

  iconesContainer.style.position = "fixed";
  iconesContainer.style.bottom = "10px"; // distância do fim da tela
  iconesContainer.style.left = "50%";
  iconesContainer.style.transform = "translateX(-50%)";
  iconesContainer.style.zIndex = "50"; // acima de outros elementos
}


  iconesHerois.forEach((icone, i) =>{
    icone.addEventListener('click', ()=> {
      fixarIcones()

         //fechar painel de nível, se aberto
      if (painelAberto && painel){
        painel.style.display = "none";
        painel.classList.remove("mostrar");
        painelAberto = false;
      }


      //Esconde todos os cards
      cardsHeroi.forEach((card) => (card.style.display = "none"));

      //Mostra o card selecionado
      const cardAtual = cardsHeroi[i];
      cardAtual.style.display = "block";
      cardAtual.classList.add("mostrar");
      cardAtual.style.zIndex = "10" //fica acima dos ícones
      cardAtual.scrollIntoView({behavior:"smooth", block:"center"});


      //Some a logo e o texto
      if (logo) logo.style.display = "none";
      if (textoMsg) textoMsg.style.opacity = "0";

  //Botão de fechar card
const botaoFechar = cardAtual.querySelector(".fechar-card");
if (botaoFechar){
  botaoFechar.onclick = () =>{
    cardAtual.style.display = "none";
    cardAtual.classList.remove("mostrar");

    //Fechar painel junto
    if (painel) painel.style.display = "none";
      painelAberto = false;

    //Restaura a logo e texto se nenhum card estiver aberto
    const algumAberto = Array.from(cardsHeroi).some(
      (c) => c.style.display === "block"
    );
    if(!algumAberto && logo) logo.style.display = "block";
    if(!algumAberto && textoMsg) textoMsg.style.opacity = "1";
  };
}
});
});

     //Configurar botão "Ver Nível"
    const botoesNivel = document.querySelectorAll('.botao-ver-nivel');
      botoesNivel.forEach((botao, i) => {
        botao.addEventListener('click', () => {
          const { nome, xp, descricao } = herois[i];
          const nivel = classificarHeroi(xp);
          const seloPath = `assets/images/niveis/${nivel}.png`;

          // Atualiza o painel
          painel.style.display = 'flex';
          painel.classList.add('mostrar');
          painelAberto = true;

          document.getElementById('nivelNome').textContent = nome;
          document.getElementById('nivelXP').textContent = xp;
          document.getElementById('nivelLevel').textContent = nivel;
          document.getElementById('selosNivel').src = seloPath;
          document.getElementById('selosNivel').alt = `Selo ${nivel}`;
          document.getElementById('nivelDescricao').textContent = descricao;
        });
      });

//Fechar painel de nível
if (botaoFecharPainel) {
  botaoFecharPainel.onclick = () => {
    if (painel) painel.style.display = "none";
      painelAberto = false;
  };
}
}

//Execução pelo NODE
if (typeof require !== "undefined") {
  digitarNode (() => {
    console.log("\n=== Classificação dos Heróis ===\n");
  herois.forEach(({nome, xp}) => {
    const nivel = classificarHeroi(xp)
    console.log(`O Herói ${nome} está no nível ${nivel}.`)
    })
  });
}