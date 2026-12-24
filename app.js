const screens={
  splash:document.getElementById("splash"),
  home:document.getElementById("home"),
  account:document.getElementById("account"),
  allTransactions:document.getElementById("allTransactions"),
  allAccounts:document.getElementById("allAccounts")
};

const currentPreviewTransactions=[
  ["sains","Sainsbury's","Thursday, 24 Dec","- £2.25","Pending"],
  ["initials","CAMBRIDGESHIRE PCC","Wednesday, 23 Dec","+ £2,287.29",""],
  ["card","GDK CAMBRIDGE","Wednesday, 23 Dec","- £2.19","Pending"],
  ["card","APPLE.COM/BILL","Wednesday, 23 Dec","- £8.99","Pending"],
  ["shop","M&S","Wednesday, 23 Dec","- £50.99","Pending"],
  ["bp","SF Connect","Tuesday, 22 Dec","- £2.00","Pending"],
  ["apple","Apple","Tuesday, 22 Dec","- £19.99",""],
  ["card","Unibet","Monday, 21 Dec","+ £1,075.00",""],
  ["grid","FLINT HOUSE POLICE","Monday, 21 Dec","- £10.00",""],
  ["card","Unibet","Sunday, 20 Dec","- £1,000.00","Pending"],
  ["shop","SUMUP *LITTLE ACORN F","Saturday, 19 Dec","- £5.00",""],
  ["bus","UBR* PENDING.UBER.COM","Saturday, 19 Dec","- £8.35",""],
  ["asda","Asda","Saturday, 19 Dec","- £4.00",""],
  ["drink","HUDSON'S ALE HOUSE","Friday, 18 Dec","- £20.35",""],
  ["basket","WAITROSE STORES","Friday, 18 Dec","- £16.20",""]
];

