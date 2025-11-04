const Pool = require('pg').Pool

// Configure the PostgreSQL connection pool for your local setup
const pool = new Pool({
  user: 'zohoor2004icloud.com',
  host: 'localhost',
  database: 'api_postgres_db',
  password: '',
  port: 5432,
})

// GET /users - return all users
const getUsers = (request, response) => {
  pool.query('SELECT * FROM users ORDER BY id ASC', (error, results) => {
    if (error) throw error
    response.status(200).json(results.rows)
  })
}

// GET /users/:id - return a single user
const getUserById = (request, response) => {
  const id = parseInt(request.params.id, 10)
  pool.query('SELECT * FROM users WHERE id = $1', [id], (error, results) => {
    if (error) throw error
    response.status(200).json(results.rows[0] || null)
  })
}

// POST /users - create a user
const createUser = (request, response) => {
  const { name, email } = request.body
  pool.query(
    'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id',
    [name, email],
    (error, results) => {
      if (error) throw error
      response.status(201).send(`User added with ID: ${results.rows[0].id}`)
    }
  )
}

// PUT /users/:id - update a user
const updateUser = (request, response) => {
  const id = parseInt(request.params.id, 10)
  const { name, email } = request.body
  pool.query(
    'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id',
    [name, email, id],
    (error, results) => {
      if (error) throw error
      response.status(200).send(`User modified with ID: ${results.rows[0]?.id ?? id}`)
    }
  )
}

// DELETE /users/:id - delete a user
const deleteUser = (request, response) => {
  const id = parseInt(request.params.id, 10)
  pool.query('DELETE FROM users WHERE id = $1', [id], (error) => {
    if (error) throw error
    response.status(200).send(`User deleted with ID: ${id}`)
  })
}

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser }


