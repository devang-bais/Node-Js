const fs = require("fs");
// synchronous - Blocking request
// fs.writeFileSync("./test.txt", "hello there ");

//  Asynchronous -  Non Blocking reqst 
//  fs.writeFile("./test.txt", "helllo world", (err)=> {});

//  const result = fs.readFileSync("./contacts.txt", "utf-8");
//  console.log(result);


fs.readFile("./contacts.txt", "utf-8", (err ,result)=> {
  if(err){
    console.log("error", err);
  }
  else{
    console.log(result);
  }
})