import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { z } from 'zod';
import { authRequired, adminRequired } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  const q = (req.query.q || '').toString();
  const page = parseInt(req.query.page || '1');
  const limit = Math.min(parseInt(req.query.limit || '12'), 50);
  const skip = (page - 1) * limit;

  const where = q
    ? {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { category: { contains: q, mode: 'insensitive' } },
          { sku: { contains: q, mode: 'insensitive' } }
        ]
      }
    : {};

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit
    }),
    prisma.product.count({ where })
  ]);

  res.json({
    items,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit)
  });
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const byId = await prisma.product.findUnique({ where: { id } });
  if (byId) return res.json(byId);

  const bySku = await prisma.product.findUnique({ where: { sku: req.params.id } });
  if (bySku) return res.json(bySku);

  return res.status(404).json({ error: 'Product not found' });
});

const ProductSchema = z.object({
  sku: z.string().min(2),
  title: z.string().min(2),
  description: z.string().min(2),
  category: z.string().min(2),
  priceRupees: z.number().int().nonnegative(),
  stock: z.number().int().nonnegative(),
  images: z.array(z.string().url()).min(1)
});

router.post('/', authRequired, adminRequired, async (req, res) => {
  const parse = ProductSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });

  const { sku, title, description, category, priceRupees, stock, images } = parse.data;

  const product = await prisma.product.create({
    data: {
      sku,
      title,
      description,
      category,
      pricePaise: priceRupees * 100,
      stock,
      images
    }
  });

  res.json(product);
});

router.put('/:id', authRequired, adminRequired, async (req, res) => {
  const id = parseInt(req.params.id);
  const parse = ProductSchema.partial().safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });

  const data = { ...parse.data };
  if (data.priceRupees != null) {
    data.pricePaise = data.priceRupees * 100;
    delete data.priceRupees;
  }
  const product = await prisma.product.update({
    where: { id },
    data
  });
  res.json(product);
});

router.delete('/:id', authRequired, adminRequired, async (req, res) => {
  const id = parseInt(req.params.id);
  await prisma.product.delete({ where: { id } });
  res.json({ success: true });
});

export default router;
