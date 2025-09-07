const mongoose = require('mongoose');
async function main() {
//await mongoose.connect('mongodb.../');
await mongoose.connect('mongodb://localhost:27017/admin');
console.log('connect!!')
}
main().catch(err => console.log(err));