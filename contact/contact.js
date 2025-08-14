// Navbar 
const nav = document.getElementById('nav');
const overlay = document.getElementById('overlay')
const body = document.body
const shoppingDesktop = document.getElementById('shoppingDesktop')
const Cart = document.getElementById('Cart')

const bars = document.getElementById('bars').addEventListener('click', _ => {
    nav.classList.add('active')
    nav.classList.remove('hide')
    overlay.style.cssText = ` display: block;`
    body.style.overflow = 'hidden'

});

const close = document.getElementById('close').addEventListener('click', _ => {
    nav.classList.add('hide')
    overlay.style.cssText = ` display: none;`
    body.style.overflow = 'auto'
});

overlay.onclick = function () {
    nav.classList.add('hide')
    overlay.style.cssText = ` display: none;`
    body.style.overflow = 'auto'

}



//Regular Expration

let inp_search = document.getElementById('inp_search')
let button_sign = document.getElementById('button_sign')
let message_erorrEmail = document.getElementById('message_erorrEmail')
const overlay2 = document.getElementById('overlay2')
let btn_ok = document.getElementById('btn_ok')



const regex = /^([a-zA-Z0-9._%-]+@[a-zA-Z.-]+\.[a-zA-Z]{2,6})*$/gm

button_sign.addEventListener('click', function () {
    if (regex.test(inp_search.value) === false || inp_search.value === '') {
        message_erorrEmail.classList.add('activemessage_inpEmail')
        overlay2.style.cssText = ` display: block;`
        body.style.overflow = 'hidden'
    }

    else {
        inp_search.value = ''
    }
}

)
btn_ok.addEventListener('click', _ => {
    message_erorrEmail.classList.remove('activemessage_inpEmail')
    overlay2.style.cssText = ` display: none;`
    body.style.overflow = 'auto'

})

//  form contact
const register = document.getElementById('register')
const inpUserName = document.getElementById('inpUserName')
const inpEmail = document.getElementById('inpEmail')
const textarea = document.getElementById('textarea')
const Sumbit = document.getElementById('Sumbit')
const Notice = document.getElementById('Notice')
const done = document.getElementById('done')






let regexvalidEmail = /^[a-zA-Z0-9._%-]+@[a-zA-Z.-]+\.[a-zA-Z]{2,6}$/;
let regexvalidUserName = /^[a-zA-Zأ-يء-]+(?: [a-zA-Zأ-يء-]+)*$/;



// emailjs
Sumbit.onclick = function sendMail() {
   if (inpUserName.value !== '' && textarea.value !== '' && inpEmail.value !== '' && regexvalidUserName.test(inpUserName.value) == true && regexvalidEmail.test(inpEmail.value) == true) {
  var params = {
        inpUserName: document.getElementById("inpUserName").value,
        inpEmail: document.getElementById("inpEmail").value,
        textarea: document.getElementById("textarea").value,
    };

    const serviceID = "service_ief82z8";
    const templateID = "template_6ovjyny";

    emailjs.send(serviceID, templateID, params)
        .then(res => {
             console.log(res)
            done.style.display = 'block'

             setTimeout(function(){
                 done.style.display = 'none'
                
             }, 3000)

            
            Notice.style.display = 'none'

        })
        .catch(err => console.log(err));

       event.preventDefault()
       inpEmail.style.cssText = `solid #f2f2f2 1px;`
       inpUserName.style.cssText = `solid #f2f2f2 1px;`
       textarea.style.cssText = `solid #f2f2f2 1px;`
       Notice.style.display = 'none'

       inpUserName.value = ''
       inpEmail.value = ''
       textarea.value = ''

    }
  else {

        inpEmail.style.cssText = ` border: solid 1px #ad1e1e;`
        inpUserName.style.cssText = ` border: solid 1px #ad1e1e;`
        textarea.style.cssText = ` border: solid 1px #ad1e1e;`
        Notice.style.display = 'block'
       done.style.display = 'none'

        event.preventDefault()
    }
}

















