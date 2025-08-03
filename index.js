// Sticky Header Functionality
let lastScrollY = window.scrollY;
const header = document.getElementById("stickyHeader");
const firstFold = document.querySelector(".hero");

function checkStickyHeader() {
  const firstFoldRect = firstFold.getBoundingClientRect();
  // Show header after first fold scrolled past
  if (window.scrollY > firstFoldRect.height - 20) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
  // Show/hide on scroll up/down
  if (window.scrollY < lastScrollY) {
    header.style.transform = "translateY(0)";
  } else if (
    window.scrollY > lastScrollY &&
    header.classList.contains("active")
  ) {
    header.style.transform = "translateY(-100%)";
  }
  lastScrollY = window.scrollY;
}

window.addEventListener("scroll", checkStickyHeader);

// Carousel Zoom (handled by CSS :hover, but you could add custom zoom logic here if needed)

// For accessibility, keyboard zoom (optional):
const images = document.querySelectorAll(".carousel-image");
images.forEach((img) => {
  img.addEventListener("focus", () => {
    img.style.transform = "scale(1.1)";
    img.style.zIndex = "10";
  });
  img.addEventListener("blur", () => {
    img.style.transform = "";
    img.style.zIndex = "";
  });
});

const imageArray = [
  "/Images/Hero-Img.svg",
  " /Images/Footer-img.svg",
  "/Images/Curocel.png",
  "/Images/Hero-Img.svg",
  "/Images/Hero.svg",
  "/Images/One.svg",
  "/Images/Two.svg",
  "/Images/Hero-Img.svg",
  "/Images/Hero-Img.svg",
];

let currentIndex = 0;
const imageElement = document.getElementById("Image_inner");
const leftButton = document.querySelector(".Carousel_arrow_left");
const rightButton = document.querySelector(".Carousel_arrow_right");

// Update image function
function updateImage() {
  imageElement.src = imageArray[currentIndex];
}

// Left arrow click
leftButton.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + imageArray.length) % imageArray.length;
  updateImage();
});

// Right arrow click
rightButton.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imageArray.length;
  updateImage();
});

// Optional: preload all images for smooth transition
imageArray.forEach((src) => {
  const img = new Image();
  img.src = src;
});

const points = [
  "Leak-Proof Fusion Joints",
  "Chemical Resistance",
  "50+ Year Service Life",
  "Flexible Installation",
  "Flexible Installation",
];

const container = document.getElementById("points-container");

points.forEach((text) => {
  const pointDiv = document.createElement("div");
  pointDiv.className = "poitns";

  const tickImg = document.createElement("img");
  tickImg.className = "tick";
  tickImg.src = "/Images/tick.svg";
  tickImg.alt = "tick";

  const paragraph = document.createElement("p");
  paragraph.className = "text";
  paragraph.textContent = text;

  pointDiv.appendChild(tickImg);
  pointDiv.appendChild(paragraph);
  container.appendChild(pointDiv);
});

const logos = [
  "/Images/Footer-img.svg",
  "/Images/Footer-img.svg",
  "/Images/Footer-img.svg",
  "/Images/Footer-img.svg",
  "/Images/Footer-img.svg",
];

const logosContainer = document.getElementById("footer-logos");

logos.map((logoUrl) => {
  const img = document.createElement("img");
  img.src = logoUrl;
  img.alt = "Trusted company logo";
  img.className = "footer-img"; // optional class for styling
  logosContainer.appendChild(img);
});

// const dummyBoxes = Array.from({ length: 5 }); // Creates 10 boxes

// const boxesContainer = document.getElementById("Boxes");

// dummyBoxes.map(() => {
//   const box = document.createElement("div");
//   box.className = "box";
//   boxesContainer.appendChild(box);
// });
const boxesContainer = document.getElementById("Boxes");

const imageArrayBoxes = [ 
  "/Images/Hero-Img.svg",
  "/Images/Footer-img.svg",
  "/Images/Curocel.png",
  "/Images/Hero-Img.svg",
  "/Images/Hero.svg",
  "/Images/One.svg",
  "/Images/Two.svg",
  "/Images/Hero-Img.svg",
  "/Images/Hero-Img.svg"
];

const uniqueImages = [...new Set(imageArrayBoxes)];

const selectedImages = uniqueImages.slice(0, 5);

selectedImages.forEach((imgSrc) => {
  const box = document.createElement("div");
  box.className = "box";

  const img = document.createElement("img");
  img.src = imgSrc;
  img.alt = "Box Image";

  box.appendChild(img);
  boxesContainer.appendChild(box);
});


const industriesData = [
  {
    image: "/Images/Curocel.png",
    heading: "Fishnet Manufacturing",
    text: "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.",
  },
  {
    image: "/Images/Curocel.png",
    heading: "Textile Production",
    text: "Efficient machinery for processing high-tension threads in textile factories with minimal wear and tear.",
  },
  {
    image: "/Images/Curocel.png",
    heading: "Packaging Solutions",
    text: "Machinery designed to handle robust twisting for secure packaging threads and straps.",
  },
  {
    image: "/Images/Curocel.png",
    heading: "Agricultural Twines",
    text: "Reliable twisting tech for baler and binder twines in modern agriculture.",
  },
];

const containerTextImage = document.getElementById("carouselContainer");

