require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./userModel');

// ✅ Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    runCRUD(); // Call CRUD functions
  })
  .catch((err) => console.error("❌ Connection Error:", err));

// ✅ CRUD FUNCTIONS
const runCRUD = async () => {
  // 🔸 CREATE
  const newUser = new User({
    name: "Hifza",
    email: "hifza@example.com",
    age: 22
  });
  await newUser.save();
  console.log("✅ User Created");

  // 🔸 READ
  const users = await User.find();
  console.log("📖 All Users:", users);

  // 🔸 UPDATE
  const updated = await User.findOneAndUpdate(
    { email: "hifza@example.com" },
    { age: 23 },
    { new: true }
  );
  console.log("✏️ Updated User:", updated);

  // 🔸 DELETE
  const deleted = await User.findOneAndDelete({ email: "hifza@example.com" });
  console.log("🗑️ Deleted User:", deleted);
  

  // ❗ Close connection after done
  mongoose.connection.close();
};
