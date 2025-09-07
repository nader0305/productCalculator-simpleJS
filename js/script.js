let productName = document.getElementById("product-name");
let productCategory = document.getElementById("product-category");
let costInputs = document.querySelectorAll("#costInputs input");
let productImage = document.getElementById("product-image");
let productCost = document.getElementById("product-cost");
let addBtn = document.getElementById("addProduct");
let resetBtn = document.getElementById("resetProducts");
let productsTable = document.getElementById("products-table");
let productsList = document.getElementById("products-list");
let noProductsDiv = document.getElementById("no-products");

let mode = "create";
globalID = null;
// Dialog
const backdrop = document.querySelector("#backdrop");

let products = [];
if (localStorage.getItem("products") != null) {
  products = JSON.parse(localStorage.getItem("products"));
  if (products.length >= 1) {
    productsTable.classList.remove("d-none");
    noProductsDiv.classList.add("d-none");
  } else {
    productsTable.classList.add("d-none");
    noProductsDiv.classList.remove("d-none");
  }
  displayProducts();
} else {
  saveProducts();
}

let calc_Cost = () => {
  let cost = costInputs[0].value;
  let tax = costInputs[1].value;
  let profit = costInputs[2].value;
  let discount = costInputs[3].value;

  let tax_cost = (cost * tax) / 100;
  costWithTax = +cost + +tax_cost;
  costWithTaxAndProfit = +costWithTax + +profit;
  costAfterDiscount =
    costWithTaxAndProfit - costWithTaxAndProfit * (discount / 100);
  costInputs[4].value = costAfterDiscount;
  costInputs[5].value = costAfterDiscount - costWithTax;
};

let addProduct = () => {
  if (
    productName.value === "" ||
    productCategory.value === "" ||
    productCost.value === ""
  ) {
    alert("Write Name Or Category Or Cost of Product");
    return;
  }
  if (mode === "create") {
    products.push({
      id: products.length,
      name: productName.value,
      category: productCategory.value,
      cost: productCost.value,
      tax: costInputs[1].value,
      profit: costInputs[2].value,
      discount: costInputs[3].value,
      saleCost: costInputs[4].value,
      netProfit: costInputs[5].value,
      image: productImage.value,
    });
  } else if (mode === "edit") {
    let productIndex = products.findIndex((product) => product.id == globalID);
    products[productIndex] = {
      id: globalID,
      name: productName.value,
      category: productCategory.value,
      cost: productCost.value,
      tax: costInputs[1].value,
      profit: costInputs[2].value,
      discount: costInputs[3].value,
      saleCost: costInputs[4].value,
      netProfit: costInputs[5].value,
      image: productImage.value,
    };
    resetBtnClick();
    mode = "create";
    addBtn.innerHTML = "Add Product";
  }

  displayProducts();
  saveProducts();
};

function displayProducts() {
  if (products.length >= 1) {
    productsTable.classList.remove("d-none");
    noProductsDiv.classList.add("d-none");
  } else {
    productsTable.classList.add("d-none");
    noProductsDiv.classList.remove("d-none");
    return;
  }
  productsList.innerHTML = "";
  products.forEach((product) => {
    productsList.innerHTML += `
    <tr>
    <th scope="row">${product.id}</th>
    <td>${product.name}</td>
    <td>${product.category}</td>
    <td>${product.cost}</td>
    <td>
      <div
        id="product-actions"
        class="d-flex gap-2 flex-wrap justify-content-center"
      >
        <button class="btn btn-success viewProduct" onclick="viewProduct(${product.id})" data-id="${product.id}">
          <i class="fa-solid fa-eye viewProduct"></i>
        </button>
        <button class="btn btn-warning editProduct" onclick="editProduct(${product.id})" data-id="${product.id}">
          <i class="fa-solid fa-pen-to-square editProduct"></i>
        </button>
        <button class="btn btn-danger removeProduct" onclick="removeProduct(${product.id})" data-id="${product.id}">
          <i class="fa-solid fa-trash removeProduct"></i>
        </button>
      </div>
    </td>
  </tr>
`;
  });
}
costInputs.forEach((input) => {
  input.addEventListener("keyup", calc_Cost);
});

addBtn.addEventListener("click", (event) => {
  event.preventDefault();
  addProduct();
});

productsList.addEventListener("click", (event) => {});

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

function viewProduct(idView) {
  backdrop.classList.remove("d-none");
  let productView = products.find((product) => product.id == idView);
  console.log(productView);
  backdrop.innerHTML = `
      <div
        class="modal"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
      >
        <div class="modal-dialog  modal-dialog-centered">
          <div class="modal-content bg-dark text-white">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">
              ${productView.name}
              </h1>
              <button
                type="button"
                class="btn-close bg-white"
                data-bs-dismiss="modal"
                aria-label="Close"
                                onclick="closeModal()"

              ></button>
            </div>
            <div class="modal-body">
            ID : ${productView.id} <br>
            Name : ${productView.name} <br>
            Category : ${productView.category} <br>
            Cost : ${productView.cost} <br>
            Tax : ${productView.tax} <br>
            Profit : ${productView.profit} <br>
            Discount : ${productView.discount} <br>
            Sale Cost : ${productView.saleCost} <br>
            Net Profit : ${productView.netProfit} <br>
            Count : ${productView.count} <br>
            <img src="${productView.image}" class="img-fluid" height="75px" width="75px" alt="" />
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
                onclick="closeModal()"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
  `;
}
function removeProduct(idView) {
  let productIndex = products.findIndex((product) => product.id == idView);
  products.splice(productIndex, 1);
  displayProducts();
  saveProducts();
}
function editProduct(idView) {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  let productEdit = products.find((product) => product.id == idView);
  if (productEdit) {
    productName.value = productEdit.name;
    productCategory.value = productEdit.category;
    costInputs[0].value = productEdit.cost;
    costInputs[1].value = productEdit.tax;
    costInputs[2].value = productEdit.profit;
    costInputs[3].value = productEdit.discount;
    costInputs[4].value = productEdit.saleCost;
    costInputs[5].value = productEdit.netProfit;
    productImage.value = productEdit.image;
  }
  addBtn.innerHTML = "Edit Product";
  mode = "edit";
  displayProducts();
  saveProducts();
}
function resetBtnClick() {
  productName.value = "";
  productCategory.value = "";
  costInputs.forEach((input) => {
    input.value = "";
  });
  productImage.value = "";
  productCost.value = "";
}
closeModal = () => {
  backdrop.classList.add("d-none");
};
