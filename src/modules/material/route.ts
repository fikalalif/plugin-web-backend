import { Router } from 'express';
import { MaterialController } from './controller';
import { authMiddleware } from '../../middleware/authMiddleware';
import { roleBasedAuth } from '../../middleware/roleBasedAuth';
import multer from 'multer';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB

const router = Router();
const c = new MaterialController();

// list (public)
router.get('/course/:courseId', c.listByCourse.bind(c));
router.get('/:id', c.getById.bind(c));

// create material (mentor/admin) -> multipart/form-data file
router.post(
    '/course/:courseId',
    authMiddleware,
    roleBasedAuth(['ADMIN', 'MENTOR']),
    upload.single('file'),
    c.create.bind(c)
);

// update (mentor/admin)
router.patch(
    '/:id',
    authMiddleware,
    roleBasedAuth(['ADMIN', 'MENTOR']),
    upload.single('file'),
    c.update.bind(c)
);

// delete (admin only)
router.delete('/:id', authMiddleware, roleBasedAuth(['ADMIN']), c.remove.bind(c));

export default router;
