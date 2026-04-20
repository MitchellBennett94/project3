const destinationData = {
  mars: {
    name: "Mars",
    travelTime: "7 months",
    temperature: "-63 C average",
    gravity: "38% of Earth",
    landmarks: [
      "Olympus Mons, the largest volcano in the solar system",
      "Valles Marineris canyon system",
      "Rust-red deserts and polar ice caps"
    ]
  },
  europa: {
    name: "Europa",
    travelTime: "6 years",
    temperature: "-160 C average",
    gravity: "13% of Earth",
    landmarks: [
      "Cracked ice plains over a hidden ocean",
      "Towering frozen ridges",
      "Potential hydrothermal vent zones"
    ]
  },
  saturn: {
    name: "Saturn",
    travelTime: "7 years",
    temperature: "-140 C cloud tops",
    gravity: "107% of Earth (upper atmosphere)",
    landmarks: [
      "Bright ring systems visible from orbit",
      "Hexagonal storm at the north pole",
      "Moon-hopping routes to Titan and Enceladus"
    ]
  },
  titan: {
    name: "Titan",
    travelTime: "7.5 years",
    temperature: "-179 C average",
    gravity: "14% of Earth",
    landmarks: [
      "Methane lakes and rain cycles",
      "Orange hazy skies",
      "Dune fields made of hydrocarbon particles"
    ]
  },
  kepler22b: {
    name: "Kepler-22b",
    travelTime: "~620 years (generation voyage)",
    temperature: "Unknown, likely temperate zones",
    gravity: "Estimated 2.4x Earth",
    landmarks: [
      "First known planet in a star's habitable zone",
      "Massive ocean-world speculation",
      "Long-range deep space expedition routes"
    ]
  },
  ton618: {
    name: "TON 618",
    travelTime: "~10.4 billion years (with current technology)",
    temperature: "Accretion disk exceeds millions of C",
    gravity: "Extreme tidal forces, no safe surface",
    landmarks: [
      "Largest known black hole by mass estimate",
      "Brilliant quasar core visible across deep space",
      "Powerful relativistic jets extending light-years"
    ]
  },
  andromeda: {
    name: "Andromeda Galaxy",
    travelTime: "~2.5 million years at light speed",
    temperature: "Varies by star system and nebula",
    gravity: "Galaxy-scale gravitational structures",
    landmarks: [
      "Nearest major spiral galaxy to the Milky Way",
      "Trillion-star skylines and glowing dust lanes",
      "M31 core region with dense stellar clusters"
    ]
  },
  nyxaris: {
    name: "Nyxaris Prime",
    travelTime: "~190 years (experimental warp corridor)",
    temperature: "-20 C to 42 C seasonal bands",
    gravity: "92% of Earth",
    landmarks: [
      "Bioluminescent forests visible from orbit",
      "Floating basalt arches over cobalt seas",
      "Midnight aurora storms around polar rings"
    ]
  },
  orpheon: {
    name: "Orpheon-9",
    travelTime: "~270 years (deep-space convoy)",
    temperature: "-95 C average with thermal vents",
    gravity: "141% of Earth",
    landmarks: [
      "Crystal canyons that resonate with seismic waves",
      "Subsurface magma rivers beneath ice deserts",
      "Twin moons creating dramatic eclipse cycles"
    ]
  },
  velastra: {
    name: "Velastra Delta",
    travelTime: "~330 years (generation arc)",
    temperature: "8 C average in habitable belt",
    gravity: "109% of Earth",
    landmarks: [
      "Ocean world with continent-sized storm eyes",
      "Ancient impact basin called the Glass Crown",
      "Dense pink cloud layers at sunrise"
    ]
  }
};

function createStars() {
  const starfield = document.querySelector(".starfield");
  if (!starfield) {
    return;
  }

  const starCount = 120;
  for (let i = 0; i < starCount; i += 1) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    star.style.animationDuration = `${2 + Math.random() * 4}s`;
    starfield.appendChild(star);
  }
}

function updateDestination(destinationKey) {
  const data = destinationData[destinationKey];
  if (!data) {
    return;
  }

  const destinationName = document.querySelector("#destinationName");
  const travelTime = document.querySelector("#travelTime");
  const temperature = document.querySelector("#temperature");
  const gravity = document.querySelector("#gravity");
  const landmarks = document.querySelector("#landmarks");

  if (!destinationName || !travelTime || !temperature || !gravity || !landmarks) {
    return;
  }

  destinationName.textContent = `${data.name} Highlights`;
  travelTime.textContent = data.travelTime;
  temperature.textContent = data.temperature;
  gravity.textContent = data.gravity;

  landmarks.innerHTML = "";
  data.landmarks.forEach((landmark) => {
    const li = document.createElement("li");
    li.textContent = landmark;
    landmarks.appendChild(li);
  });
}

function setupDestinationPicker() {
  if (window.jQuery) {
    const $select = window.jQuery("#destinationSelect");
    if (!$select.length) {
      return;
    }

    updateDestination($select.val());

    $select.on("change", function onDestinationChange() {
      const key = window.jQuery(this).val();
      updateDestination(key);

      window.jQuery("#destinationName, #travelTime, #temperature, #gravity, #landmarks")
        .stop(true, true)
        .hide()
        .fadeIn(220);
    });

    return;
  }

  const select = document.querySelector("#destinationSelect");
  if (!select) {
    return;
  }

  updateDestination(select.value);

  select.addEventListener("change", (event) => {
    const key = event.target.value;
    updateDestination(key);
  });
}

function setupPlanetModel() {
  if (window.jQuery) {
    const $modelButton = window.jQuery(".planet-model");
    if (!$modelButton.length) {
      return;
    }

    $modelButton.on("click", function onPlanetClick() {
      window.jQuery(this).toggleClass("paused active");
    });

    return;
  }

  const modelButton = document.querySelector(".planet-model");
  if (!modelButton) {
    return;
  }

  modelButton.addEventListener("click", () => {
    modelButton.classList.toggle("paused");
    modelButton.classList.toggle("active");
  });
}

function updateYear() {
  const yearSpans = document.querySelectorAll("[data-year]");
  const year = new Date().getFullYear();
  yearSpans.forEach((span) => {
    span.textContent = year;
  });
}

createStars();
setupDestinationPicker();
setupPlanetModel();
updateYear();
