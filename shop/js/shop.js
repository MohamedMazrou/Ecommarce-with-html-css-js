
// Navbar 
const nav = document.getElementById('nav');
const overlay = document.getElementById('overlay')
const container = document.getElementById('container')
const body = document.body
const overlay2 = document.getElementById('overlay2')
const parent_details = document.getElementById('parent_details')
const shoppingDesktop = document.getElementById('shoppingDesktop')
const Cart = document.getElementById('Cart')
const Number_of_products = document.getElementById('Number_of_products')
const Number_of_productsMobile = document.getElementById('Number_of_productsMobile')
const tbody = document.getElementById('tbody')
const btnAddtoCart = document.getElementById('btnAddtoCart')
const price = document.getElementById('price')
const size = document.getElementById('size')
const Quantity = document.getElementById('Quantity') 
const parentFinalTotal = document.getElementById('parentFinalTotal')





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

let showCart = function () {
    // shoppingDesktop.classList.toggle('shoppingDesktopcolor')
    Cart.classList.toggle('hiddencart')
    parentFinalTotal.classList.toggle('hiddencart')


}



// const FinalTotalprice = document.getElementById('FinalTotalprice')




 btnAddtoCart.addEventListener('click', function () {    
         
if(Quantity.value > 0){
    tbody.innerHTML += `
           <tr>
            <td id="remove"  onclick="removeFromCart()"  ><i  style="color: #c30404; cursor: pointer;" class="fa-solid fa-trash-can"></i></td>
            <td><img width="100%" src="${main_image.src}" alt=""></td>
            <td><p>${size.value}</p></td>
            <td><p style="color: green;">${parseFloat(price.innerHTML)} $</p></td>
            <td><p>${Quantity.value}</p></td>
            <td ><p id="subtotal" style="color: green;">${parseFloat(price.innerHTML) * parseInt(Quantity.value)} $ </p></td>

        </tr>
    `
     parseInt(Number_of_products.innerHTML++)
    parseInt(Number_of_productsMobile.innerHTML++)


    localStorage.SavePro = JSON.stringify(tbody.innerHTML)
    localStorage.numberpro = Number_of_products.innerHTML
    localStorage.numberproM = Number_of_productsMobile.innerHTML
    // localStorage.FinalTotalprice = FinalTotalprice.innerHTML || 0   
    
   }
   else{return false}
  
    })




Number_of_products.innerHTML = localStorage.getItem("numberpro") || 0
Number_of_productsMobile.innerHTML = localStorage.getItem("numberproM") || 0
tbody.innerHTML = JSON.parse(localStorage.getItem('SavePro'))
// FinalTotalprice.innerHTML = localStorage.getItem('FinalTotalprice') ||'0 $'

// remove from cart

let removeFromCart = function () {
    parseInt(Number_of_products.innerHTML--)
    parseInt(Number_of_productsMobile.innerHTML--)
    const row = event.target.closest('tr');
    row.remove();
    localStorage.numberpro = Number_of_products.innerHTML
    localStorage.numberproM = Number_of_productsMobile.innerHTML
    localStorage.SavePro = JSON.stringify(tbody.innerHTML)
    // localStorage.FinalTotalprice = FinalTotalprice.innerHTML 

}
 
  



// See small pictures in the main picture

let changephoto = function (src) {
    main_image.src = src

}


//view the product details

const closeBroDetails = document.getElementById('closeBroDetails')
let product_details = function (src) {

    main_image.src = src
    fristImgIngroup.src = main_image.src
    parent_details.style.cssText = ` display: block;`
    overlay2.style.cssText = ` display: block;`
    container.style.cssText = ` z-index: 1000;`
    body.style.overflow = 'hidden'
}


closeBroDetails.addEventListener('click', function () {
    parent_details.style.cssText = ` display: none;`
    overlay2.style.cssText = ` display: none;`
    container.style.cssText = ` z-index: 999;`
    body.style.overflow = 'auto'

});





//Regular Expration

let inp_search = document.getElementById('inp_search')
let button_sign = document.getElementById('button_sign')
let message_erorrEmail = document.getElementById('message_erorrEmail')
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






















