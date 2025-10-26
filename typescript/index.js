"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var axios = require("axios");
var url = "https://jsonplaceholder.typicode.com/posts/1";
axios.get(url).then(function (response) {
  console.log(response.data);
  // const post=response.data as Post;
  // const userId=post.userId;
  // const title=post.title;
  // const body=post.body;
  // console.log(`User Id is: ${userId} title is: ${title} body is: ${body}`);
});
var add = function (a, b) {
  return a * b;
};
console.log(add(7, 3));
function printInfo(Person) {
  console.log("".concat(Person.first, " ").concat(Person.last));
}
printInfo({ first: "Farman", last: "As" });
var names = ["Raj"];
names.push("Singh");
console.log(names);
