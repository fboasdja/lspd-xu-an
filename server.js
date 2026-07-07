const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const ACC_FILE = path.join(__dirname, 'acc.txt');

function loadAccounts() {
  const raw = fs.readFileSync(ACC_FILE, 'utf8');
  const blocks = raw.split(/\r?\n\s*\r?\n/).map(b => b.trim()).filter(Boolean);
  return blocks
    .map(block => {
      const lines = block.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      return { username: lines[0], password: lines[1] };
    })
    .filter(acc => acc.username && acc.password);
}

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Thiếu tài khoản hoặc mật khẩu' });
  }
  try {
    const accounts = loadAccounts();
    const match = accounts.find(a => a.username === username && a.password === password);
    if (match) {
      return res.json({ success: true });
    }
    return res.status(401).json({ success: false, message: 'Sai tài khoản hoặc mật khẩu' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Lỗi máy chủ, không đọc được acc.txt' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server đang chạy tại cổng ' + PORT);
});
