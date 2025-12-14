
const links = [
    {href: '/', text: 'Home'},
    {href: '/games', text: 'Games'},
    {href: '/categories', text: 'Categories'}
]

function platformController(req, res) {
    res.render('categories', {links})
}
module.exports = platformController;
