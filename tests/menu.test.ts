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
  it.todo('creates a dish and returns 201')
});

describe('E3 · GET /api/menu with filters', () => {
  it.todo('filters by category')
});
