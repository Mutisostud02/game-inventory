const { getAllGames } = require("../db/query");

const links = [
    {href: '/', text: 'Home'},
    {href: '/games', text: 'Games'},
    {href: '/categories', text: 'Categories'},
    
]

async function gameController(req, res) {
    const allGames = await getAllGames();
    console.log(allGames)
    res.render('games', {links: links, allGames: allGames})
}



module.exports = {gameController};

