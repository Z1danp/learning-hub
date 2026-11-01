// Red: black-box HTTP tests. Server harus sudah berjalan (node server.js) sebelum tes dijalankan.
// Jalankan: node --test labs/webdev/03_express_recall_baseline/lab.test.js
// BASE_URL bisa di-override: BASE_URL=http://localhost:4000 node --test ...
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';

async function post(body, { raw = false } = {}) {
  const res = await fetch(`${BASE_URL}/measurements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: raw ? body : JSON.stringify(body),
  });
  let json = null;
  try {
    json = await res.json();
  } catch {
    // body bukan JSON: dibiarkan null
  }
  return { status: res.status, json };
}

async function get(id) {
  const res = await fetch(`${BASE_URL}/measurements/${id}`);
  let json = null;
  try {
    json = await res.json();
  } catch {
    // body bukan JSON: dibiarkan null
  }
  return { status: res.status, json };
}

describe('POST /measurements: happy path', () => {
  it('menyimpan nilai ppb apa adanya dan mengembalikan 201', async () => {
    const { status, json } = await post({ analyte: 'Pb', value: 12.5, unit: 'ppb' });
    assert.equal(status, 201);
    assert.equal(typeof json.id, 'number');
    assert.equal(json.analyte, 'Pb');
    assert.equal(json.valueInPpb, 12.5);
  });

  it('mengonversi ppm ke ppb (x1000)', async () => {
    const { status, json } = await post({ analyte: 'Cd', value: 2.5, unit: 'ppm' });
    assert.equal(status, 201);
    assert.equal(json.valueInPpb, 2500);
  });
});

describe('POST /measurements: validasi', () => {
  const bad = [
    ['analyte hilang', { value: 1, unit: 'ppb' }],
    ['analyte string kosong', { analyte: '', value: 1, unit: 'ppb' }],
    ['analyte bukan string', { analyte: 82, value: 1, unit: 'ppb' }],
    ['value negatif', { analyte: 'Pb', value: -1, unit: 'ppb' }],
    ['value nol', { analyte: 'Pb', value: 0, unit: 'ppb' }],
    ['value berupa string', { analyte: 'Pb', value: '12', unit: 'ppb' }],
    ['unit tidak dikenal', { analyte: 'Pb', value: 1, unit: 'ppt' }],
    ['unit hilang', { analyte: 'Pb', value: 1 }],
  ];

  for (const [name, body] of bad) {
    it(`menolak: ${name}`, async () => {
      const { status, json } = await post(body);
      assert.equal(status, 400);
      assert.equal(typeof json?.error, 'string');
    });
  }

  it('menolak body yang bukan JSON valid', async () => {
    const { status } = await post('{ini bukan json', { raw: true });
    assert.equal(status, 400);
  });
});

describe('persistensi: data benar-benar masuk DB', () => {
  it('GET mengembalikan data yang baru di-POST', async () => {
    const created = await post({ analyte: 'As', value: 3, unit: 'ppm' });
    assert.equal(created.status, 201);

    const { status, json } = await get(created.json.id);
    assert.equal(status, 200);
    assert.deepEqual(json, {
      id: created.json.id,
      analyte: 'As',
      valueInPpb: 3000,
    });
  });

  it('GET id yang tidak ada -> 404', async () => {
    const { status } = await get(2147483647);
    assert.equal(status, 404);
  });
});
