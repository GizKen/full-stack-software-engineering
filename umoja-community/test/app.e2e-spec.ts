
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('Umoja Community API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    // Apply the same global prefix used by the application.
    app.setGlobalPrefix('api');

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api should return Hello World', () => {
    return request(app.getHttpServer())
      .get('/api')
      .expect(200)
      .expect('Hello World!');
  });

  it('GET /api/communities should return all communities', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'Software developers community',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Umoja Developers');
  });

  it('POST /api/communities should create a community', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Kakuma Youth',
        description: 'A community for young people',
        type: 'Social',
      })
      .expect(201);

    expect(response.body.id).toBeDefined();
    expect(response.body.name).toBe('Kakuma Youth');
    expect(response.body.description).toBe(
      'A community for young people',
    );
    expect(response.body.type).toBe('Social');
    expect(response.body.createdAt).toBeDefined();
  });

  it('GET /api/communities?search= should search by name', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'Software developers community',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/api/communities?search=umoja')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe('Umoja Developers');
  });

  it('GET /api/communities/:id should return one community', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({
        name: 'Umoja Developers',
        description: 'Software developers community',
        type: 'Technology',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);

    expect(response.body.id).toBe(created.body.id);
    expect(response.body.name).toBe('Umoja Developers');
  });

  it('GET /api/communities/:id should return 404 for missing ID', () => {
    return request(app.getHttpServer())
      .get('/api/communities/invalid-id')
      .expect(404);
  });
});
