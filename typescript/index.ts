import axios = require("axios");

interface Post {
  userId: number;
  title: string;
  body: string;
}

const url = "https://jsonplaceholder.typicode.com/posts/1";

axios.get(url).then((response) => {
  console.log(response.data);

  // const post=response.data as Post;
  // const userId=post.userId;
  // const title=post.title;
  // const body=post.body;
  // console.log(`User Id is: ${userId} title is: ${title} body is: ${body}`);
});

const add = (a: number, b: number): number => {
  return a * b;
};
console.log(add(7, 3));

function printInfo(Person: { first: String; last: String }): void {
  console.log(`${Person.first} ${Person.last}`);
}
printInfo({ first: "Farman", last: "As" });

const names: String[] = ["Raj"];
names.push("Singh");
console.log(names);
