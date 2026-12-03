require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./db');

const port = process.env.PORT || 3000;

connectDB(process.env.MONGODB_URI)
  .then(() => {
    console.log('Đã kết nối MongoDB Atlas');
    app.listen(port, () => console.log(`API đang chạy tại cổng ${port}`));
  })
  .catch((err) => {
    console.error('Lỗi kết nối MongoDB:', err);
    process.exit(1);
  });