// Generate the cards dynamically
industriesData.forEach((item) => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${item.image}" alt="${item.heading}">
    <div class="card-content">
      <h3>${item.heading}</h3>
      <p>${item.text}</p>
    </div>
  `;

  containerTextImage.appendChild(card);
});

// Add scroll functionality
const scrollBy = 300;
document.getElementById("prevBtn").onclick = () => {
  containerTextImage.scrollBy({ left: -scrollBy, behavior: "smooth" });
};
document.getElementById("nextBtn").onclick = () => {
  containerTextImage.scrollBy({ left: scrollBy, behavior: "smooth" });
};

const steps = [
  {
    label: "Raw Material",
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
    features: ["PE100 grade material", "Optimal molecular weight distribution"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Extrusion",
    title: "Precision Extrusion Process",
    desc: "Melted polymer is pushed through a die to form the pipe. Controlled temperature and pressure ensure dimensional accuracy.",
    features: ["Automated temperature control", "High-speed extrusion lines"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Cooling",
    title: "Water-Cooled Sizing Tanks",
    desc: "Pipes pass through water-cooled tanks to solidify and maintain shape.",
    features: ["Multiple cooling stages", "Vacuum chamber for sizing"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Sizing",
    title: "Accurate Pipe Sizing",
    desc: "Pipes are measured and trimmed to exact dimensions using precise gauges.",
    features: ["Laser measurement systems", "Inline trimming tools"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Quality Control",
    title: "Stringent Quality Checks",
    desc: "Pipes undergo tests for pressure, flexibility, and surface defects.",
    features: ["Hydro testing", "UV and chemical resistance check"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Marking",
    title: "Automated Pipe Marking",
    desc: "Product info is laser-marked for traceability and compliance.",
    features: ["Inkjet/laser printing", "Barcode and batch code"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Cutting",
    title: "Automated Cutting Stations",
    desc: "Pipes are cut to required lengths with precision blade systems.",
    features: ["Dust-free cutting", "Programmable cut lengths"],
    image: "/Images/Hero.svg",
  },
  {
    label: "Packaging",
    title: "Final Packaging",
    desc: "Pipes are bundled, wrapped, and labeled for dispatch.",
    features: ["Shrink-wrap and strapping", "Labeling with specs"],
    image: "/Images/Hero.svg",
  },
];

let current = 0;

const tabsContainer = document.getElementById("tabs");
const title = document.getElementById("title");
const desc = document.getElementById("desc");
const features = document.getElementById("features");
const image = document.getElementById("image");

function renderTabs() {
  tabsContainer.innerHTML = "";
  steps.forEach((step, index) => {
    const btn = document.createElement("div");
    btn.className = `tab ${index === current ? "active" : ""}`;
    btn.textContent = step.label;
    btn.onclick = () => {
      current = index;
      renderContent();
    };
    tabsContainer.appendChild(btn);
  });
}

function renderContent() {
  const step = steps[current];
  title.textContent = step.title;
  desc.textContent = step.desc;
  features.innerHTML = step.features
    .map((f) => `<li><img src="/Images/tick.svg" alt=""> ${f}</li>`)
    .join("");
  image.src = step.image;
  renderTabs();
}

function nextSlide() {
  current = (current + 1) % steps.length;
  renderContent();
}

function prevSlide() {
  current = (current - 1 + steps.length) % steps.length;
  renderContent();
}

renderContent();

const cards = [
  {
    title: "HDPE Fittings & Accessories",
    description:
      "Complete range of electrofusion and butt fusion fittings, including elbows, tees, reducers, and couplers for seamless pipe connections.",
    image: "/Images/One.svg",
  },
  {
    title: "Professional Installation Services",
    description:
      "Expert installation and fusion welding services ensuring optimal system performance, compliance with standards, and long-term reliability.",
    image: "/Images/two.svg",
  },
  {
    title: "PE-RT Heating Pipes",
    description:
      "Polyethylene of Raised Temperature resistance pipes ideal for underfloor heating, radiator connections, and hot water applications.",
    image: "/Images/One.svg",
  },
];

const containerPiping = document.getElementById("cardContainer");

cards.forEach((card) => {
  const cardEl = document.createElement("div");
  cardEl.className = "card";
  cardEl.innerHTML = `
    <h3>${card.title}</h3>
    <p>${card.description}</p>
    <img src="${card.image}" alt="${card.title}" />
    <button>Learn More</button>
  `;
  containerPiping.appendChild(cardEl);
});


 const testimonials = [
    {
      text: "Excellent support for specialized applications. The durability and performance of Meera's fishnet processing equipment has significantly improved our marine product quality.",
      name: "Carlos Mendoza",
      role: "Operations Manager",
      image: "https://i.pravatar.cc/40?img=2"
    },
    {
      text: "Provides the exact specifications we need! Their understanding of automotive textile requirements is exceptional.",
      name: "Rajesh Kumar",
      role: "Manufacturing Head",
      image: "https://i.pravatar.cc/40?img=3"
    },
    {
      text: "Revolutionized our FIBC production efficiency! Meera's TFO machines deliver consistent yarn strength critical for our bulk liner applications.",
      name: "Johann Mueller",
      role: "Production Director",
      image: "https://i.pravatar.cc/40?img=4"
    }
  ];

  const testimonialContainer = document.getElementById("testimonialContainer");

  testimonials.forEach(({ text, name, role, image }) => {
    const card = document.createElement("article");
    card.className = "testimonial-card";
    card.innerHTML = `
      <div class="quote">❝</div>
      <p class="testimonial-text">${text}</p>
      <div class="testimonial-author">
        <img src="${image}" alt="Photo of ${name}" class="author-img" />
        <div class="author-details">
          <div class="author-name">${name}</div>
          <div class="author-role">${role}</div>
        </div>
      </div>
    `;
    testimonialContainer.appendChild(card);
  });