/*
  script.js
  - 星座ごとに複数の運勢メッセージとラッキーアイテムを用意
  - ボタン押下で選択中の星座に対してランダムに1つを表示する
*/

// 各星座の運勢（日本語でコメント）
const fortunes = {
  aries: {
    name: '牡羊座（おひつじ座）',
    messages: ['行動力が光る日。小さな一歩が吉。','新しいことに挑戦すると良い結果が出るかも。','思い切った決断が運気UP。'],
    items: ['赤いスカーフ','スポーツシューズ','ノート']
  },
  taurus: {
    name: '牡牛座（おうし座）',
    messages: ['安定志向が吉。着実に進めよう。','美味しいものが幸運を呼ぶ日。','落ち着いた行動が信頼を生む。'],
    items: ['コーヒー','ブックマーク','アロマキャンドル']
  },
  gemini: {
    name: '双子座（ふたご座）',
    messages: ['会話が鍵。人との繋がりを大切に。','好奇心が吉を呼ぶ。新情報に注目。','機転が利く日。頼られるかも。'],
    items: ['メモ帳','イヤホン','カラフルなペン']
  },
  cancer: {
    name: '蟹座（かに座）',
    messages: ['家庭や友人との時間が安らぎをくれる。','感受性が高まる日。直感を大切に。','丁寧な対応が評価に繋がる。'],
    items: ['写真','ブランケット','ティーカップ']
  },
  leo: {
    name: '獅子座（しし座）',
    messages: ['リーダーシップが活きる日。人前で輝くチャンス。','自信を持って行動しよう。','注目を浴びる予感。身だしなみに注意。'],
    items: ['ネックレス','サングラス','ノートパソコン']
  },
  virgo: {
    name: '乙女座（おとめ座）',
    messages: ['細かい気配りが評価に。整えることが吉。','計画を練るとスムーズに進む。','健康面に注意を払うと良い日。'],
    items: ['手帳','ハンドクリーム','加湿器']
  },
  libra: {
    name: '天秤座（てんびん座）',
    messages: ['バランス感覚が冴える。調整役に向く日。','美しいものに触れて運気UP。','協調性がポイント。人との調和を大切に。'],
    items: ['香水','花','小さな鏡']
  },
  scorpio: {
    name: '蠍座（さそり座）',
    messages: ['深い集中が成果を生む。秘密が味方に。','強い意志が運を切り開く。','情熱が伝わりやすい日。'],
    items: ['黒い手帳','赤いペン','キャンドル']
  },
  sagittarius: {
    name: '射手座（いて座）',
    messages: ['冒険心が吉。新しい体験に手を伸ばして。','学びが運を呼ぶ。好奇心を大切に。','自由な発想が良い結果を生む。'],
    items: ['旅行ガイド','バックパック','スニーカー']
  },
  capricorn: {
    name: '山羊座（やぎ座）',
    messages: ['努力が評価される日。コツコツが吉。','目標に向けた小さな前進が大切。','慎重さが功を奏する場面あり。'],
    items: ['手袋','名刺入れ','時計']
  },
  aquarius: {
    name: '水瓶座（みずがめ座）',
    messages: ['独創的なアイデアが光る。人とは違う視点を活かして。','仲間と協力すると良い成果に。','自由な発想を大切に。'],
    items: ['メモアプリ','ユニークなアクセサリー','USBメモリ']
  },
  pisces: {
    name: '魚座（うお座）',
    messages: ['優しさが回りに伝わる。感性を大切に。','リラックスが幸運を呼ぶ。水に関することに吉。','夢や直感に耳を傾けて。'],
    items: ['海の写真','入浴剤','絵本']
  }
};

// 全星座の messages/itemsをランダムにするためにまとめる
// どの星座を選んでも、ここからランダムに1つずつ選んで表示
const allMessages = Object.keys(fortunes).reduce((acc, k) => acc.concat(fortunes[k].messages), []);
const allItems = Object.keys(fortunes).reduce((acc, k) => acc.concat(fortunes[k].items), []);

// 配列からランダム
function randomOf(arr){
  return arr[Math.floor(Math.random()*arr.length)];
}

// 選択された星座の運勢を画面に表示
function showFortune(){
  const select = document.getElementById('zodiac');
  const key = select.value; // 例: 'aries'
  const data = fortunes[key];
  const resultEl = document.getElementById('result');

  // 今日の日付を日本語で取得
  const today = new Date();
  const dateStr = today.toLocaleDateString('ja-JP', {year:'numeric',month:'long',day:'numeric'});

  // メッセージとラッキーアイテムをランダムで選択（星座選択に制限されない）
  const message = randomOf(allMessages);
  const item = randomOf(allItems);

  // 結果表示用のHTMLを作成
  resultEl.innerHTML = `
    <div class="sign-name">${data.name} - ${dateStr}</div>
    <div class="message">「${message}」</div>
    <div class="lucky">ラッキーアイテム: ${item}</div>
  `;

  // アニメーション用クラスを付与して「ふわっと浮き上がる」演出
  resultEl.classList.remove('animate-pop');
  // 強制的に再計算してからクラスを再追加
  void resultEl.offsetWidth;
  resultEl.classList.add('animate-pop');
}

// 初期化：ボタンにイベントを結びつける
document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.getElementById('fortuneBtn');
  btn.addEventListener('click', showFortune);

  // Enterでボタンを押せるように、selectの後にフォーカスがある場合はキー操作を補助
  const select = document.getElementById('zodiac');
  select.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter') showFortune();
  });



  // 画面背景用にランダムな星を生成（100個生成）
  createStars(100);
});

// 星を動的に生成して背景に配置する関数
function createStars(count){
  const field = document.createElement('div');
  field.className = 'star-field';

  // 画面幅/高さに応じて星を配置
  for(let i=0;i<count;i++){
    const star = document.createElement('span');
    star.className = 'star';

    // ランダム位置（%）
    const left = Math.random()*100;
    const top = Math.random()*100;

    // ランダムサイズ 1px - 3px
    const size = (Math.random()*2) + 1; // 1..3

    // ランダムなアニメーション時間 2s - 6s
    const duration = (Math.random()*4) + 2; // 2..6

    // ランダムな遅延 0s - 6s
    const delay = Math.random()*6;

    // 位置、サイズ、アニメ時間・遅延
    star.style.left = left + '%';
    star.style.top = top + '%';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.animationDuration = duration + 's';
    star.style.animationDelay = delay + 's';
    star.style.opacity = (0.4 + Math.random()*0.6).toString();

    field.appendChild(star);
  }

  // bodyに追加して背景として表示
  document.body.appendChild(field);
}
