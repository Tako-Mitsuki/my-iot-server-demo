const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// API để App Flutter gửi dữ liệu lên
app.post('/update-data', (req, res) => {
    console.log("Dữ liệu nhận được từ App:", req.body);
    res.status(200).send({ message: "Đã nhận dữ liệu!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server đang chạy ở cổng ${PORT}`));