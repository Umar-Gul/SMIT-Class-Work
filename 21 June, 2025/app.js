class Bank {
  constructor(bankName) {
    this.bankName = bankName;
    this.branches = [];
  }

  addBranch(branch) {
    this.branches.push(branch);
  }

  showBankInfo() {
    console.log(`Bank: ${this.bankName}`);
    this.branches.forEach(branch => {
      branch.showAccounts();
    });
  }
}

class Branch {
  constructor(branchName) {
    this.branchName = branchName;
    this.accounts = [];
  }

  addAccount(account) {
    this.accounts.push(account);
  }

  showAccounts() {
    console.log(`Branch: ${this.branchName}`);
    this.accounts.forEach(acc => {
      console.log(acc.getAccountInfo());
    });
  }
}

class Account {
  constructor(holderName, accountNumber, balance) {
    this.holderName = holderName;
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  getAccountInfo() {
    return `Account Holder: ${this.holderName}\nAccount No: ${this.accountNumber}\nBalance: ${this.balance}`;
  }
}

class currentAccount extends Account {
  constructor(holderName, accountNumber, balance, overdraftLimit) {
    super(holderName, accountNumber, balance);
    this.overdraftLimit = overdraftLimit;
  }
}
class savingsAccount extends Account {
  constructor(holderName, accountNumber, balance, interestRate) {
    super(holderName, accountNumber, balance);
    this.interestRate = interestRate
  }
}


const myBank = new Bank("HBL Bank");


const lahoreBranch = new Branch("Lahore");
const peshawarBranch = new Branch('Peshawar')


const acc1 = new Account("Umar", "1001", 5000);
const currAccount = new Account("Hammad", "1002", 500000);
const savAccount = new Account("Hassan", "1003", 600000);

myBank.addBranch(lahoreBranch);
lahoreBranch.addAccount(acc1);
peshawarBranch.addAccount(currAccount)
lahoreBranch.addAccount(savAccount)


myBank.showBankInfo();

class Cars {
  constructor(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  }
  getCarinfo() {
    console.log(`Brand: ${this.brand}, Model: ${this.model}, Year: ${this.year}`);

  }
  start() {
    console.log(`${this.brand} ${this.model} is trarting...`);

  }
}
class ElectricCars extends Cars {
  constructor(brand, model, year, batteryLife) {
    super(brand, model, year)
    this.batteryLife = batteryLife
  }
  ElectricCarsInfo() {
    console.log(`Barnd: ${this.brand}, Model: ${this.model}, Year: ${this.year}, battreyLife; ${this.batteryLife}`);

  }

}
const myCars = new Cars("Toyota", "Corola", 2020)
const myElectricCars = new ElectricCars("tesla", "model 3", 2021, "500km")
// console.log(myCars.getCarinfo());
// console.log(myCars.start());
myCars.getCarinfo();
myCars.start()
myElectricCars.ElectricCarsInfo()



class human {
  constructor(gender, Hight, weight) {
    this.gender = gender
    this.Hight = Hight;
    this.weight = weight
  }
  getInfo() {
    console.log(`Gender: ${this.gender}, Hight: ${this.Hight}`);

  }
}

class Student extends human {
  constructor(name, age, year, gender, Hight, weight) {
    super(gender, Hight, weight);

    this.name = name;
    this.age = age;
    this.year = year;


  }
  studentInfo() {
    console.log(`Name: ${this.name}, Gender: ${this.gender} Age: ${this.age}, Hight: ${this.Hight}, Weght: ${this.weight}, Year: ${this.year}`);

  }


}

const humanInfo = new human('Male', '5.5', '80kg')
// humanInfo.getInfo()
const studentInfo = new Student('Umar', 20, '2023', 'male', '5.8', '70kg')
studentInfo.studentInfo()
studentInfo.getInfo()

class Banks {
  constructor(bankName) {
    this.bankName = bankName;
    this.branch = []
  }
  addBranch(branch) {
    this.branch.push(branch)
  }
  bankInfo () {
    console.log(`bankName: ${this.bankName}`);
    
  }
}

//polymorphism
class Branchs extends Banks {
  constructor(bankName, branchName) {
    super(bankName);
    this.branchName = branchName;
    this.accounts = [];
  }
  brachInfo(){
    console.log(`Bank Name: ${this.bankName}, Branch Name: ${this.branchName}`);
    
  }
  addAccount(account) {
    this.branch.push(account);
  }
}

class Accounts {
  constructor(accountHolder, accountNumber, balance) {
    this.accountHolder = accountHolder;
    this.accountNumber = accountNumber;
    this.balance = balance;
  }
  
  accountInfo() {
    console.log(`Accountholder: ${this.accountHolder}, accountNumber: ${this.accountNumber}, Balance: ${this.balance}`);
    
  }
}

const myBankInfo = new Banks(`UBL Bank`)

const myBranchInfo = new Branchs(`HBL Bank`, `Peshawar`)

const myAccounts = new Accounts(`Umar`, `2001`, `50000`)

myBankInfo .addBranch(myBranchInfo);
myBranchInfo.addAccount(myAccounts)

myBankInfo.bankInfo()

// myAccounts.accountInfo()

// myBranchInfo.addAccount(myAccounts.accountInfo())
// myBranchInfo.brachInfo();


