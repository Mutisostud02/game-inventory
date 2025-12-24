const express = require('express');
require('dotenv').config();
const path = require('path');
const gameRouter = require('./routes/game');
const platformRouter = require('./routes/platform');
const homeController = require('./controllers/homeController');

const app = express();
const PORT = process.env.PORT || 5000;

//serve our static files from public folder
app.use(express.static(path.join(__dirname, 'public')))

//tells our app where to look for our views- in the view directory
app.set('views', path.join(__dirname, 'views'))

//sets up our view engine as ejs
app.set('view engine', 'ejs')

const links = [
    {href: '/', text: 'Home'},
    {href: '/games', text: 'Games'},
    {href: '/categories', text: 'Categories'},
    {href: '/editGame', text: 'Edit Game'},
    {href: '/deleteGame', text: 'Delete Game'}
]

app.use(express.urlencoded({extended: true}))
app.use(express.json());

//sends a request to the root '/' path
app.get('/', homeController.homeController);
app.get('/games/:id/edit', homeController.editGameController);
app.post('/games/:id/edit', homeController.updateGameController);
app.get('/games/:id/delete', homeController.deleteGameController);

app.use('/', gameRouter);
app.use('/', platformRouter);


app.listen(PORT, () => {
    console.log(`Server running at Port ${PORT}`)
})

//handles all errors bubbling down in our app
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send(err.message);
})