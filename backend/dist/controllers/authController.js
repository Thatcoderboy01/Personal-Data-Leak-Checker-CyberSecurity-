import { AuthService } from '../services/authService.js';
const authService = new AuthService();
export class AuthController {
    signup = async (req, res) => {
        const { email, password } = req.body;
        const result = await authService.signup(email, password);
        res.status(201).json(result);
    };
    verifyOtp = async (req, res) => {
        const { email, code } = req.body;
        const tokens = await authService.verifyOtp(email, code);
        res.json(tokens);
    };
    login = async (req, res) => {
        const { email, password } = req.body;
        const tokens = await authService.login(email, password);
        res.json(tokens);
    };
    refresh = async (req, res) => {
        const { refreshToken } = req.body;
        const tokens = await authService.refresh(refreshToken);
        res.json(tokens);
    };
    logout = async (req, res) => {
        const { refreshToken } = req.body;
        await authService.logout(refreshToken);
        res.status(204).send();
    };
    logoutAll = async (req, res) => {
        await authService.logoutAllSessions(req.userId);
        res.status(204).send();
    };
    resendOtp = async (req, res) => {
        const { email } = req.body;
        const result = await authService.resendOtp(email);
        res.json(result);
    };
    me = async (req, res) => {
        res.json({ userId: req.userId, email: req.userEmail });
    };
}
//# sourceMappingURL=authController.js.map