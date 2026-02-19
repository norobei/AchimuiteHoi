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
    alert('あいこで')
    descElm.textContent = 'あいこで'
    dispElm.replaceChildren()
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
  dispElm.replaceChildren()
  descElm.textContent = 'あっちむいて'
  canChoiceDirection.forEach((direction) => {
    console.log(direction);
    const btn = document.createElement('button')
    btn.textContent = direction
    btn.addEventListener('click',() => judgeAttackHoi(direction))
    dispElm.appendChild(btn)
  })
}



function judgeAttackHoi(myDirection) {
  //コンピューターの向きを作る。
  const computerDirection = canChoiceDirection[Math.floor(Math.random()*4)]
  alert('自分:' + myDirection)
  alert('相手:' + computerDirection)
  if(myDirection===computerDirection) {
    alert('あなたの勝ちです')
  }  else {
    alert('続けます')
    dispElm.replaceChildren()
    readyJanken()
  }
}
function defenceAchiimuiteHoi() {
  alert('守ります')
  dispElm.replaceChildren()
  descElm.textContent = 'あっちむいて'
  canChoiceDirection.forEach((direction) => {
    console.log(direction);
    const btn = document.createElement('button')
    btn.textContent = direction
    btn.addEventListener('click',() => judgeDefenceHoi(direction))
    dispElm.appendChild(btn)
  })
}

function judgeDefenceHoi(myDirection) {
  //コンピューターの向きを作る。
  const computerDirection = canChoiceDirection[Math.floor(Math.random()*4)]
  alert('自分:' + myDirection)
  alert('相手:' + computerDirection)
  if(myDirection===computerDirection) {
    alert('あなたの負けです')
  }  else {
    alert('続けます')
    dispElm.replaceChildren()
    readyJanken()
  }
}