const currentTransactionHistory=[
  {date:"Thursday, 24 Dec",total:"- £2.25",items:[["sains","Sainsbury's","- £2.25","Pending"]]},
  {"date":"Wednesday, 23 Dec","total":"+ £2,225.12","items":[["initials","CAMBRIDGESHIRE PCC","+ £2,287.29","CP"],["card","GDK CAMBRIDGE","- £2.19","Pending"],["card","APPLE.COM/BILL","- £8.99","Pending"],["shop","M&S","- £50.99","Pending"]]},
  {date:"Tuesday, 22 Dec",total:"- £21.99",items:[["bp","SF Connect","- £2.00","Pending"],["apple","Apple","- £19.99"]]},
  {date:"Monday, 21 Dec",total:"+ £1,065.00",items:[["card","Unibet","+ £1,075.00"],["grid","FLINT HOUSE POLICE","- £10.00"]]},
  {date:"Sunday, 20 Dec",total:"- £1,000.00",items:[["card","Unibet","- £1,000.00"]]},
  {date:"Saturday, 19 Dec",total:"- £17.35",items:[["shop","SUMUP *LITTLE ACORN F","- £5.00"],["bus","UBR* PENDING.UBER.COM","- £8.35"],["asda","Asda","- £4.00"]]},
  {date:"Friday, 18 Dec",total:"- £135.14",items:[
    ["drink","HUDSON'S ALE HOUSE","- £20.35"],
    ["basket","WAITROSE STORES","- £16.20"],
    ["apple","Apple","- £89.99"],
    ["greggs","GREGGS","- £4.25"],
    ["tesco","Tesco","- £1.35"],
    ["tfl","TFL TRAVEL CHARGE","- £3.00"]
  ]},
  {date:"Wednesday, 16 Dec",total:"- £29.89",items:[
    ["train","The Trainline","- £20.69"],
    ["mcd","McDonald's","- £9.20"]
  ]},
  {date:"Tuesday, 15 Dec",total:"- £1.80",items:[
    ["drink","ADDENBROOKE'S HOSPITAL","- £1.80"]
  ]},
  {date:"Monday, 14 Dec",total:"- £1.80",items:[
    ["shop","SUMUP *TUCK SHOP - CA","- £1.80"]
  ]},
  {date:"Saturday, 12 Dec",total:"- £2.35",items:[
    ["sains","Sainsbury's","- £2.35"]
  ]},
  {date:"Friday, 11 Dec",total:"- £4.25",items:[
    ["tesco","Tesco","- £1.75"],
    ["shop","FLYINGTIGERCAMBRIDGE","- £2.50"]
  ]},
  {date:"Thursday, 10 Dec",total:"- £19.99",items:[
    ["shop","APPLE.COM/BILL","- £19.99"]
  ]},
  {date:"Tuesday, 8 Dec",total:"- £16.94",items:[
    ["bus","UBR* PENDING.UBER.COM","- £16.94"]
  ]},
  {date:"Monday, 7 Dec",total:"- £12.90",items:[
    ["drink","PINT SHOP","- £8.20"],
    ["council","Peterborough City Council","- £4.70"]
  ]},
  {date:"Sunday, 6 Dec",total:"- £1.30",items:[
    ["shop","NYX*CAMBRIDGESHIRECONS","- £0.65"],
    ["shop","NYX*CAMBRIDGESHIRECONS","- £0.65"]
  ]},
  {date:"Saturday, 5 Dec",total:"- £1.99",items:[
    ["shop","APPLE.COM/BILL","- £1.99"]
  ]},
  {date:"Friday, 4 Dec",total:"- £16.22",items:[
    ["bank","Barclays fees & charges","- £16.22"]
  ]},
  {date:"Wednesday, 2 Dec",total:"- £3.86",items:[
    ["mcd","McDonald's","- £3.86"]
  ]},
  {date:"Tuesday, 1 Dec",total:"- £21.90",items:[
    ["heart","PHARMACY2U","- £9.90"],
    ["shop","GOOGLE*WORKSPACE IDEAL","- £7.00"],
    ["heart","PINKRIBBON LOTTERY","- £5.00"]
  ]},
  {date:"Monday, 30 Nov",total:"- £100.00",items:[
    ["grid","HUGH GALLACHER","- £100.00"]
  ]},
  {date:"Sunday, 29 Nov",total:"- £3.80",items:[
    ["shop","CAMBRIDGE VENDING SOLU","- £1.60"],
    ["shop","CAMBRIDGE VENDING SOLU","- £2.20"]
  ]},
  {date:"Saturday, 28 Nov",total:"- £2.49",items:[
    ["kfc","KFC","- £2.49"]
  ]},
  {date:"Friday, 27 Nov",total:"- £28.40",items:[
    ["initials","MISS PD CLARKE","- £2,000.00","MC"],
    ["initials","Joseph Howell","+ £40.00","JH"],
    ["initials","CAMBRIDGESHIRE PCC","+ £1,931.60","CP"]
  ]},
  {date:"Thursday, 26 Nov",total:"+ £404.64",items:[
    ["initials","Cambridge Kung Fu","+ £416.60","CF"],
    ["sains","Sainsbury's","- £2.50"],
    ["shop","NAME-CHEAP.COM* OTXMFK","- £9.46"]
  ]},
  {date:"Wednesday, 25 Nov",total:"- £23.84",items:[
    ["amazon","Amazon","- £21.99"],
    ["bp","SF Connect","- £1.85"]
  ]},
  {date:"Tuesday, 24 Nov",total:"- £19.99",items:[
    ["shop","APPLE.COM/BILL","- £19.99"]
  ]}
];


const oldSavingsHistory=[
  {date:"Saturday, 5 Dec",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]},
  {date:"Tuesday, 1 Dec",total:"+ £0.17",items:[
    ["grid","INTEREST PAID GROSS","+ £0.17"]
  ]},
  {date:"Saturday, 21 Nov",total:"- £185.00",items:[
    ["bank","Barclays current account","- £25.00"],
    ["bank","Barclays current account","- £160.00"]
  ]},
  {date:"Saturday, 7 Nov",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]},
  {date:"Saturday, 31 Oct",total:"+ £0.23",items:[
    ["grid","INTEREST PAID GROSS","+ £0.23"]
  ]},
  {date:"Friday, 16 Oct",total:"- £359.60",items:[
    ["initials","CRAIG GALLACHER","- £359.60","CG"]
  ]},
  {date:"Friday, 9 Oct",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]},
  {date:"Thursday, 1 Oct",total:"+ £0.20",items:[
    ["grid","INTEREST PAID GROSS","+ £0.20"]
  ]},
  {date:"Friday, 11 Sep",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]},
  {date:"Saturday, 29 Aug",total:"+ £0.03",items:[
    ["grid","INTEREST PAID GROSS","+ £0.03"]
  ]},
  {date:"Wednesday, 19 Aug",total:"- £180.00",items:[
    ["initials","CRAIG GALLACHER","- £180.00","CG"]
  ]},
  {date:"Friday, 14 Aug",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]},
  {date:"Saturday, 1 Aug",total:"+ £0.03",items:[
    ["grid","INTEREST PAID GROSS","+ £0.03"]
  ]},
  {date:"Monday, 20 Jul",total:"- £179.80",items:[
    ["bank","Barclays savings","- £89.90"],
    ["bank","Barclays savings","- £89.90"]
  ]},
  {date:"Friday, 17 Jul",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]},
  {date:"Wednesday, 1 Jul",total:"+ £0.17",items:[
    ["grid","INTEREST PAID GROSS","+ £0.17"]
  ]},
  {date:"Saturday, 27 Jun",total:"- £179.80",items:[
    ["bank","Barclays savings","- £89.90"],
    ["bank","Barclays savings","- £89.90"]
  ]},
  {date:"Friday, 19 Jun",total:"+ £179.80",items:[
    ["initials","HMRC CHILD BENEFIT","+ £179.80","HB"]
  ]}
];

