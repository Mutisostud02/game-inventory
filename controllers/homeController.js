const { getAllCategories, getAllGames, getGamesByPlatform, getGameById } = require("../db/query");

const links = [
    {href: '/', text: 'Home'},
    {href: '/games', text: 'Games'},
    {href: '/categories', text: 'Categories'},
    {href: '/editGame', text: 'Edit Game'},
    {href: '/deleteGame', text: 'Delete Game'}
]

async function homeController(req, res) {
    const category_id = req.query.categories || null;
    let games;

    if(category_id) {
        games = await getGamesByPlatform(category_id);
    } else {
        games = await getAllGames();
    }
    console.log(games);
    const categories = await getAllCategories();
    
    
    res.render('index', {message: 'Welcome', links, games, categories, selected: category_id})
}
async function editGameController(req, res) {
    const id = req.params.id;
    const game = await getGameById(id);
    res.render('editGame', {links, game})
}
module.exports = { homeController, editGameController};