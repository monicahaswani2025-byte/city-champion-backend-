
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');
const Message = require('./models/Message');
(async ()=>{
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/city-champions');
  await User.deleteMany({});
  await Post.deleteMany({});
  await Message.deleteMany({});
  const users = [];
  const ages = [10,22,40,60];
  for(let i=0;i<4;i++){
    const u = new User({ username: `user${i+1}`, email: `user${i+1}@example.com`, passwordHash: 'seed', age: ages[i], ageGroup: ages[i]<=15?'3-15':ages[i]<=35?'16-35':ages[i]<=55?'36-55':'55+' });
    await u.save();
    users.push(u);
  }
  for(const u of users){
    for(let j=0;j<3;j++){
      await new Post({ userId: u._id, type: 'image', contentUrl: 'https://placekitten.com/800/600', caption: `Demo post ${j+1} by ${u.username}`, ageGroupVisibility: [u.ageGroup] }).save();
    }
  }
  await new Message({ roomId: 'demo-room', senderId: users[0]._id, content: 'Hello from demo' }).save();
  console.log('Seed done'); process.exit(0);
})();