const transactionHistories={
  current:currentTransactionHistory,
  old:oldSavingsHistory
};

const accounts={
  current:{
    title:"Best Account Ever",
    number:"40-xx-xx  00058321",
    balance:"£2,507.93",
    transactions:currentPreviewTransactions
  },
  shavings:{
    title:"Shavings",
    number:"40-xx-xx  00074916",
    balance:"£0.04",
    transactions:[
      ["transfer","Interest","Friday, 18 Dec","+ £0.01",""],
      ["transfer","Transfer in","Thursday, 17 Dec","+ £0.03",""]
    ]
  },
  old:{
    title:"Hol Bols Old Savings",
    number:"40-xx-xx  00036284",
    balance:"£184.25",
    transactions:[
      ["initials","HMRC CHILD BENEFIT","Saturday, 5 Dec","+ £179.80",""],
      ["grid","INTEREST PAID GROSS","Tuesday, 1 Dec","+ £0.17",""],
      ["bank","Barclays current account","Saturday, 21 Nov","- £25.00",""],
      ["bank","Barclays current account","Saturday, 21 Nov","- £160.00",""],
      ["initials","HMRC CHILD BENEFIT","Saturday, 7 Nov","+ £179.80",""],
      ["grid","INTEREST PAID GROSS","Saturday, 31 Oct","+ £0.23",""],
      ["initials","CRAIG GALLACHER","Friday, 16 Oct","- £359.60",""]
    ]
  },
  bonn:{
    title:"Bonn Dosh",
    number:"40-xx-xx  00081643",
    balance:"£5,623.00",
    transactions:[
      ["transfer","Transfer in","Friday, 18 Dec","+ £500.00",""],
      ["transfer","Interest","Tuesday, 1 Dec","+ £3.12",""]
    ]
  },
  holl:{
    title:"Holl Dosh",
    number:"40-xx-xx  00029578",
    balance:"£9,134.00",
    transactions:[
      ["transfer","Transfer in","Thursday, 17 Dec","+ £750.00",""],
      ["transfer","Interest","Tuesday, 1 Dec","+ £5.48",""]
    ]
  },
  barclaycard:{
    title:"Barclaycard Platinum",
    number:"VISA 6382",
    balance:"£0.00",
    transactions:[
      ["card","No recent activity","","£0.00",""]
    ]
  }
};

let activeAccountId="current";
let loadingTimer;
function loadScreen(name,delay,render){
  clearTimeout(loadingTimer);
  const current=document.querySelector(".screen-active");
  if(!current)return;
  const overlay=document.createElement("div");
  overlay.className="prototype-loading";
  overlay.setAttribute("role","status");
  overlay.setAttribute("aria-label","Loading");
  overlay.innerHTML=Array.from({length:4},()=>'<div class="prototype-skeleton"><i></i><span></span><b></b></div>').join("");
  current.querySelector(".prototype-loading")?.remove();
  current.appendChild(overlay);
  loadingTimer=setTimeout(()=>{overlay.remove();render();},delay);
}
const loadingStyle=document.createElement("style");
loadingStyle.textContent=`.prototype-loading{position:fixed;inset:0;z-index:100;background:#f4f4f4;max-width:430px;margin:auto;padding:calc(90px + env(safe-area-inset-top)) 20px 20px;pointer-events:auto}.prototype-skeleton{height:72px;background:white;border-radius:12px;margin-bottom:10px;display:flex;align-items:center;gap:12px;padding:14px}.prototype-skeleton i,.prototype-skeleton span,.prototype-skeleton b{display:block;background:#e4e7ea;border-radius:6px;height:14px}.prototype-skeleton i{width:36px;height:36px}.prototype-skeleton span{width:45%}.prototype-skeleton b{width:20%;margin-left:auto}`;
document.head.appendChild(loadingStyle);

