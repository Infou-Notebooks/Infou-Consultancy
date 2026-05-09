import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  uri: process.env.TIDB_URL,
  ssl: {
    minVersion: 'TLSv1.2',
  },
});

export default pool;
