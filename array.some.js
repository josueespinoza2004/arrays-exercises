const getUsers = require("./db/users.js").getUsers;

const users = getUsers();

/* 4. Verificar si hay algún usuario sin número de teléfono.*/
const userNotPhone = users.some((user) => user.phone == null);
console.log("¿Hay algún usuario sin teléfono?", userNotPhone); 