import express from "express";
import path from "path";
import dbConnect from "./config/dbConnect.js";
const app = express();
app.set("View engine", "ejs");
app.set("views", "./views");
dbConnect();
import contactRouter from "./routes/contactRoutes.js";
const port = 3000;
import errorhandler from "./middlewares/errorhandler.js";
app.use(errorhandler);

app.use(express.json());
app.use(express.urlencoded({extend : true}));
//app.use(express.static(path.join(process.cwd(), "assets")));
app.use("/contacts", contactRouter);

app.get("/", (req, res) => {
    res.status = 200;
    res.send("Hello Node!");
})

app.listen(3000, () => {
    console.log(port + "번 포트에서 실행중");
});
