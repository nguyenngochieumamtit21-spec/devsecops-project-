const express = require('express');
const app = express();
app.use(express.json());

// 1. Health check (Dùng cho Kubernetes sau này)
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

// 2. Trang chủ
app.get('/', (req, res) => {
    res.send('Welcome to DevSecOps Demo App!');
});

// 3. CỐ TÌNH TẠO LỖ HỔNG (SQL Injection)
app.get('/user', (req, res) => {
    const userId = req.query.id;
    // Lỗi: Nối chuỗi trực tiếp vào câu query
    const query = "SELECT * FROM users WHERE id = " + userId; 
    res.send(`Executing query: ${query}`);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});