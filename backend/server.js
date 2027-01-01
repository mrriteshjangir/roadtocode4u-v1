const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const studentRouter = express.Router();
const session = require('express-session');
const MongoDBSession = require('connect-mongodb-session')(session);
var md5 = require('md5');
const PORT = process.env.PORT || 4000;

require('dotenv').config()

const mongoURI = process.env.ATLAS_URI;

if (!mongoURI) {
    console.error("ATLAS_URI is not set. Add it to backend/.env (see .env.example).");
    process.exit(1);
}

let Student = require('./models/student.model');


app.use(cors());
app.use(bodyParser.json());


mongoose.connect(mongoURI, { 
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
 }).then((res) => {
    console.log("MongoDB Connected")
 })
const connection = mongoose.connection;

connection.once('open', function() {
    console.log("MongoDB database connection established successfully");
})

const store = new MongoDBSession({
    uri:mongoURI,
    collection: "mySessions",
})
app.use(session({
    secret: 'Key to sign',
    resave: false,
    saveUninitialized: false,
    store: store
}))

app.get("/", (req, res) => {
    console.log(req.session);
    req.session.isAuth = true;
    res.send("Hello Session Tut");
    console.log(req.session.id);
})



studentRouter.route('/').get(function(req, res) {
    Todo.find(function(err, todos) {
        if (err) {
            console.log(err);
        } else {
            res.json(todos);
        }
    });
});


studentRouter.route('/login').post(function(req, res) {
  const { email, password } = req.body;
  Student.findOne({ email }, (err, student) => {
      
        if ((err || !student)) {
            return res.status(400).json({
              error: "email not found"
            });
        }
        else if(md5(password)!=(student.password))
        {
            return res.status(400).json({
                error: "wrong password"
              });
        }
        else
        {
           return res.status(200).json(student);
        }
    
    })
}); 

studentRouter.route('/add').post(function(req, res) {
    let student = new Student(req.body);
    student.save()
        .then(student => {
            res.status(200).json({'Sucess': 'Student added successfully'});
        })
        .catch(err => {
            res.status(400).send('adding new todo failed');
        });
});



app.use('/student', studentRouter);

app.listen(PORT, function() {
    console.log("Server is running on Port: " + PORT);
});