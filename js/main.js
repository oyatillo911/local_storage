const cards = document.querySelector(".cards")
const form = document.querySelector("form");
const carName = document.querySelector(".name");
const speed = document.querySelector(".speed");
const price = document.querySelector(".price");
const img = document.querySelector(".img");
const color = document.querySelector(".color");


let cars = [
    {
      id: 1,
      img: "https://uzautomotors.com/images/uploads/2f861b8246e74bfa9b53de290f65e6ff.jpg",
      name: "Damas",
      speed: 2366 ,
      price: 3000,
      color: "red",
    },
    {
      id: 2,
      img: "https://uzautomotors.com/images/uploads/2f861b8246e74bfa9b53de290f65e6ff.jpg",
      name: "Matiz",
      speed: 2366 ,
      price: 457,
      color: "red",
    },
    {
      id: 3,
      img: "https://uzautomotors.com/images/uploads/2f861b8246e74bfa9b53de290f65e6ff.jpg",
      name: "Gentra",
      speed: 2366 ,
      price: 457,
      color: "red",
    },
  ];


  const localData = JSON.parse(localStorage.getItem("cars"));

if (localData) {
    cars = localData;
}
  
const writedata = (data) =>{
  cards.innerHTML = ""
  data.forEach((item) =>{
    cards.innerHTML += `
    <div class="card">
        <img src="${item.img}" alt="">
        <div class="col">
            <h3>${item.name}</h3>
       <button onclick="deletedata(${item.id})"><i class="fa-solid fa-trash"></i></button>
            
        </div>
        <p>speed: ${item.speed} km/h</p>
        <p>Price: $ ${item.price}</p>
        <p>Color: ${item.color}</p>
    </div>
`
  })
}

writedata(cars)



form.addEventListener("submit", (e) => {
  e.preventDefault();

  // const text = input.value.trim();

  // if (text === "") {
  //   return;
  // }

  const newCar = {
      id: Math.floor(Math.random() *9999),
      img: img.value,
      name: carName.value,
      speed: Number(speed.value),
      price: Number(price.value),
      color: color.value,
  };

  cars.push(newCar);

  localStorage.setItem("cars", JSON.stringify(cars));

  writedata(cars);

  form.reset()
});

const deletedata = (id) =>{
  const filterdata = cars.filter((item) =>{
    return item.id != id;
  })

  cars = filterdata
  localStorage.setItem("cars", JSON.stringify(cars));
  writedata(cars)
}