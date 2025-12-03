import { Router } from "express";
import authRoutes from "./authRoutes.js";
import usuariosRoutes from "./usuariosRoutes.js";
import fichasRoutes from "./fichasRoutes.js";
import sistemasRoutes from "./sistemasRoutes.js";
import magiasRoutes from "./magiasRoutes.js";
import habilidadesRoutes from "./habilidadesRoutes.js";
import itensRoutes from "./itensRoutes.js";
import ligacoesRoutes from "./ligacoesRoutes.js";

const router = Router();

router.use(authRoutes);
router.use(usuariosRoutes);
router.use(fichasRoutes);
router.use(sistemasRoutes);
router.use(magiasRoutes);
router.use(habilidadesRoutes);
router.use(itensRoutes);
router.use(ligacoesRoutes);

export default router;
