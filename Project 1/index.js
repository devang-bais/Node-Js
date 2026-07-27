const { error } = require("console");

const fs = require("fs");
const userRouter=require("./Routes/user");

const { type } = require("os");
const app = express();
const PORT = 8000;
  

app.listen(PORT, () => {
  console.log(`Server started at port : ${PORT}`);
});
