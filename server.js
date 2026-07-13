require('dotenv').config();

const crypto = require('crypto');
const path = require('path');
const express = require('express');
const sql = require('mssql');

const app = express();
const rootDir = __dirname;
const port = Number(process.env.PORT || 3000);

let poolPromise;

function parseBoolean(value, fallback) {
  if (value == null) return fallback;
  return String(value).toLowerCase() === 'true';
}

const sqlConfig = {
  server: process.env.SQL_SERVER || 'localhost',
  port: Number(process.env.SQL_PORT || 1433),
  database: process.env.SQL_DATABASE || 'pccc_warehouse',
  user: process.env.SQL_USER || 'sa',
  password: process.env.SQL_PASSWORD || '',
  options: {
    encrypt: parseBoolean(process.env.SQL_ENCRYPT, false),
    trustServerCertificate: parseBoolean(process.env.SQL_TRUST_SERVER_CERTIFICATE, true),
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

function normalizeUser(record) {
  const role = record.Role === 'admin' ? 'admin' : 'user';
  const areaIndex = Number(record.AreaIndex);

  return {
    userId: record.UserId,
    username: record.Username,
    displayName: record.DisplayName || (role === 'admin' ? 'ADMIN' : 'USER'),
    role,
    areaIndex: Number.isFinite(areaIndex) ? areaIndex : 0,
    floor: record.Floor ? String(record.Floor).trim() : '3',
  };
}

async function getPool() {
  if (!poolPromise) {
    const pool = new sql.ConnectionPool(sqlConfig);
    poolPromise = pool.connect().catch((error) => {
      poolPromise = null;
      throw error;
    });
  }

  return poolPromise;
}

function hashPassword(password) {
  return crypto.createHash('sha256').update(password, 'utf8').digest('hex');
}

app.use(express.json());

app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.get('/api/health', async (req, res) => {
  try {
    await getPool();
    res.json({ ok: true, database: sqlConfig.database });
  } catch (error) {
    res.status(500).json({ ok: false, message: 'Không kết nối được SQL Server.' });
  }
});

app.post('/api/login', async (req, res) => {
  const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    res.status(400).json({ message: 'Vui lòng nhập tên đăng nhập và mật khẩu.' });
    return;
  }

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('username', sql.NVarChar(100), username)
      .query(`
        SELECT TOP 1
          UserId,
          Username,
          DisplayName,
          PasswordHash,
          Role,
          AreaIndex,
          Floor,
          IsActive
        FROM dbo.AppUsers
        WHERE Username = @username AND IsActive = 1
      `);

    const record = result.recordset[0];

    if (!record) {
      res.status(401).json({ message: 'Sai tên đăng nhập hoặc mật khẩu.' });
      return;
    }

    const isMatch = hashPassword(password) === String(record.PasswordHash || '').toLowerCase();

    if (!isMatch) {
      res.status(401).json({ message: 'Sai tên đăng nhập hoặc mật khẩu.' });
      return;
    }

    res.json({ user: normalizeUser(record) });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Không thể xác thực bằng SQL Server. Kiểm tra cấu hình kết nối và bảng AppUsers.' });
  }
});

app.use(express.static(rootDir));

app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(rootDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`PCCC Warehouse server running at http://localhost:${port}`);
});