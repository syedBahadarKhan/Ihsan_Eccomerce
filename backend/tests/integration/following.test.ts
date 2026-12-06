import request from 'supertest';
import app from '../../src/app';
import { connectDatabase, disconnectDatabase } from '../../src/config/database';
import { User } from '../../src/modules/users/user.model';
import { Following } from '../../src/modules/following/following.model';

describe('Integration Tests: Customer Auth & Following Feature', () => {
  const testEmail1 = 'following.tester1@example.com';
  const testEmail2 = 'following.tester2@example.com';
  let token1 = '';
  let userId1 = '';
  let token2 = '';
  let userId2 = '';

  beforeAll(async () => {
    await connectDatabase();
    await User.deleteMany({ email: { $in: [testEmail1, testEmail2] } });
  }, 30000);

  afterAll(async () => {
    await Following.deleteMany({ userId: { $in: [userId1, userId2] } });
    await User.deleteMany({ email: { $in: [testEmail1, testEmail2] } });
    await disconnectDatabase();
  }, 10000);

  it('should reject unauthenticated access to /api/v1/following', async () => {
    const getRes = await request(app).get('/api/v1/following');
    expect(getRes.status).toBe(401);

    const postRes = await request(app)
      .post('/api/v1/following')
      .send({ entityId: 'cat-audio' });
    expect(postRes.status).toBe(401);

    const delRes = await request(app).delete('/api/v1/following/cat-audio');
    expect(delRes.status).toBe(401);
  });

  it('should register and authenticate a customer account', async () => {
    const regRes = await request(app).post('/api/v1/users/register').send({
      name: 'Tester One',
      email: testEmail1,
      password: 'Password123!',
    });

    expect(regRes.status).toBe(201);
    expect(regRes.body.success).toBe(true);
    expect(regRes.body.data.token).toBeDefined();
    expect(regRes.body.data.user.email).toBe(testEmail1);

    userId1 = regRes.body.data.user.id;

    const loginRes = await request(app).post('/api/v1/users/login').send({
      email: testEmail1,
      password: 'Password123!',
    });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.data.token).toBeDefined();
    token1 = loginRes.body.data.token;
  });

  it('should return an empty followed list initially', async () => {
    const res = await request(app)
      .get('/api/v1/following')
      .set('Authorization', `Bearer ${token1}`);

    expect(res.status).toBe(200);
    expect(res.body.data.followedCategoryIds).toEqual([]);
    expect(res.body.data.followedCategories).toEqual([]);
    expect(res.body.data.availableCategories.length).toBeGreaterThan(0);
    expect(res.body.data.latestUpdates).toEqual([]);
  });

  it('should follow a valid category and prevent duplicates', async () => {
    const follow1 = await request(app)
      .post('/api/v1/following')
      .set('Authorization', `Bearer ${token1}`)
      .send({ entityId: 'cat-audio' });

    expect(follow1.status).toBe(201);

    // Attempt duplicate follow
    const followDup = await request(app)
      .post('/api/v1/following')
      .set('Authorization', `Bearer ${token1}`)
      .send({ entityId: 'cat-audio' });

    expect(followDup.status).toBe(201);

    // Confirm only 1 record exists in MongoDB
    const count = await Following.countDocuments({ userId: userId1, entityId: 'cat-audio' });
    expect(count).toBe(1);

    // Overview should now include Audio products
    const overview = await request(app)
      .get('/api/v1/following')
      .set('Authorization', `Bearer ${token1}`);

    expect(overview.status).toBe(200);
    expect(overview.body.data.followedCategoryIds).toEqual(['cat-audio']);
    expect(overview.body.data.latestUpdates.length).toBeGreaterThan(0);
    expect(overview.body.data.trendingInFollowing.length).toBeGreaterThan(0);
    expect(overview.body.data.recommendedProducts.length).toBeGreaterThan(0);
  });

  it('should return 404 when following a non-existent category', async () => {
    const res = await request(app)
      .post('/api/v1/following')
      .set('Authorization', `Bearer ${token1}`)
      .send({ entityId: 'cat-does-not-exist' });

    expect(res.status).toBe(404);
  });

  it('should isolate following lists between different users', async () => {
    const regRes2 = await request(app).post('/api/v1/users/register').send({
      name: 'Tester Two',
      email: testEmail2,
      password: 'Password123!',
    });
    expect(regRes2.status).toBe(201);
    token2 = regRes2.body.data.token;
    userId2 = regRes2.body.data.user.id;

    const overview2 = await request(app)
      .get('/api/v1/following')
      .set('Authorization', `Bearer ${token2}`);

    expect(overview2.status).toBe(200);
    expect(overview2.body.data.followedCategoryIds).toEqual([]);
  });

  it('should unfollow a category cleanly', async () => {
    const delRes = await request(app)
      .delete('/api/v1/following/cat-audio')
      .set('Authorization', `Bearer ${token1}`);

    expect(delRes.status).toBe(200);

    const overview = await request(app)
      .get('/api/v1/following')
      .set('Authorization', `Bearer ${token1}`);

    expect(overview.status).toBe(200);
    expect(overview.body.data.followedCategoryIds).toEqual([]);
  });
});
