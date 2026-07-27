const express = require("express");
const router = express.Router();

app.get("/api/users", (req, res) => {
  return res.json(user);
});
app.get("/users",(req,res)=>{
 
  const html = 
  <ul>
  ${users.map((user) =>'<li> ${user.first_name} </li>')};
  </ul>;

  res.send(html);
});


// MIDDLEWARE PLUGGINS
  app.use(express.urlencoded({ extended: false }));
app.use((req, res, next) => {
  console.log("helloo from middle ware 1");
  return res.json({ msg: "helloo from middleware 1" });
});


app.use((req, res, next) => {
  next();
});

app.use((req, res, next) => {
  res.end("Heyyyy!!!!!");
});

  users.push({ ...body, id: users.length + 1 });
  fs.writeFile("./MOCK_DATA.json/", JSON.stringify(users), (err, data) => {
    return res.status(201).json({ status: "success", id: users.length });
  });


app.get("/api/users:id",(req,res)=>{
  const id = Number(req.params.id);
  const user = users.find((user)=> user.id === id);
  return res.json(user);

})

app
  .route("/api/users:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })

  // EDIT USER WITH ID
  .put((req, res) => {})

  //  DELETE USER WITH ID
  .delete((req, res) => {
    return res.json({ status: "pending" });
  });

app.post("/api/users", async(req, res) => {
  const body = req.body;
  if(
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.gender ||
    !body.job_title
  ){
    return res.status(400).json({msg: "All fields are present"});
  }
});
const result =await User.create({
  firstName : body.first_name,
  lastName : body.last_name,
  email: body.email,
  gender: body.gender,
  jobTitle: body.job_title,
});
console.log("result", result);
  return res.status(201).json({msg:"Success"});

  module.exports=router;