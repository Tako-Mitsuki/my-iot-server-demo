const express = require('express');
const app = express();
app.use(express.json());

// Endpoint để App gửi dữ liệu đo đạc lên
app.post('/sensor-data', (req, res) => {
    console.log("Dữ liệu nhận được:", req.body);
    res.status(200).send({ message: "Đã nhận dữ liệu thành công!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server đang chạy tại port ${PORT}`));