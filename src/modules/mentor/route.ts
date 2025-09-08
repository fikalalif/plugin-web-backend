import { Router } from 'express';
import { MentorController } from './controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { roleBasedAuth } from '../../middleware/roleBasedAuth';

const router = Router();
const c = new MentorController();

// all mentor management routes are admin only
router.post('/', authMiddleware, roleBasedAuth(['ADMIN']), c.create.bind(c));
router.get('/', authMiddleware, roleBasedAuth(['ADMIN']), c.list.bind(c));
router.get('/:id', authMiddleware, roleBasedAuth(['ADMIN']), c.getById.bind(c));
router.patch('/:id', authMiddleware, roleBasedAuth(['ADMIN']), c.update.bind(c));
router.delete('/:id', authMiddleware, roleBasedAuth(['ADMIN']), c.remove.bind(c));

export default router;
