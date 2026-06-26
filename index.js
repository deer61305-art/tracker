let balance = 0;
let income = 0;
let expense = 0;

const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

document.getElementById("btn").addEventListener("click", addTransaction);

function addTransaction(){

    if(text.value === "" || amount.value === ""){
        alert("Fill all fields");
        return;
    }

    const value = Number(amount.value);

    const li = document.createElement("li");

    if(value > 0){
        li.classList.add("plus");
        income += value;
        li.innerHTML = `${text.value} <span>+$${value}</span>`;
    }else{
        li.classList.add("minus");
        expense += Math.abs(value);
        li.innerHTML = `${text.value} <span>-$${Math.abs(value)}</span>`;
    }

    list.appendChild(li);

    balance = income - expense;

    balanceEl.textContent = `$${balance}`;
    incomeEl.textContent = `+$${income}`;
    expenseEl.textContent = `-$${expense}`;

    text.value = "";
    amount.value = "";
}