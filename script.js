// P1 Chinese Memory Game (with tones)

const WORDS = [
  { id:"ren",  hanzi:"人", pinyin:"rén"  },
  { id:"yi",   hanzi:"衣", pinyin:"yī"   },
  { id:"wu",   hanzi:"五", pinyin:"wǔ"   },
  { id:"dian", hanzi:"点", pinyin:"diǎn" },
  { id:"ma",   hanzi:"妈", pinyin:"mā"   },
  { id:"ba",   hanzi:"爸", pinyin:"bà"   },
  { id:"mao",  hanzi:"猫", pinyin:"māo"  },
  { id:"yang", hanzi:"羊", pinyin:"yáng" },
];

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const matchesEl = document.getElementById("matches");
const win = document.getElementById("win");
const winMoves = document.getElementById("winMoves");

let first = null, second = null, lock = false;
let moves = 0, matches = 0;

function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function buildDeck(){
  const d=[];
  WORDS.forEach(w=>{
    d.push({pair:w.id,type:"hanzi",value:w.hanzi});
    d.push({pair:w.id,type:"pinyin",value:w.pinyin});
  });
  return shuffle(d);
}

function render(){
  board.innerHTML="";
  buildDeck().forEach(card=>{
    const c=document.createElement("div");
    c.className="card";
    c.dataset.pair=card.pair;
    c.dataset.type=card.type;
    c.dataset.state="down";

    const b=document.createElement("button");
    b.className="cardBtn";
    b.onclick=()=>pick(c);

    const inner=document.createElement("div");
    inner.className="cardInner";

    const f=document.createElement("div");
    f.className="face front";

    const bk=document.createElement("div");
    bk.className="face back";

    const w=document.createElement("div");
    w.className="word "+card.type;
    w.textContent=card.value;

    bk.appendChild(w);
    inner.append(f,bk);
    b.appendChild(inner);
    c.appendChild(b);
    board.appendChild(c);
  });
}

function flip(c,on){
  if(c.dataset.state==="matched")return;
  c.dataset.state=on?"flipped":"down";
}

function pick(c){
  if(lock||c===first||c.dataset.state==="matched")return;

  flip(c,true);

  if(!first){ first=c; return; }

  second=c;
  moves++; movesEl.textContent=moves;

  if(first.dataset.pair===second.dataset.pair &&
     first.dataset.type!==second.dataset.type){
    first.dataset.state=second.dataset.state="matched";
    matches++; matchesEl.textContent=matches;
    first=second=null;
    if(matches===WORDS.length){
      winMoves.textContent=moves;
      win.hidden=false;
    }
  }else{
    lock=true;
    setTimeout(()=>{
      flip(first,false); flip(second,false);
      first=second=null; lock=false;
    },600);
  }
}

document.getElementById("resetBtn").onclick=reset;
document.getElementById("playAgainBtn").onclick=reset;

function reset(){
  moves=0; matches=0;
  movesEl.textContent=0;
  matchesEl.textContent=0;
  win.hidden=true;
  first=second=null;
  render();
}

reset();
