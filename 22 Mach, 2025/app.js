console.log("Hello Wellcome to today class");

function Plane(name, price, space, transfer, pages, discountMonth) {
    this.name = name;
    this.price = price;
    this.space = space;
    this.transfer = transfer;
    this.pages = pages;
    this.discountMonth = discountMonth;
    this.calculateAnualPrice = function (discountPercentage) {
        let bestPrice = price;
        const currnentDate = new Date()
        const currentMonth = currnentDate.getMonth()
        for (let index = 0; index < this.discountMonth.length; index++) {
            const element = this.discountMonth[index];
            if (element === currentMonth) {
                bestPrice = this.price * discountPercentage;
                break;
            }
        }
        return bestPrice * 12
    }
}

const plane1 = new Plane("Basic", 3.33, 100, 1000, 10, [6, 7])
console.log("Plane1 :", plane1);
const plane2 = new Plane("Premiun", 5.99, 500, 500, 50, [6, 7, 11])
console.log("Plane2", plane2);

plane2Discount = plane2.calculateAnualPrice(0.7)
console.log('Plane2Discount', plane2Discount);

plane1Discount = plane1.calculateAnualPrice(0.7)
console.log('Plane1Discount', plane1Discount);
