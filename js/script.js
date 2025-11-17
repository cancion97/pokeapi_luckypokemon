import fetchPokemonData from "./modules/pokeAPI.js";

//　引数にポケモンの名前またはIDを指定して関数を呼び出せばそのポケモンのデータが取得できます。

const length = 1008;

// fetchPokemonData(pokeNumber);

//引数でポケモンのデータをとっているので数値や名前で指定すると
//固定のポケモンしか表示されません
//なのでこの引数を変数を使って変えられるようにしないとポケモンの切り替えができません
//それをするためにどうしたらいいのかも企画・設計で考えてみましょう

const pokeImage = document.querySelector("#pokeimg");
const pokeName = document.querySelector(".pokename");
const startBtn = document.querySelector("#startbtn");

const smoke = document.querySelector("#smoke");

const date = document.querySelector("#date");

//◯月◯日のラッキーポケモンと表示
const today = new Date();
date.textContent = `${today.getMonth() + 1}${today.getDate()}\'s`;

function createParticles() {
  const particles = document.getElementById("particles");
  particles.innerHTML = ""; // 既存の粒をクリア

  for (let i = 0; i < 20; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");

    // ランダムな方向と距離
    const angle = Math.random() * 2 * Math.PI;
    const distance = 100 + Math.random() * 100;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    // ランダムなアニメーション時間
    const duration = 800 + Math.random() * 400;

    p.style.transform = `translate(0, 0)`;
    p.style.opacity = 1;

    // アニメーション適用
    p.animate(
      [
        { transform: "translate(0, 0)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px)`, opacity: 0 },
      ],
      {
        duration: duration,
        easing: "ease-out",
        fill: "forwards",
      }
    );

    particles.appendChild(p);
  }
}

startBtn.addEventListener("click", () => {
  const pokeNumber = Math.floor(Math.random() * length) + 1;

  // ポケモンを隠す
  pokeImage.classList.remove("active");
  pokeName.classList.remove("active");
  pokeImage.src = ""; // 画像を消す
  pokeName.textContent = ""; // 名前を消す

  const top = document.querySelector(".top_wrap");
  const lucky = document.querySelector(".lucky_wrap");
  top.classList.add("active");
  lucky.classList.add("active");

  // モンスターボールを光らせる
  monsterball.classList.add("glow");

  // 光った後にパーティクルを発生
  setTimeout(() => {
    monsterball.classList.remove("glow");
    createParticles();
  }, 500);

  // パーティクルが散った後にポケモン登場
  setTimeout(() => {
    fetchPokemonData(pokeNumber).then(() => {
      pokeImage.classList.add("active");
      pokeName.classList.add("active");
    });
  }, 1200);
});

document.addEventListener("DOMContentLoaded", () => {
  // ピカチュウ画像
  const pikachuImg =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png";

  // .poketop すべてに画像を入れる
  document.querySelectorAll(".poketop").forEach((img) => {
    img.src = pikachuImg;
  });
});
