const mongoose = require('mongoose');
async function main() {
//await mongoose.connect('mongodb+srv://user1:328335294@cluster0.o0sni.mongodb.net/Matching');
await mongoose.connect('mongodb://localhost:27017/admin');
console.log('connect!!')
}
main().catch(err => console.log(err));