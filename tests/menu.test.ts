// EASY · Menu API · Tasks E1, E2, E3
import { beforeEach, describe, expect, it } from 'vitest'
import request from 'supertest'
import { z } from 'zod'
import { createApp } from '../src/app'
import { DishSchema } from '../src/menu'

let app: ReturnType<typeof createApp>
beforeEach(() => {
  app = createApp()
})

describe('E1 · GET /api/menu', () => {
  // Example to get you started
  it('returns all four dishes in the promised shape', async () => {
    const res = await request(app).get('/api/menu')

    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(4)
    expect(() => z.array(DishSchema).parse(res.body)).not.toThrow()
  })


it('returns Cloudberry Parfait by id 4', async () => {
  // Arrange
  const id = 4;

  // Act
  const res = await request(app).get(`/api/menu/${id}`);

  // Assert
  expect(res.status).toBe(200);
  expect(res.body).toMatchObject({
    id: 4,
    name: 'Cloudberry Parfait',
    price: 125,
    category: 'DESSERT',
    vegetarian: true,
  });
  expect(() => DishSchema.parse(res.body)).not.toThrow();
});

  it.each(['99', 'abc', '0'])(
    'returns 404 for unknown id %s',
    async (id) => {
      // Act
      const res = await request(app).get(`/api/menu/${id}`);

      // Assert
      expect(res.status).toBe(404);
      expect(res.body.error).toEqual(expect.any(String));
    }
  );

}); // Closes Exercise E1


describe('E2 · POST /api/menu', () => {
  it('creates a dish and returns 201', async () => {
    // Arrange
    const newDish = {
      name: 'Tomato Soup',
      price: 95,
      category: 'STARTER',
    };

    // Act
    const res = await request(app)
      .post('/api/menu')
      .send(newDish);

    // Assert
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: 5,
      name: 'Tomato Soup',
      price: 95,
      category: 'STARTER',
      vegetarian: false,
    });

    expect(() => DishSchema.parse(res.body)).not.toThrow();

    // Check that the new dish was saved
    const list = await request(app).get('/api/menu');

    expect(list.status).toBe(200);
    expect(list.body).toHaveLength(5);
  });
});

it.each([
  ['negative price', { price: -10 }, 'price'],
  ['price as text', { price: '210' }, 'price'],
  ['decimal price', { price: 210.5 }, 'price'],
  ['unknown category', { category: 'SNACK' }, 'category'],
  ['empty name', { name: '   ' }, 'name'],
])('rejects %s with 400', async (_testName, changes, field) => {
  // Arrange
  const dish = {
    name: 'Tomato Soup',
    price: 95,
    category: 'STARTER',
    ...changes,
  };

  // Act
  const res = await request(app)
    .post('/api/menu')
    .send(dish);

  // Assert
  expect(res.status).toBe(400);
  expect(res.body.issues).toHaveProperty(field);
});



describe('E3 · GET /api/menu with filters', () => {
  it('filters by category MAIN', async () => {
    // Act
    const res = await request(app)
      .get('/api/menu')
      .query({ category: 'MAIN' });

    // Assert
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body.every(
      (dish: { category: string }) => dish.category === 'MAIN'
    )).toBe(true);
    expect(() => z.array(DishSchema).parse(res.body)).not.toThrow();
  });

  it('returns only vegetarian dishes', async () => {
    const res = await request(app)
      .get('/api/menu')
      .query({ vegetarian: 'true' });

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body.every(
      (dish: { vegetarian: boolean }) => dish.vegetarian === true
    )).toBe(true);
  });

  it('combines category and vegetarian filters', async () => {
    const res = await request(app)
      .get('/api/menu')
      .query({ category: 'MAIN', vegetarian: 'true' });

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toBe('Mushroom Risotto');
    expect(() => DishSchema.parse(res.body[0])).not.toThrow();
  });

  it('returns an empty list when nothing matches', async () => {
    const res = await request(app)
      .get('/api/menu')
      .query({ category: 'DESSERT', vegetarian: 'false' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it.each([
    ['category', 'SNACK'],
    ['vegetarian', 'yes'],
  ])('rejects invalid %s filter', async (field, value) => {
    const res = await request(app)
      .get('/api/menu')
      .query({ [field]: value });

    expect(res.status).toBe(400);
    expect(res.body.issues).toHaveProperty(field);
  });
});
