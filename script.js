//delay関数自作
function delay(ms) {
  return new Promise((resolve)=> {
    setTimeout(() => {
      resolve()
    }, ms);
  })
}
//descとdispを変数に入れる
const descElm = document.getElementById('desc')
const dispElm = document.getElementById('disp')

//ゲームスタート
function gameStart() {
  document.getElementById('startBtn').remove()
  readyJanken()
}
/** じゃんけんの準備 */
async function readyJanken() {
  descElm.textContent = '最初はグー'
  await delay(1000)
  descElm.textContent = 'じゃんけん'
  await delay(1000)
  playJanken()
}

const canChoiceHand = ['グー', 'チョキ', 'パー']

function playJanken() {
  canChoiceHand.forEach((hand) => {
    console.log(hand);
    const btn = document.createElement('button')
    btn.textContent = hand
    btn.addEventListener('click',() => judgeJanken(hand))
    dispElm.appendChild(btn)
  })
}

function judgeJanken(myHand) {
  // コンピューターの手をランダムで作る。
  const conputerHand = canChoiceHand[Math.floor(Math.random() * 3)]
  alert('自分' + myHand)
  alert('あいて'+ conputerHand)
  if(myHand===conputerHand) {
    descElm.textContent = 'あいこで'
    dispElm.innerHTML=''
    playJanken()
  } else if((myHand=='グー'&&conputerHand=='チョキ')||(myHand=='チョキ'&&conputerHand=='パー') || (myHand=='パー'&&conputerHand=='グー')) {
      attackAchimuiteHoi()
  } else {
    defenceAchiimuiteHoi()
  }
}

const canChoiceDirection = ['左', '上', '右','下']

function attackAchimuiteHoi() {
  alert('攻めます')
  dispElm.innerHTML = ""
  descElm.textContent = 'あっちむいて'
  canChoiceDirection.forEach((direction) => {
    console.log(direction);
    const btn = document.createElement('button')
    btn.textContent = direction
    btn.addEventListener('click',() => judgeAttackHoi(direction))
    dispElm.appendChild(btn)
  })
}

function judgeAttackHoi() {
  alert('judgeが呼ばれました')  
}
function defenceAchiimuiteHoi() {
  alert('守ります')
  dispElm.innerHTML = ""
  descElm.textContent = 'あっちむいて'
  canChoiceDirection.forEach((direction) => {
    console.log(direction);
    const btn = document.createElement('button')
    btn.textContent = direction
    btn.addEventListener('click',() => judgeDefenceHoi(direction))
    dispElm.appendChild(btn)
  })
}

function judgeDefenceHoi() {
  alert('守るときのjudge')
}
