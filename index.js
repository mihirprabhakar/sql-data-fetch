const { faker } = require('@faker-js/faker');
const express = require('express');
const app = express();
const mysql = require('mysql2');
const path = require('path');

const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'delta_app'
});

app.set('view engine', 'ejs');
app.set("views",path.join(__dirname,'/views'));

app.get('/', (req, res) => {
    let q= 'select count(*) from user';
    try{
    connection.query(q, (err, results) => {
        if (err) throw err;
        // res.send(results[0]['count(*)']);
        let a=results[0]['count(*)'];
        res.render('users.ejs', { a });
    });
}
    catch(err){
        res.send('Error fetching users');
    }

});

app.get('/users', (req, res) => {
    let q= 'SELECT * FROM user';
    try{
    connection.query(q, (err, results) => {
        if (err) throw err;
        let user=results;
        res.render('show.ejs',{user});
        // res.send(data);
    });
}
    catch(err){
        res.send('Error fetching users');
    }
});

app.get('/users/:id/edit', (req, res) => {
    let { id } = req.params;
    let q= `SELECT * FROM user WHERE id = '${id}'`;
    try{
        connection.query(q, (err, results) => {
            if (err) throw err;
            let user=results[0];
            res.render('edit.ejs',{user});
            // res.send(data);
        });
    }
        catch(err){
            res.send('Error fetching users (wrong password)');
        }
    
});


app.patch('/users/:id', (req, res) => {
    let { id } = req.params;
    let {username : newusername,  password : newpassword} = req.body;
    let q= `SELECT * FROM user WHERE id = '${id}'`;
    try{
        connection.query(q, (err, results) => {
            if (err) throw err;
            let user=results[0];
            if(user.password !== newpassword) {return res.send('Wrong password');}
            else{
                let q2 = `UPDATE user SET username = '${newusername}' WHERE id = '${id}'`;
                connection.query(q2, (err, results) => {

                    if (err) throw err;
                    res.redirect('/users');
                });
            }
        });
    }
        catch(err){
            res.send('Error fetching users (wrong password)');
        }
    
});


app.listen('8080', () => {
    console.log('Server is running on port 8080');
});

// connection.query('SELECT * FROM users', (err, results) => {
//     if (err) {
//         console.error('Error fetching users:', err);
//     } else {        
//         console.log('Users:', results);
//     }
//     connection.end();
// });
// let getRandomUser = () => {
//     return [
//         faker.datatype.uuid(),
//         faker.internet.userName(),
//         faker.internet.email(),
//         faker.internet.password()
//     ];
// };
// let q= 'INSERT INTO user (id, userName, email, password) VALUES ?';
// let user=[];
// for(let i=1; i<=100; i++){
//     user.push(getRandomUser());
// }
// // console.log(user);
// try{
//     connection.query(q, [user] ,(err ,  res) =>{
//     if (err) throw err;
//     console.log(res);
// });
// }catch(err){
//     console.error('Error fetching tables:', err);
// }

// connection.end();


// console.log(getRandomUser());\

