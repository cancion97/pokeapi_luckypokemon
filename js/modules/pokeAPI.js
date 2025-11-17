export default async function fetchPokemonData(pokemon) {
  try {
    // pokeAPIからデータを取得して変数に格納
    const pokeData = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemon}`
    );

    // ステータスコードが200番台以外の場合はエラーを投げる
    if (!pokeData.ok) {
      throw new Error(
        `エラーが発生しました。ステータスコード: ${pokeData.status}`
      );
    }
    // pokeDataのJSON形式をオブジェクトに変換
    const data = await pokeData.json();
    //画像のsrc属性と名前とってきてる
    const speciesData = await fetch(
      `https://pokeapi.co/api/v2/pokemon-species/${pokemon}`
    );
    if (!speciesData.ok) {
      throw new Error(
        `エラーが発生しました。ステータスコード: ${speciesData.status}`
      );
    }
    const species = await speciesData.json();

    // 画像URLと日本語名を取得
    const imageUrl = data.sprites.other["official-artwork"].front_default;
    const jpNameObj = species.names.find((n) => n.language.name === "ja");
    const jpName = jpNameObj ? jpNameObj.name : data.name; // fallbackで英語
    const pokeImage = document.getElementById("pokeimg");
    //それをimgに代入
    pokeImage.src = imageUrl;
    // APIから取得したオブジェクトを処理する項目
    document.getElementById("pokeimg").src = imageUrl;
    console.log(data);
    document.querySelector(".pokename").textContent = jpName;

    let content_area = document.getElementById("contentarea");
    content_area.src = "images/pointer02.png";

    //名前+グッズの購入はこちらとなるようにする
    const text = document.querySelector("#text");
    text.textContent = `${jpName}をポケモンセンターで探す`;

    //それぞれのポケモンのリンクに飛ぶように
    let link = document.querySelector("#link");

    //topを隠してluckyを表示　ボタンの文字を書き換え

    const topBtn = document.querySelector(".topbtn");
    const startBtn = document.querySelector("#startbtn");
    const serchbox = document.querySelector(".serchbox");
    startBtn.textContent = "もう一度やる";

    topBtn.classList.add("active");
    serchbox.classList.add("active");

    //空のpタグに文章を挿入
    const text02 = document.querySelector("#text02");
    text02.textContent = "ラッキーポケモンを身につけてお出かけしよう!";

    //urlに名前を挿入
    const url = `https://www.pokemoncenter-online.com/search/?q=${jpName}&lang=ja_JP`;
    console.log(url);

    link.href = url;

    //ここまで
  } catch (err) {
    // エラーが発生した場合はcatch()でエラー内容をコンソールに表示
    console.log(err);
  }
}

//　ここからが本番です。
// fetch()を使ってpokeAPIからデータを取得できたので、
// 取得したデータをHTMLに反映させていきましょう。
// 例えば、ポケモンの名前や画像、タイプなどを表示することができます。
// さらに、ユーザーがポケモンの名前やIDを入力して検索できるようにすることも可能です。
// これにより、インタラクティブなポケモン図鑑のようなものを作成できます。

// 例えば、ボタンを押すとランダムなポケモンが表示されるようになったり、
// 検索バーに名前やIDを入力して特定のポケモンを表示できるようになったりします。

// そのためにはどんなHTML要素が必要か、どのようにJavaScriptで操作するかを考え、実装していきましょう。
