const prisma = require('../config/db');
exports.createUser = async (req, res, next) => {
    try {
        const user = await prisma.user.create({
            data: req.body
        });
        res.json(user);
    } catch (err) {
        next(err);
    }
};
exports.getUsers = async (req, res, next) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (err) {
        next(err);
    }
};
exports.getUserById = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const user = await prisma.user.findUnique({
            where: { id }
        });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(user);
    } catch (err) {
        next(err);
    }
};
exports.updateUser = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const user = await prisma.user.update({
            where: { id },
            data: req.body
        });

        res.json(user);
    } catch (err) {
        next(err);
    }
};
exports.deleteUser = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        await prisma.user.delete({
            where: { id }
        });
        res.json({ message: "User deleted" });
    } catch (err) {
        next(err);
    }
};