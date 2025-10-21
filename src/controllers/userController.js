import { userService } from '../services/userService.js';

const userController = {
    // একসাথে সব user return করবে
    getAllUsers: async (req, res) => {
        try {
            const user1 = await userService.getUser1();
            const user2 = await userService.getUser2();
            const user3 = await userService.getUser3();

            res.json([user1, user2, user3]);
        } catch (err) {
            res.status(500).json({ error: 'Failed to retrieve users' });
        }
    }
};

export default userController;
