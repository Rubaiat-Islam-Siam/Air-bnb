//Core module
const path = require ('path');
//External module
const express = require ('express');

const userRouter = require ('./routes/userRouter.js');
const {hostRouter} = require ("./routes/hostRouter.js");
const rootdir = require ("./utils/pathUtils.js");

const app = express();
app.set('view engine','ejs')
app.set('views', path.join(rootdir, 'Views'))

app.use(express.urlencoded());
app.use(userRouter);
app.use(hostRouter);

app.use((req,res,next)=>{
    res.status(404).sendFile(path.join(rootdir, 'Views', 'Error.html'));
})

PORT = 3001;
app.listen (PORT,() => {
      console.log(`Server is running on http://localhost:${PORT}`);
});


