//delay関数自作
function delay(ms) {
  return new Promise((resolve)=> {
    setTimeout(() => {
      resolve()
    }, ms);
  })
}
//descとdisp2を変数に入れる
const descElm = document.getElementById('desc')

//ゲームスタート
function gameStart() {
  document.getElementById('startBtn').remove()
  jankenReady()
}

async function jankenReady() {
  descElm.textContent = '最初はグー'
  await delay(1000)
  descElm.textContent = 'じゃんけん'
  await delay(1000)
}

const canChoiceHand = ['グー', 'チョキ', 'パー']

