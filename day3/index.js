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
    // signed cookie using cookie parser
    res.cookie('username', 'srinjoy', { signed:true });
    
    // unsigned cokie
    res.cookie("theme","dark")
    res.send('Cookie has been set');
    
});

app.get('/getcookie', (req, res) => {
    //   const username = req.headers.cookie
    //   res.send`Cookie retrieved: ${username}`;
    //  using cookie parser
    const signedCookies=req.signedCookies
    const cookies = req.cookies;
    console.log("signed cookies",signedCookies);
    console.log("unsigned cookies",cookies);

    res.json({signedCookies,cookies});

    // manual
      const cookieHeader = req.headers.cookie;
    

});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});