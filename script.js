let pName= document.getElementById("productName");
let pPrice= document.getElementById("productPrice");
let pCategory= document.getElementById("productCategory");
let pDesc = document.getElementById("productDescription");
let pImage= document.getElementById("productImage");
let addBtn= document.getElementById("addProductBtn");  
let updateBtn= document.getElementById("updateProductBtn");  
let productsContainer=document.getElementById("productsContainer");
 

let products=JSON.parse(localStorage.getItem('products')) || [];  
View(products);

function addProduct() { 
    
    
    if(validationInputs(pName,'msgName') && validationInputs(pPrice,'msgPrice') && validationInputs(pCategory,'msgCategory') && validationInputs(pDesc,'msgDesc')){
        let product={
            name:pName.value,
            price:pPrice.value,
            desc:pDesc.value,
            category:pCategory.value, 
            img:pImage.files[0]? `images/${pImage.files[0]?.name}`:'images/boxyTshirt3.jpg'
            
        };
        
        
        products.push(product);    
        localStorage.setItem('products',JSON.stringify(products));
        clear();

        
        
    } 
    else{ 
        console.log("Enter all Input values");
        
    } 
    View(products);
} 
addBtn.addEventListener("click",addProduct); 

function View(products) {
     let holder='';
    for (let i = 0; i < products.length; i++) {
        holder+=`  
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
    <div class="card h-100 shadow-lg border-0 rounded-4 overflow-hidden">
        <img 
          src="${products[i].img}" 
          class="card-img-top object-fit-cover" 
          style="height:220px;"
          alt="${products[i].name}"
        />

        <div class="card-body d-flex flex-column">
            <span class="badge bg-primary mb-2 w-fit">
              Product #${i + 1}
            </span>

            <h4 class="card-title fw-bold">${products[i].name}</h4>

            <p class="card-text text-success fw-bold fs-5 mb-2">
              $${products[i].price}
            </p>

            <p class="card-text text-muted small flex-grow-1">
              ${products[i].desc}
            </p>

            <p class="card-text">
              <span class="badge bg-secondary px-3 py-2">
                ${products[i].category}
              </span>
            </p>
        </div>

        <div class="card-footer bg-white border-0 d-flex justify-content-between px-3 pb-3">
            <button 
              class="btn btn-outline-danger rounded-pill px-4"
              onclick="deleteProduct(${i})"
            >
              Delete
            </button>

            <button 
              class="btn btn-warning rounded-pill px-4 text-white"
              onclick="update(${i})"
            >
              Update
            </button>
        </div>
    </div>
</div>`
        
    } 
    productsContainer.innerHTML=holder;
} 
 
function update(index) {
    pName.value=products[index].name; 
    pPrice.value=products[index].price;
    pCategory.value=products[index].category;
    pDesc.value=products[index].desc; 

    updateBtn.classList.remove('d-none');
    addBtn.classList.add('d-none'); 
     updateBtn.addEventListener('click',function saveUpdate(){ 
        products[index].name=pName.value; 
        products[index].price=pPrice.value; 
        products[index].category=pCategory.value; 
        products[index].desc=pDesc.value;
        localStorage.setItem('products',JSON.stringify(products)); 
        clear(); 
        View(products); 
        updateBtn.classList.add('d-none'); 
        addBtn.classList.remove('d-none'); 
           
      })
    
} 

function deleteProduct(index) {
    products.splice(index,1); 
    View(products);
    localStorage.setItem('products',JSON.stringify(products));
}
 
function search(event) {
    let searchValue=event.target.value; 
    let searchedProducts=products.filter((product)=>{
        return product.name.toLowerCase().includes(searchValue.toLowerCase()) || 
               product.category.toLowerCase().includes(searchValue.toLowerCase()) || 
               product.desc.toLowerCase().includes(searchValue.toLowerCase());
    }); 
    View(searchedProducts);
}


function clear(params) {
    pName.value='';
    pPrice.value='';
    pCategory.value='';
    pDesc.value='';
   
} 

 

function validateName() { 
    let text = pName.value; 
    let regex=/^[a-zA-Z]\w{2,19}$/   
    let msgName=document.getElementById("msgName"); 
    regexCheck(regex,text,pName,msgName);
 
}  
function validateprice() { 
    let text = pPrice.value; 
    let regex=/^[1-9]\d{2,10}$/   
    let msgPrice=document.getElementById("msgPrice"); 
    regexCheck(regex,text,pPrice,msgPrice);
 
}  
function validatecategory() { 
    let text = pCategory.value; 
    let regex=/^[a-zA-Z]\w{2,19}$/   
    let msgCategory=document.getElementById("msgCategory"); 
    regexCheck(regex,text,pCategory,msgCategory);
 
}  
function validateDescription() { 
    let text = pDesc.value; 
    let regex=/^[a-zA-Z]\w{2,19}$/   
    let msgdesc=document.getElementById("msgDesc"); 
    regexCheck(regex,text,pDesc,msgdesc);
 
}  

function regexCheck(regex,text,element,msgName) {
     
       if(regex.test(text)){ 
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        msgName.classList.add('d-none'); 
        return true
    }
    else{
        element.classList.add('is-invalid');
        element.classList.remove('is-valid'); 
        msgName.classList.remove('d-none'); 
        return false;
    }
} 



function validationInputs(element,msgId) { 
 let text = element.value;  
 console.log(element.value);
 console.log(element.id);
 
    let regex={ 
       
    productName:/^[a-zA-Z]\w{2,19}$/,
    productPrice:/^[1-9]\d{2,10}$/,
    productCategory:/^[a-zA-Z]\w{2,19}$/,
    productDescription:/^[a-zA-Z]\w{2,19}$/

    }
      
    let msgRegex=document.getElementById(msgId); 
     if(regex[element.id].test(text)){ 
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        msgRegex.classList.add('d-none'); 
        return true
    }
    else{
        element.classList.add('is-invalid');
        element.classList.remove('is-valid'); 
        msgRegex.classList.remove('d-none'); 
        return false;
    }
}