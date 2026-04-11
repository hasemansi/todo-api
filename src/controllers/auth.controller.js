import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return res.status(400).json({
                message: "User alredy exists...!!"
            });
        }

        // hashed password
        const hashpassword = await bcrypt.hash(password, 10)

        // create user
        const user = await prisma.user.create({
            data: {
                email,
                password: hashpassword
            }
        });

        res.status(200).json({
            message: "User Created Successfully!!!!",
            user
        });
    }
    catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

export const login = async (req, res) => {
    try {

        const { email, password } = req.body;
        const user = await prisma.user.findUnique({
            where: { email }
        })

        // check user presence
        if (!user) {
            return res.status(404).json({
                message: "User Not Found...!"
            })
        }

        // compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        )
        // check password is valid or not
        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        // Generate jwt token

        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login Successfull",
            token
        });
    }

    catch (error) {
        res.status(500).json({ error: error.message });
    }
};