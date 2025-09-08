import {Router} from 'express';
import {EnrollmentController} from './controller';
import {authMiddleware} from '../../middleware/authMiddleware';
import {roleBasedAuth} from '../../middleware/roleBasedAuth';

const router = Router();
const c = new EnrollmentController();

// 1) Enrollment course untuk member (PUBLIC)
router.post('/', c.enroll.bind(c));

// 2) Melihat member yang mendaftar course (ADMIN, MENTOR)
router.get(
    '/course/:courseId',
    authMiddleware,
    roleBasedAuth(['ADMIN', 'MENTOR']),
    c.listByCourse.bind(c)
);

// 3) Mengubah status pendaftaran (ADMIN, MENTOR)
router.patch(
    '/:id',
    authMiddleware,
    roleBasedAuth(['ADMIN', 'MENTOR']),
    c.updateStatus.bind(c)
);

// 4) Member lihat enrollment miliknya
router.get(
    '/me',
    authMiddleware,
    roleBasedAuth(['MEMBER']),
    c.getMine.bind(c)
);

// 🔹 Get all enrollments (ADMIN full, MENTOR hanya courses dia)
router.get(
    "/",
    authMiddleware,
    roleBasedAuth(["ADMIN", "MENTOR"]),
    EnrollmentController.getAll
);

export default router;
