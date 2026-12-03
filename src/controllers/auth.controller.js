"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
class AuthController {
    constructor(authService) {
        this.authService = authService;
        this.login = async (req, res, next) => {
            try {
                const { email, password } = (req.body ?? {});
                if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
                    res.status(400).json({
                        success: false,
                        error: 'Debes enviar email y password válidos.',
                    });
                    return;
                }
                const result = await this.authService.login(email.trim().toLowerCase(), password);
                res.status(200).json({
                    success: true,
                    data: result,
                });
            }
            catch (error) {
                next(error);
            }
        };
        this.me = async (req, res, next) => {
            try {
                if (!req.user) {
                    res.status(401).json({ success: false, error: 'No autenticado.' });
                    return;
                }
                res.status(200).json({ success: true, data: req.user });
            }
            catch (error) {
                next(error);
            }
        };
    }
}
exports.AuthController = AuthController;
