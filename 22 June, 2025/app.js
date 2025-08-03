function* countGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const counter = countGenerator();

console.log(counter.next());
console.log(counter.next());
console.log(counter.next());
console.log(counter.next());

// real World example
// Generator function that simulates paginated API calls
function* fetchPosts() {
    let page = 1;
    const totalPages = 3;

    while (page <= totalPages) {

        yield `Fetching posts from page ${page}...`;
        page++;
    }
}

// Usage
const postFetcher = fetchPosts();

console.log(postFetcher.next().value);
console.log(postFetcher.next().value);
console.log(postFetcher.next().value);
console.log(postFetcher.next().value);

function* fetchBooks() {
    let bookId = 1;
    const totalBooks = 5;
    while (bookId <= totalBooks) {
        yield (`Fetching book with ID: ${bookId}`);
        bookId++;

    }

    const bookDetails = fetchBooks()
    console.log(bookDetails.next().value);
    console.log(bookDetails.next().value);
    console.log(bookDetails.next().value);
    console.log(bookDetails.next().value);


}
for (const request of fetchBooks()) {
    console.log(request);
    
    
}

//example of using a generator function 
function* Loading() {
    yield `Loading...`;
    yield `Loading ... Please wait`;
    yield `Loading... almost done`;
    yield `Loading... completed`;

}

 for (const request of Loading()) {
    console.log(request);
    
}

const loadingMeassage = Loading()
console.log(loadingMeassage.next().value);
console.log(loadingMeassage.next().value);
console.log(loadingMeassage.next().value);
console.log(loadingMeassage.next().value);
console.log(loadingMeassage.next().value);


function* building() {
    yield `Floor 1 is being build`;
    yield `Floor 2 is being build`;
    yield `Floor 3 is being build`;
    yield `Last floor is being build`;

}
const buildings= building()
console.log(buildings.next().value);
console.log(buildings.next().value);
console.log(buildings.next().value);
console.log(buildings.next().value);
console.log(buildings.next().value);



for (const request of building()) {
    console.log(request);
    
}

 
    

// Usage
// const bookFetcher = fetchBooks();
// console.log(bookFetcher.next().value);
// console.log(bookFetcher.next().value);
// console.log(bookFetcher.next().value);
// console.log(bookFetcher.next().value);
// console.log(bookFetcher.next().value);
// console.log(bookFetcher.next().value);


