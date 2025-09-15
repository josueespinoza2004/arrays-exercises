const getUsers = require("./db/users.js").getUsers;

const users = getUsers();

/*17. Obtener un objeto que agrupe a los usuarios por las primeras letras de su nombre.*/
const userFirstLetter = users.reduce((accumulator, user) => {
    const letter = user.name[0];
    if (!accumulator[letter]) {
        accumulator[letter] = [];
    }
    accumulator[letter].push(user);
    return accumulator;
}, {});
console.log("Usuarios agrupados por la primera letra de su nombre:", userFirstLetter);