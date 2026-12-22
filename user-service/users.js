const users = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Marko' }];
const findUserById = (id) => users.find((u) => u.id === id);
module.exports = { users, findUserById };