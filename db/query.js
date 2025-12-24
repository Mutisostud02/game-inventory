const pool = require("./pool");

async function getAllGames() {
    const {rows} = await pool.query('SELECT id, game_name, base_price AS price,release_date, image_url FROM game');
    
    return rows.map(g => ({
        ...g,
        release_date: g.release_date.toLocaleDateString("en-GB") 
        // => "07/09/2018"
    }));
}

async function getAllCategories() {
    const {rows} = await pool.query('SELECT * FROM platform');
    return rows;
}

async function getGamesByPlatform(platform_id) {
    const { rows } = await pool.query(
        `SELECT game.id, game.game_name, game.release_date, game.image_url, game_platform.price FROM game
         JOIN game_platform ON game.id = game_platform.game_id
         WHERE game_platform.platform_id = $1`,
        [platform_id]
    );

    return rows.map(g => ({
        ...g,
        release_date: g.release_date.toLocaleDateString("en-GB")
    }));
}
async function getGameById(id) {
  const { rows } = await pool.query(
    'SELECT id, game_name, base_price AS price, release_date, image_url FROM game WHERE game.id = $1',
    [id]
  );
  return rows.map(g => ({
    ...g,
    release_date: g.release_date.toISOString().split('T')[0]
  }));
}
async function updateGame(game) {
    const { id, game_name, base_price, release_date, image_url } = game;
    await pool.query(
      'UPDATE game SET game_name = $1, base_price = $2, release_date = $3, image_url = $4 WHERE id = $5',
      [game_name, base_price, release_date, image_url, id]
    );
}

async function deleteGame(id) {
    await pool.query('DELETE FROM game WHERE id = $1', [id]);
}
module.exports = {getAllGames, getAllCategories, getGameById, getGamesByPlatform, updateGame , deleteGame}