import express from 'express';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = 3000;
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));


app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.get("/setcookie", (req, res) => {
    // Set a cookie named 'username' with value 'suraj' that expires in 1 hour
    res.cookie('username', 'srinjoy', { signed:true });
    res.send('Cookie has been set');
});

app.get('/getcookie', (req, res) => {
    //   const username = req.headers.cookie
    //   res.send`Cookie retrieved: ${username}`;
    const parseCookie = req.cookies.theme
    console.log("set cookie",req.signedCookies);
    

    res.json({cookies: req.signedCookies});
    
    

});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});