const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

/*
Dato un array di oggetti rappresentante un team di un’azienda, creare una pagina dedicata in cui mostrare una card per ciascun componente.
 
 Bonus

Rendere l’esercizio responsive, mandando a capo le card
Aggiungere un form di aggiunta membri che permetta di visualizzare il nuovo membro sulla pagina
*/

/*
1)prendo dal DOM il .card-container e lo salvo in una variabile

2)creo una funzione che crea la card, passando i dati
3)nella funzione:
  -creo un div con classe .card

  -creo un div con classe .card-image
  -creo img e lo appendp al parent .card-image

  -creo un div con classe .card-body

  -creo elemento con classe .card-name
  -creo elemento con classe .card-role
  -creo elemento con classe.card-email

  -appendo name, role e email a .card-body

  -appendo card-image e card-body alla .card
  -appendo poi card al parent card-container

4)ciclo l'array teamMembers e per ogni membro chiamo la funzione crea la card
*/
const cardContainer = document.querySelector(".card-container")

function creaCard (name, role, email, img) {
  
  let card = document.createElement("div")
  card.classList.add("card")

  let cardImage = document.createElement("div")
  cardImage.classList.add("card-image")
  let memberImage = document.createElement("img")
  memberImage.src = img

  cardImage.appendChild(memberImage)

  let cardBody = document.createElement("div")
  cardBody.classList.add("card-body")

  let cardName = document.createElement("h5")
  cardName.classList.add("card-name")
  cardName.innerText = name

  let cardRole = document.createElement("p")
  cardRole.classList.add("card-role")
  cardRole.innerText = role

  let cardEmail = document.createElement("p")
  cardEmail.classList.add("card-email")
  cardEmail.innerText = email

  cardBody.appendChild(cardName)
  cardBody.appendChild(cardRole)
  cardBody.appendChild(cardEmail)
  
  card.appendChild(cardImage)
  card.appendChild(cardBody)

  cardContainer.appendChild(card)
  
}

for(let i = 0; i < teamMembers.length; i++) {
  
  const member = teamMembers[i]

  creaCard(member.name, member.role, member.email, member.img)
}

//BONUS -> form

/*
1) prendo dal DOM il form e tutti gli input salvandoli in variabili
2) definisco la funzione per l'evento submit sul form, aggiungo preventDefault() e leggo i valori degli input 
3) creo un nuovo oggetto membro al quale passo i valori degli input
4) aggiungo il nuovo oggetto all'array teamMembers per aggiornare i dati
5) chiamo la funzione creaCard, passando come parametri i dati del nuovo oggetto 
*/

const form = document.querySelector("form")

let newName = document.getElementById("new-name")
let newRole = document.getElementById("new-role")
let newEmail = document.getElementById("new-email")
let newImage = document.getElementById("image")

form.addEventListener('submit', 
  function newMember (e) {
    e.preventDefault()

    let nameForm = newName.value 
    let roleForm = newRole.value
    let emailForm = newEmail.value
    let imageForm = newImage.value

    const newObject = {
      name: nameForm,
      role: roleForm,
      email: emailForm,
      img: imageForm
    }

    teamMembers.push(newObject)

    creaCard(newObject.name, newObject.role, newObject.email, newObject.img)

    form.reset()
  }
)