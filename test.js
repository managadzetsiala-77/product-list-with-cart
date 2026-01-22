let numbers = [1, 2, 5, 3, 4, 5, 6, 5, 7, 8, 5, 9, 10, 5];
numbers = numbers.filter((item) => {
  return item !== 5;
});
console.log(numbers);
//Secvla romelime ricxvis
let newnumbers = numbers.map((item) => {
  // if (item === 4){
  //     item = 7
  // }
  item === 4 ? (item = 7) : item;  //თუ არის 4 შეცვალოს 7-ით თუ არა დააბრუნოს იგივე მნიშვნელობა
  return item;
});
console.log(newnumbers);
