let baseURL = "https://fakestoreapi.com";

let postUrl = `${baseURL}/products`;
const cl = console.log;

const productForm = document.getElementById("productForm");

const title = document.getElementById("title");
const price = document.getElementById("price");
const description = document.getElementById("description");
const category = document.getElementById("category");
const image = document.getElementById("image");

const addButton = document.getElementById("addButton");
const updatebtn = document.getElementById("updatebtn");

const productContainer = document.getElementById("productContainer");

let productArr = [];

function snackbar(msg, icon) {
  Swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}

function tooltip() {
  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
}

const spinner = document.getElementById("spinner");

function creatProducts(data) {
  let result = "";
  data.forEach((ele) => {
    result += `
    <div class="col-md-3 my-4" id=${ele.id}>
          <div class="card h-100 itom">
         <div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}"><h2>${ele.title}</h2></div>
            <div class="card-body">
             
            <img class="mt-2" src="${ele.image}">
             <div  class="m-4">  <span class=" p-2">${ele.category}</span></div>
              <div>${ele.description}</div>
               <div calass="mt-2" ><p class="font-weight-bold">Price-
               ${ele.price}</p></div>
            </div>
            <div class=" card-footer d-flex justify-content-between">
            <button class="btn btn-warning btn-sm"  id="edit" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="btn btn-danger btn-sm"  id="delete" onclick="onremove(this)"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        </div>
    `;
  });
  productContainer.innerHTML = result;
}

async function fetchProduct() {
  spinner.classList.remove("d-none");
  try {
    let res = await fetch(postUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      body: null,
    });

    let data = await res.json();
    productArr = data;
    creatProducts(productArr);
    tooltip();
  } catch (err) {
    snackbar(err, "error");
  } finally {
    spinner.classList.add("d-none");
  }
}

fetchProduct();


async function onSubmitProduct(eve){
  eve.preventDefault();
spinner.classList.remove('d-none');


try{let newObj = {
   title : title.value,
   price : price.value,
   category : category.value,
   description : description.value,
   image  : image.value,
}

let res = await fetch(postUrl,{
  method : "POST",
  headers: {
    "Content-Type" : "application/json"
  },
  body : JSON.stringify(newObj),
  
})

let data = await res.json()

newObj.id = data.id
productArr.unshift(newObj)
creatSingleProducts(data)
    tooltip();

}catch (err) {
    snackbar(err, "error");
} finally {
    spinner.classList.add("d-none");
}
}


function creatSingleProducts(newObj){
  let div = document.createElement("div");

    div.className = "col-md-3 my-4"
    div.id = newObj.id;
    div.innerHTML = ` <div class="card h-100 itom">
         <div class="card-header" data-toggle="tooltip" data-placement="top" title="${newObj.title}"><h2>${newObj.title}</h2></div>
            <div class="card-body">
             
            <img class="mt-2" src="${newObj.image}">
             <div  class="m-4">  <span class=" p-2">${newObj.category}</span></div>
              <div>${newObj.description}</div>
               <div calass="mt-2" ><p class="font-weight-bold">Price-
               ${newObj.price}</p></div>
            </div>
            <div class=" card-footer d-flex justify-content-between">
            <button class="btn btn-warning btn-sm"  id="edit" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="btn btn-danger btn-sm"  id="delete" onclick="onremove(this)"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
    `

    productContainer.prepend(div);
  snackbar(`Product Add with id ${newObj.id} successfully`, "success")

}


async function onEdit(params) {
spinner.classList.remove('d-none');

  let editId = params.closest(".col-md-3").id;

  localStorage.setItem("editId",editId);

  let editUrl = `${postUrl}/${editId}`;
  try{
  
    let res = await fetch(editUrl,{
      method: "GET",
      headers: {
        "Content-Type" : "application/json"
      },
      body: null
    })

    let data = await res.json();

    title.value = data.title;
    price.value = data.price;
    category.value = data.category;
    description.value = data.description;
    image.value = data.image;


    addButton.classList.add('d-none');
    updatebtn.classList.remove('d-none');



    window.scrollTo({
      top : 0,
      behavior : "smooth"
    })

  }catch (err) {
    snackbar(err, "error");
} finally {
    spinner.classList.add("d-none");
}
}


async function updateProduct(){
spinner.classList.remove('d-none');

  let updateId = localStorage.getItem("editId");

  let updateUrl = `${postUrl}/${updateId}`;

  let updateObj = {
      title : title.value,
   price : price.value,
   category : category.value,
   description : description.value,
   image  : image.value,
  }

  try{
    let res = await fetch(updateUrl,{
      method : "PATCH",
      headers :  {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify(updateObj)
    })

    let data = await res.json()
    updateObj.id = data.id;
    updateOnUI(updateObj)
productForm.reset();
    tooltip();
  }catch (err) {
    snackbar(err, "error");
} finally {
    spinner.classList.add("d-none");
}
}

function updateOnUI(updateObj){


  let updateId = localStorage.getItem("editId");

  let div = document.getElementById(updateId)

  div.className = "col-md-3 my-4"
  div.id = updateObj.id;
div.innerHTML = ` <div class="card h-100 itom">
         <div class="card-header" data-toggle="tooltip" data-placement="top" title="${updateObj.title}"><h2>${updateObj.title}</h2></div>
            <div class="card-body">
             
            <img class="mt-2" src="${updateObj.image}">
             <div  class="m-4">  <span class=" p-2">${updateObj.category}</span></div>
              <div>${updateObj.description}</div>
               <div calass="mt-2" ><p class="font-weight-bold">Price-
               ${updateObj.price}</p></div>
            </div>
            <div class=" card-footer d-flex justify-content-between">
            <button class="btn btn-warning btn-sm"  id="edit" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="btn btn-danger btn-sm"  id="delete" onclick="onremove(this)"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
    `
  addButton.classList.remove('d-none');
  updatebtn.classList.add('d-none');
  snackbar(`Product update with id ${updateObj.id} successfully`, "success")

  div.scrollIntoView({
    block : "center",
    behavior : "smooth"
  })
    
}

  async function onremove(params) {

  spinner.classList.remove('d-none');
    
    let deleteId = params.closest(".col-md-3").id;

    let deleteUrl = `${postUrl}/${deleteId}`;

    try{
        const result = await Swal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
        });

        if (!result.isConfirmed) return;

        await fetch(deleteUrl, {
          method: "DELETE"
        });

        productArr = productArr.filter(product => product.id != deleteId);
        document.getElementById(deleteId).remove();

        snackbar("Deleted successfully", "success");
    }
    catch (err) {
      snackbar(err, "error");
  } finally {
      spinner.classList.add("d-none");
  }
  }

productForm.addEventListener("submit", onSubmitProduct);

updatebtn.addEventListener("click", updateProduct)