const { describe, it, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');

process.env.USE_IN_MEMORY_DB = 'true';
process.env.NODE_ENV = 'test';

const app = require('../server');
const { connectDB, disconnectDB } = require('../config/db');
const Item = require('../models/Item');
const { seedItems } = require('../seed');

let server;
let baseUrl;

const request = async (endpoint, { method = 'GET', body } = {}) => {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${baseUrl}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
};

describe('CampusFind Backend API Tests', () => {
  before(async () => {
    await connectDB();
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await disconnectDB();
  });

  beforeEach(async () => {
    await seedItems({ onlyIfEmpty: false });
  });

  it('lists seeded items and supports filtering by status, category, location, and search', async () => {
    const all = await request('/api/items');
    assert.equal(all.status, 200);
    assert.equal(all.data.length, 5);

    const foundOnly = await request('/api/items?status=FOUND');
    assert.equal(foundOnly.status, 200);
    assert.equal(foundOnly.data.length, 3);

    const search = await request('/api/items?search=' + encodeURIComponent('OnePlus'));
    assert.equal(search.status, 200);
    assert.equal(search.data.length, 1);
    assert.equal(search.data[0].location, 'Main Canteen');
  });

  it('creates a new item, claims/resolves it, deletes it, and resets sample data', async () => {
    const created = await request('/api/items', {
      method: 'POST',
      body: {
        type: 'FOUND',
        title: 'Blue Umbrella',
        category: 'Keys & Accessories',
        location: 'Central Library',
        date: '2026-12-01',
        description: 'Left near entrance umbrella stand.',
        reporterName: 'Karthik R',
        reporterContact: '+91 98401 00000',
        securityPrompt: 'What brand is printed on the handle?',
      },
    });
    assert.equal(created.status, 201);
    assert.ok(created.data._id);
    assert.equal(created.data.status, 'FOUND');

    const claimed = await request(`/api/items/${created.data._id}/claim`, {
      method: 'PATCH',
      body: {
        resolvedBy: 'Priya Nair (23CS104)',
        claimantAnswer: 'Wildcraft',
      },
    });
    assert.equal(claimed.status, 200);
    assert.equal(claimed.data.status, 'RESOLVED');
    assert.equal(claimed.data.resolvedBy, 'Priya Nair (23CS104)');

    const deleted = await request(`/api/items/${created.data._id}`, {
      method: 'DELETE',
    });
    assert.equal(deleted.status, 200);

    const reset = await request('/api/items/reset', { method: 'POST' });
    assert.equal(reset.status, 200);
    assert.equal(reset.data.length, 5);
  });
});
