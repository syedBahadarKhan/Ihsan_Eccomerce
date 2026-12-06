import { Router } from 'express';
import { searchController } from './search.controller';

const router = Router();

router.get('/suggestions', (req, res, next) => searchController.getSuggestions(req, res, next));
router.get('/', (req, res, next) => searchController.searchCatalog(req, res, next));

export const searchRoutes = router;
