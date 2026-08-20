const querystring = require("querystring");

const query = "name=Lan&course=NodeJS&score=9";

const parsedData = querystring.parse(query);

console.log("Dữ liệu sau khi parse:");
console.log(parsedData);

console.log("Name:", parsedData.name);
console.log("Course:", parsedData.course);
console.log("Score:", parsedData.score);


const student = {
  name: parsedData.name,
  course: parsedData.course,
  score: Number(parsedData.score)
};

console.log("\nObject mới:");
console.log(student);

const newQuery = querystring.stringify(student);

console.log("\nChuỗi truy vấn mới:");
console.log(newQuery);