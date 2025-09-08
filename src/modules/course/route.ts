import { Router } from 'express';
import { CourseController } from './controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { roleBasedAuth } from '../../middleware/roleBasedAuth';

const router = Router();
const c = new CourseController();

// public
router.get('/', c.list.bind(c));
router.get('/:id', c.getById.bind(c));

// create (ADMIN)
router.post('/', authMiddleware, roleBasedAuth(['ADMIN']), c.create.bind(c));

// update (ADMIN or mentor who owns course)
router.patch('/:id', authMiddleware, roleBasedAuth(['ADMIN','MENTOR']), c.update.bind(c));

// delete (ADMIN)
router.delete('/:id', authMiddleware, roleBasedAuth(['ADMIN']), c.remove.bind(c));

export default router;
