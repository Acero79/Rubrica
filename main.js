let contactsWrapper = document.querySelector('#contactsWrapper');
let showContactsBtn = document.querySelector('#showContactsBtn');
let addContactBtn = document.querySelector('#addContactBtn');
let nameImput = document.querySelector('#nameImput');
let numberImput = document.querySelector('#numberImput');
let removeContactBtn = document.querySelector('#removeContactBtn');
let modcontactBtn = document.querySelector('#modContactBtn');

let check=false;

const rubrica = {
    lista_contatti: [
        { contact_name: 'Carlo', phone_number: 32000000 },
        { contact_name: 'Sara', phone_number: 33000000 },
        { contact_name: 'Giulio', phone_number: 34000000 },
    ],

    showContacts: function () {
    contactsWrapper.innerHTML = '';
    this.lista_contatti.forEach((contatto) => {
        let div = document.createElement('div');
        div.classList.add('card-custom');
        div.innerHTML = `
            <p class="lead">${contatto.contact_name}</p>
            <p>${contatto.phone_number}</p>
            <i class="fa-solid fa-trash-can icon"></i>
        `;
        contactsWrapper.appendChild(div);

       });

    let icons = document.querySelectorAll('.icon');
    icons.forEach((icona, i)=>{
        icona.addEventListener('click',()=>{
            this.lista_contatti.splice(i,1);
            this.showContacts();
        });
    });
    },

    addContact : function (newName, newNumber){
        if(newName && newNumber){
            this.lista_contatti.push({ contact_name: newName, phone_number: newNumber });
        this.showContacts();
        if(check==false){
            check=true;
            showContactsBtn.innerHTML='Nascondi contatti';
        }
        }  else{alert('Devi inserire nome e numero')

        } 

    },

    removeContact : function (removedName){
        let names = this.lista_contatti.map((contatto)=> contatto.contact_name);
        let index = names.indexOf(removedName);
        if(index>=0){
            this.lista_contatti.splice(index, 1);
            this.showContacts();
        }

    },

    modContact: function (nomeDaModificare, nuovoNumero) {
    let trovato = false;
    this.lista_contatti.forEach((contatto) => {
        if (contatto.contact_name === nomeDaModificare) {
            contatto.phone_number = nuovoNumero;
            trovato = true;
        }
    });

    if (trovato) {
        this.showContacts();
        alert(`Contatto "${nomeDaModificare}" aggiornato con successo.`);
    } else {
        alert(`Contatto "${nomeDaModificare}" non trovato.`);
    }
}

};


showContactsBtn.addEventListener('click', () => {
    if(check==false)
        {rubrica.showContacts();
            check=true;
            showContactsBtn.innerHTML='Nascondi contatti';
        }else {
            contactsWrapper.innerHTML = '';
            check=false; 
            showContactsBtn.innerHTML='Mostra contatti';
        }
});

addContactBtn.addEventListener('click', () => {
    rubrica.addContact(nameImput.value, numberImput.value);
    nameImput.value='';
    numberImput.value='';
    
});

removeContactBtn.addEventListener('click', ()=>{
    rubrica.removeContact(nameImput.value);
     if(index>=0){
            this.lista_contatti.splice(index, 1);
            this.showContacts();
        }

});

modcontactBtn.addEventListener('click', () => {
    const nome = nameImput.value.trim();
    const numero = numberImput.value.trim();

    if (nome && numero) {
        rubrica.modContact(nome, numero);
        nameImput.value = '';
        numberImput.value = '';
    } else {
        alert('Inserisci sia il nome che il nuovo numero.');
    }
});




