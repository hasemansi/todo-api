import prisma from "../config/prisma.js";

// create todo
export const createTodo = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;   // gets data from request body


        // creates todo and assign todo to login Users and saves in db
        const todo = await prisma.todo.create({
            data: {
                title,
                description,
                dueDate: dueDate ? new Date(dueDate) : null,
                userId: req.userId
            }
        });

        res.status(201).json(todo);

    }

    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

// Get all todos
export const getTodos = async (req, res) => {
    try {
        const { status, page = 1, limit = 3 } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const filter = {
            userId: req.userId
        };

        if (status) {
            filter.status = status;
        }

        const todos = await prisma.todo.findMany({
            where: filter,
            skip: parseInt(skip),
            take: parseInt(limit),
            orderBy: {
                created_at: "desc"
            }
        });

        //total count for pagination
        const total = await prisma.todo.count({
            where: filter
        });

        res.json({
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            todos
        });
    }

    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

// get a single todo
export const getTodoById = async (req, res) => {
    try {
        // gets todo id from URL
        const { id } = req.params;

        const todo = await prisma.todo.findFirst({
            where: {
                id: parseInt(id), // Prisma needs number, not string
                userId: req.userId //ensures user can only access THEIR todo
            }
        });

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found....!"
            });
        }
        res.json(todo);
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

// update todo
export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params
        const { title, description, status, dueDate } = req.body

        const existingTodo = await prisma.todo.findFirst({
            where: {
                id: parseInt(id),
                userId: req.userId
            }
        });

        if (!existingTodo) {
            return req.status(404).json({
                message: "Todo not present"
            });
        }

        //update todo
        const updatedTodo = await prisma.todo.update({
            where: {
                id: parseInt(id)
            },
            data: {
                title: title ?? existingTodo.title,
                description: description ?? existingTodo.description,
                status: status ?? existingTodo.status,
                dueDate: dueDate ? new Date(dueDate) : existingTodo.dueDate
            }
        });

        res.json(updatedTodo);
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}

// delete todo

export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params

        const existingTodo = await prisma.todo.findFirst({
            where: {
                id: parseInt(id),
                userId: req.userId
            }
        });

        if (!existingTodo) {
            return res.status(404).json({
                message: "Todo Not present....."
            });
        }

        await prisma.todo.delete({
            where: {
                id: parseInt(id)
            }
        });

        return res.json({
            message: "Todo Deleted Successfully.....!!"
        });
    }
    catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
}