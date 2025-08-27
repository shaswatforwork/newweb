import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { z } from 'zod';
import { authRequired } from '../middleware/auth.js';

const router = Router();

const OrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.number().int().positive(),
      quantity: z.number().int().min(1)
    })
  ).min(1)
});

router.post('/', authRequired, async (req, res) => {
  const parse = OrderSchema.safeParse(req.body);
  if (!parse.success) return res.status(400).json({ error: parse.error.flatten() });

  const items = parse.data.items;

  const productIds = [...new Set(items.map(i => i.productId))];
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } }
  });

  const map = new Map(products.map(p => [p.id, p]));
  let total = 0;
  const orderItemsData = [];

  for (const item of items) {
    const p = map.get(item.productId);
    if (!p) return res.status(400).json({ error: `Product ${item.productId} not found` });
    if (p.stock < item.quantity) return res.status(400).json({ error: `Insufficient stock for ${p.title}` });
    total += p.pricePaise * item.quantity;
    orderItemsData.push({ productId: p.id, quantity: item.quantity, pricePaise: p.pricePaise });
  }

  const order = await prisma.$transaction(async (tx) => {
    for (const item of items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      });
    }

    return tx.order.create({
      data: {
        userId: req.user.id,
        totalPaise: total,
        status: 'COD_PENDING',
        items: { create: orderItemsData }
      },
      include: { items: true }
    });
  });

  res.json({ order });
});

router.get('/mine', authRequired, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
    include: { items: true }
  });
  res.json({ orders });
});

export default router;
