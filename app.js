const express = require('express');
const app = express();
const port = 3000;
const cookieParser = require('cookie-parser');
const path = require('path');
const db = require('./config/mongoose-connection');
const usersRouter = require('./routes/userRoute');
const productsRouter = require('./routes/productRoute');
const ownersRouter = require('./routes/ownerRoute');
const indexRouter = require('./routes/index');
const expressSession = require('express-session');
const flash = require('connect-flash');
const isLoggedIn = require('./middleware/isLoggedIn');

// require all env config
require('dotenv').config();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(expressSession({
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET
}));
app.use(flash());


// Routes
app.use("/", indexRouter);
app.use("/owner", ownersRouter);
app.use("/users", usersRouter);
app.use("/products", productsRouter);
app.use(isLoggedIn);


app.listen(port, () => {
    console.log(`running at port ${port}`);
});