// Bank System Data
let accounts = {};
let currentAccount = null;

// Create Account Function
function createAccount() {
    const accountHolder = document.getElementById('account-holder').value;
    const accountNumber = document.getElementById('account-number').value;

    if (accountHolder === '' || accountNumber === '') {
        alert('Please fill in both fields!');
        return;
    }

    if (accounts[accountNumber]) {
        alert('Account with this number already exists!');
        return;
    }

    accounts[accountNumber] = {
        holder: accountHolder,
        balance: 0,
        transactionHistory: []
    };

    currentAccount = accountNumber;
    document.getElementById('create-account-section').style.display = 'none';
    document.getElementById('banking-actions-section').style.display = 'block';
    document.getElementById('welcome-message').innerText = `Welcome, ${accountHolder}!`;

    alert('Account created successfully!');
}

// Deposit Function
function showDeposit() {
    document.getElementById('deposit-section').style.display = 'block';
}

function closeDeposit() {
    document.getElementById('deposit-section').style.display = 'none';
}

function deposit() {
    const amount = parseFloat(document.getElementById('deposit-amount').value);
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount!');
        return;
    }
    accounts[currentAccount].balance += amount;
    accounts[currentAccount].transactionHistory.push(`Deposited: $${amount}`);
    closeDeposit();
    alert('Deposit successful!');
}

// Withdraw Function
function showWithdraw() {
    document.getElementById('withdraw-section').style.display = 'block';
}

function closeWithdraw() {
    document.getElementById('withdraw-section').style.display = 'none';
}

function withdraw() {
    const amount = parseFloat(document.getElementById('withdraw-amount').value);
    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount!');
        return;
    }
    if (accounts[currentAccount].balance < amount) {
        alert('Insufficient funds!');
        return;
    }
    accounts[currentAccount].balance -= amount;
    accounts[currentAccount].transactionHistory.push(`Withdrew: $${amount}`);
    closeWithdraw();
    alert('Withdrawal successful!');
}

// Transfer Function
function showTransfer() {
    document.getElementById('transfer-section').style.display = 'block';
}

function closeTransfer() {
    document.getElementById('transfer-section').style.display = 'none';
}

function transfer() {
    const receiverAccountNumber = document.getElementById('transfer-account-number').value;
    const amount = parseFloat(document.getElementById('transfer-amount').value);

    if (isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount!');
        return;
    }

    if (!accounts[receiverAccountNumber]) {
        alert('Receiver account not found!');
        return;
    }

    if (accounts[currentAccount].balance < amount) {
        alert('Insufficient funds!');
        return;
    }

    accounts[currentAccount].balance -= amount;
    accounts[receiverAccountNumber].balance += amount;
    accounts[currentAccount].transactionHistory.push(`Transferred: $${amount} to Account ${receiverAccountNumber}`);
    accounts[receiverAccountNumber].transactionHistory.push(`Received: $${amount} from Account ${currentAccount}`);

    closeTransfer();
    alert('Transfer successful!');
}

// View Balance Function
function viewBalance() {
    document.getElementById('balance').innerText = `$${accounts[currentAccount].balance}`;
    document.getElementById('balance-section').style.display = 'block';
}

// View Transaction History Function
function viewTransactionHistory() {
    const history = accounts[currentAccount].transactionHistory;
    const historyList = document.getElementById('transaction-history');
    historyList.innerHTML = '';
    history.forEach(transaction => {
        const listItem = document.createElement('li');
        listItem.innerText = transaction;
        historyList.appendChild(listItem);
    });
    document.getElementById('transaction-history-section').style.display = 'block';
}

function closeTransactionHistory() {
    document.getElementById('transaction-history-section').style.display = 'none';
}
