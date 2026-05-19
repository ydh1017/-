const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// 메인 주소('/')로 접속했을 때 index.html 파일을 응답으로 보냄
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 서버 실행
app.listen(port, () => {
    console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});