function show(name){
  Object.values(screens).forEach(s=>s.classList.remove("screen-active"));
  screens[name].classList.add("screen-active");
  window.scrollTo(0,0);
}

function iconMarkup(kind,label=""){
  const safeLabel=label.replace(/[^A-Za-z0-9]/g,"").slice(0,2).toUpperCase();
  const map={
    grid:"••••", card:"▭", shop:"♙", bus:"▣", asda:"ASDA", drink:"▱",
    basket:"▤", apple:"●", greggs:"G", tesco:"TESCO", tfl:"○", train:"♡",
    mcd:"M", sains:"S", council:"PC", bank:"B", heart:"♡", kfc:"KFC",
    amazon:"a", bp:"bp", transfer:"↔"
  };
  return `<span class="merchant-mark merchant-${kind}">${map[kind]||safeLabel||"•"}</span>`;
}

function openAccount(id){
  activeAccountId=id;
  const a=accounts[id];
  document.getElementById("accountTitle").textContent=a.title;
  document.getElementById("accountNumber").textContent=a.number;
  document.getElementById("accountBalance").textContent=a.balance;
  document.querySelector(".balance-label").innerHTML="Available balance";
  document.querySelector(".overdraft").style.display="none";
  const holder=document.getElementById("transactions");
  holder.innerHTML="";
  a.transactions.forEach(([kind,name,date,amount,pending])=>{
    const row=document.createElement("div");
    row.className="txn";
    row.innerHTML=`<div class="txn-icon">${iconMarkup(kind,name)}</div>
      <div class="txn-main"><strong>${name}</strong><span>${date}</span></div>
      <div class="txn-amount ${amount.trim().startsWith("+")?"credit":""}">${amount}${pending?`<small>${pending}</small>`:""}</div>`;
    holder.appendChild(row);
  });
  document.getElementById("viewAllTransactions").style.display=transactionHistories[id]?"flex":"none";
  show("account");
}

function renderAllTransactions(){
  const holder=document.getElementById("allTransactionsList");
  holder.innerHTML="";
  const account=accounts[activeAccountId];
  const history=transactionHistories[activeAccountId]||[];
  document.getElementById("allTransactionsTitle").textContent=account.title;
  document.getElementById("allTransactionsNumber").textContent=account.number;
  history.forEach(group=>{
    const section=document.createElement("section");
    section.className="transaction-day";
    const header=document.createElement("div");
    header.className="transaction-day-header";
    header.innerHTML=`<span>${group.date}</span><span>Total: ${group.total}</span>`;
    section.appendChild(header);

    group.items.forEach(([kind,name,amount,customLabel])=>{
      const row=document.createElement("div");
      row.className="history-txn";
      row.innerHTML=`<div class="history-icon">${kind==="initials"
        ? `<span class="merchant-mark merchant-initials">${customLabel}</span>`
        : iconMarkup(kind,name)}</div>
        <div class="history-name">${name}</div>
        <div class="history-amount ${amount.trim().startsWith("+")?"credit":""}">${amount}${customLabel==="Pending"?`<small>Pending</small>`:""}</div>`;
      section.appendChild(row);
    });
    holder.appendChild(section);
  });
}

document.querySelectorAll("[data-account]").forEach(btn=>btn.addEventListener("click",()=>loadScreen("account",400,()=>openAccount(btn.dataset.account))));
document.getElementById("backButton").addEventListener("click",()=>show("home"));
document.getElementById("viewAllAccounts").addEventListener("click",()=>loadScreen("allAccounts",350,()=>show("allAccounts")));
document.getElementById("allAccountsBack").addEventListener("click",()=>show("home"));
document.getElementById("viewAllTransactions").addEventListener("click",()=>{
  loadScreen("allTransactions",500,()=>{renderAllTransactions();show("allTransactions");});
});
document.getElementById("allTransactionsBack").addEventListener("click",()=>show("account"));
setTimeout(()=>show("home"),1400);
