import request from 'supertest';
import app from '../../src/app';

describe('Integration Tests: Deals & Promotions Product Management', () => {
  let createdProductId = '';

  afterAll(async () => {
    if (createdProductId) {
      await request(app).delete(`/api/v1/products/${createdProductId}`);
    }
  });

  it('should compute discountPercentage on product creation when compareAtPrice > sellingPrice', async () => {
    const res = await request(app)
      .post('/api/v1/products')
      .send({
        title: { en: 'Deal Test Speaker', ar: 'مكبر صوت اختباري' },
        description: { en: 'Test deal product', ar: 'وصف' },
        sellingPrice: 150,
        compareAtPrice: 200,
        category: {
          id: 'cat-audio',
          name: { en: 'Audio', ar: 'الصوتيات' },
          slug: 'audio',
        },
        promotion: {
          isActive: true,
          isFeaturedOffer: true,
        },
      });

    expect(res.status).toBe(201);
    expect(res.body.data.discountPercentage).toBe(25);
    expect(res.body.data.promotion.isActive).toBe(true);
    expect(res.body.data.promotion.isFeaturedOffer).toBe(true);
    createdProductId = res.body.data.id;
  });

  it('should clear discountPercentage when compareAtPrice is removed or <= sellingPrice', async () => {
    const res = await request(app)
      .put(`/api/v1/products/${createdProductId}`)
      .send({
        sellingPrice: 200,
        compareAtPrice: 200,
        promotion: { isActive: false },
      });

    expect(res.status).toBe(200);
    expect(res.body.data.discountPercentage).toBeUndefined();
    expect(res.body.data.promotion.isActive).toBe(false);
  });
});
