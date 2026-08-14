import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import request from 'supertest';
import { createServer } from '../apps/api/src/server';

const prisma = new PrismaClient();
const app = createServer();

async function runVerification() {
  console.log('=== PHASE 5 VERIFICATION SUITE ===');

  // 1. PDF Hashes
  const pdfFiles = [
    { name: 'Bharatiya Nagarik Suraksha Sanhita 2023.pdf', expected: '54b27a4f2786dc5867c2cc23391e8359b3b29125684119acbc652d1630a716d6' },
    { name: 'Bharatiya Nyaya Sanhita 2023.pdf', expected: 'ff92dcc72778944011807644b6033b1140ddbe6d7e9f82ac32fd419dae03aa86' },
    { name: 'Bharatiya Sakshya Adhiniyam 2023.pdf', expected: '993882ad0ae7ded6ae8087351edd61caeb6faa1a2d6c8fff8c269a9cf149b9ac' },
  ];

  for (const item of pdfFiles) {
    const pdfPath = path.join(process.cwd(), 'legal-corpus', item.name);
    const buf = fs.readFileSync(pdfPath);
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    const match = hash === item.expected;
    console.log(`PDF Hash Check [${item.name}]: ${hash} (${match ? 'PASS' : 'FAIL'})`);
  }

  // 2. Database Record Counts
  const sources = await prisma.legalSource.count();
  const provs = await prisma.legalProvision.count();
  const chunks = await prisma.legalEmbeddingChunk.count();
  console.log(`DB Counts: LegalSources = ${sources} | LegalProvisions = ${provs} | LegalEmbeddingChunks = ${chunks}`);

  // 3. Authenticate All 11 Roles
  const roles = [
    'family@demo.urimaikavalan.org',
    'advocate@demo.urimaikavalan.org',
    'plv@demo.urimaikavalan.org',
    'dlsa@demo.urimaikavalan.org',
    'police@demo.urimaikavalan.org',
    'prison@demo.urimaikavalan.org',
    'court@demo.urimaikavalan.org',
    'research@demo.urimaikavalan.org',
    'ngo@demo.urimaikavalan.org',
    'reviewer@demo.urimaikavalan.org',
    'admin@demo.urimaikavalan.org',
  ];

  for (const email of roles) {
    const res = await request(app).post('/api/auth/login').send({ email, password: 'Password123!' });
    console.log(`Role Login Check [${email}]: Status ${res.status} | Role ${res.body.data?.user?.role || 'NONE'}`);
  }

  // 4. Health Endpoint
  const healthRes = await request(app).get('/api/health');
  console.log(`Health Endpoint: Status ${healthRes.status} | Node ${healthRes.body.node} | DB Latency ${healthRes.body.dbLatencyMs}ms`);

  await prisma.$disconnect();
}

runVerification().catch(console.error);
