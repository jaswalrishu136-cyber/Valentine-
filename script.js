let noCount = 0;
let yesSize = 16;
let musicStarted = false; // 🔑 KEY FIX

const texts = [
  "bye byee nhi boluga  😭",
  "No? kitkat nhi chaiye 🍫",
  "la fhir no what about kinderjoy 😗",
  "Ghummi ghummi + chai ☕",
  "koi na New strategies loading 😎"
];

// ❤️ Floating hearts
function createHearts() {
  const heartsContainer = document.getElementById("hearts");
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (6 + Math.random() * 6) + "s";
    heart.style.fontSize = (20 + Math.random() * 22) + "px";
    heartsContainer.appendChild(heart);
  }
}
createHearts();

// 🎵 Start music ONLY ONCE
function startMusicOnce() {
  if (musicStarted) return;

  const music = document.getElementById("bgMusic");
  if (!music) return;

  music.volume = 0.8;
  music.loop = true;

  music.play()
    .then(() => {
      musicStarted = true;
    })
    .catch(() => {
      console.log("Music will start after user interaction");
    });
}

function openLetter() {
  startMusicOnce(); // 🔥 music starts here and never restarts

  document.getElementById("card").innerHTML = `
    <h2>Will you be my Valentine? 💌</h2>
    <button class="yes" onclick="yes()" style="font-size:${yesSize}px">YES</button>
    <button class="no" onclick="no()">NO</button>
  `;
}

function no() {
  // ❌ NO music trigger here anymore

  if (noCount >= texts.length) {
    document.getElementById("card").innerHTML = `
      <h2>It’s okay 💛</h2>
      <p>Screenshot this and send it to me.</p>
      <p>Take care 😊</p>
    `;
    return;
  }

  const textToShow = texts[noCount];
  noCount++;
  yesSize += 5;

  const isLast = noCount === texts.length;

  document.getElementById("card").innerHTML = `
    <h2>${textToShow}</h2>
    ${isLast ? `<p style="opacity:0.7">Think again 😌</p>` : ""}
    <button class="yes" onclick="yes()" style="font-size:${yesSize}px">YES</button>
    <button class="no" onclick="no()">NO</button>
  `;
}

function yes() {
  // ❌ NO music trigger here either

  confetti({
    particleCount: 220,
    spread: 120,
    origin: { y: 0.6 }
  });

  document.getElementById("card").innerHTML = `
    <h1>🌋 BOOM 🌋</h1>
    <h2>You made my Valentine’s ❤️</h2>
    <p>Take care 😊</p>
    <p>Send me a screenshot 😌</p>
  `;
}