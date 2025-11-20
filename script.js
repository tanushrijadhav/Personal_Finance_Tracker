// const form = document.getElementById('transaction-form');
// const amountInput = document.getElementById('amount');
// const categoryInput = document.getElementById('category');
// const dateInput = document.getElementById('date');
// const descriptionInput = document.getElementById('description');
// const transactionList = document.getElementById('transaction-list');
// const balanceDisplay = document.getElementById('balance');

// let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// function saveTransactions() {
//   localStorage.setItem('transactions', JSON.stringify(transactions));
// }

// function formatCurrency(num) {
//   return (num < 0 ? '- ' : '') + '$' + Math.abs(num).toFixed(2);
// }

// function renderTransactions() {
//   transactionList.innerHTML = '';

//   transactions.forEach(tx => {
//     const li = document.createElement('li');
//     li.classList.add(tx.amount >= 0 ? 'positive' : 'negative');

//     const detailsDiv = document.createElement('div');
//     detailsDiv.classList.add('details');
//     detailsDiv.textContent = `${tx.date} | ${tx.category} | ${tx.description || ''}`;

//     const amountDiv = document.createElement('div');
//     amountDiv.classList.add('amount');
//     amountDiv.textContent = formatCurrency(tx.amount);

//     li.appendChild(detailsDiv);
//     li.appendChild(amountDiv);

//     transactionList.appendChild(li);
//   });
// }

// function updateBalance() {
//   const total = transactions.reduce((acc, tx) => acc + tx.amount, 0);
//   balanceDisplay.textContent = formatCurrency(total);
// }

// function addTransaction(e) {
//   e.preventDefault();

//   const amount = parseFloat(amountInput.value);
//   const category = categoryInput.value.trim();
//   const date = dateInput.value;
//   const description = descriptionInput.value.trim();

//   if (isNaN(amount) || !category || !date) {
//     alert('Please enter valid amount, category, and date.');
//     return;
//   }

//   const transaction = {
//     id: Date.now(),
//     amount,
//     category,
//     date,
//     description
//   };

//   transactions.push(transaction);
//   saveTransactions();
//   renderTransactions();
//   updateBalance();

//   form.reset();
// }

// function init() {
//   renderTransactions();
//   updateBalance();
// }

// form.addEventListener('submit', addTransaction);
// window.addEventListener('load', init);
const form = document.getElementById('transaction-form');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const descriptionInput = document.getElementById('description');
const transactionList = document.getElementById('transaction-list');
const balanceDisplay = document.getElementById('balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function saveTransactions() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function formatCurrency(num) {
  return (num < 0 ? '- ' : '') + '$' + Math.abs(num).toFixed(2);
}

function renderTransactions() {
  transactionList.innerHTML = '';

  transactions.forEach(tx => {
    const li = document.createElement('li');
    li.classList.add(tx.amount >= 0 ? 'positive' : 'negative');

    // Description (if any)
    if (tx.description) {
      const descDiv = document.createElement('div');
      descDiv.textContent = tx.description;
      descDiv.className = 'description';
      li.appendChild(descDiv);
    }

    // Details row: Category and Date
    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'details';

    const categorySpan = document.createElement('span');
    categorySpan.className = 'category';
    categorySpan.textContent = tx.category;

    const dateSpan = document.createElement('span');
    dateSpan.className = 'date';
    dateSpan.textContent = tx.date;

    detailsDiv.appendChild(categorySpan);
    detailsDiv.appendChild(dateSpan);
    li.appendChild(detailsDiv);

    // Amount
    const amountDiv = document.createElement('div');
    amountDiv.className = 'amount';
    amountDiv.textContent = formatCurrency(tx.amount);
    li.appendChild(amountDiv);

    transactionList.appendChild(li);
  });
}

function updateBalance() {
  const total = transactions.reduce((acc, tx) => acc + tx.amount, 0);
  balanceDisplay.textContent = formatCurrency(total);
}

function addTransaction(e) {
  e.preventDefault();

  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value.trim();
  const date = dateInput.value;
  const description = descriptionInput.value.trim();

  if (isNaN(amount) || !category || !date) {
    alert('Please enter valid amount, category, and date.');
    return;
  }

  const transaction = {
    id: Date.now(),
    amount,
    category,
    date,
    description
  };

  transactions.push(transaction);
  saveTransactions();
  renderTransactions();
  updateBalance();

  form.reset();
}

function init() {
  renderTransactions();
  updateBalance();
}

form.addEventListener('submit', addTransaction);
window.addEventListener('load', init);
