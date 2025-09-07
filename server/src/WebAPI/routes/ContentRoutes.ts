import { Router } from 'express';
import { ContentController } from '../../WebAPI/controllers/ContentController';
import { ContentService } from '../../Services/contents/ContentService';
import { ContentRepository } from '../../Database/repositories/contents/ContentRepository';
import { authenticate } from '../../Middlewares/authentification/AuthMiddleware';
import { authorize } from '../../Middlewares/authorization/AuthorizeMiddleware';

const router = Router();

// SOLID: instanciranje repo i servisa
const contentRepo = new ContentRepository();
const contentService = new ContentService(contentRepo);
const contentController = new ContentController(contentService);

// Public routes
router.get('/', contentController.list.bind(contentController));
router.get('/:id', contentController.getById.bind(contentController));

// Admin routes
router.post('/', authenticate, authorize('ADMIN'), contentController.create.bind(contentController));
router.put('/:id', authenticate, authorize('ADMIN'), contentController.update.bind(contentController));
router.delete('/:id', authenticate, authorize('ADMIN'), contentController.delete.bind(contentController));

export default router;