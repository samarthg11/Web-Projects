const reviews = [
  {
    id: 1,
    name: "susan smith",
    job: "web developer",
    img: "https://www.course-api.com/images/people/person-1.jpeg",
    text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    name: "anna johnson",
    job: "web designer",
    img: "https://www.course-api.com/images/people/person-2.jpeg",
    text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",
  },
  {
    id: 3,
    name: "peter jones",
    job: "intern",
    img: "https://www.course-api.com/images/people/person-4.jpeg",
    text: "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",
  },
  {
    id: 4,
    name: "bill anderson",
    job: "the boss",
    img: "https://www.course-api.com/images/people/person-3.jpeg",
    text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ",
  },
];

const img = document.getElementById("avatar-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const preBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");

// reviews.forEach((e) => {
//   img.style.src = `${e.img}`;
// });

// const btn = document.getElementsByClassName("random-btn");

// btn.addEventListener("click", () => {
//   let random = reviews[Math.floor(Math.random() * 4)].name;
//   console.log(random);
// });

// let random = reviews[Math.floor(Math.random() * reviews.length)];

function showUser(person) {
  let random = reviews[person];

  img.src = random.img;
  author.textContent = random.name;
  job.textContent = random.job;
  info.textContent = random.text;
}

let count = 0;

nextBtn.addEventListener("click", () => {
  count++;
  if (count > reviews.length - 1) {
    count = 0;
  }

  showUser(count);
});

preBtn.addEventListener("click", () => {
  count--;
  if (count < 0) {
    count = reviews.length - 1;
  }

  showUser(count);
});

randomBtn.addEventListener("click", () => {
  let random = Math.floor(Math.random() * reviews.length);
  console.log(random);
  showUser(random);
});
