import { NextResponse } from 'next/server';
import connectDB from '../../../lib/mongodb';
import User from '../../../models/User';

export async function POST(request) {
    try {
        const { name, email, password } = await request.json();

        const cleanName = typeof name === 'string' ? name.trim() : '';
        const rawEmail = typeof email === 'string' ? email.trim() : '';
        const cleanEmail = rawEmail.toLowerCase();

        if (!cleanName || !cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return NextResponse.json({ message: "Valid name and email are required." }, { status: 400 });
        }
        if (typeof password !== 'string' || password.length < 6) {
            return NextResponse.json({ message: "Password must be at least 6 characters." }, { status: 400 });
        }

        await connectDB();

        const existingUser = await User.findOne({
            email: { $in: [...new Set([cleanEmail, rawEmail])] },
        });
        if (existingUser) {
            return NextResponse.json({ message: "User with this email already exists." }, { status: 400 });
        }

        // Set 7-day trial
        const trialEndsAt = new Date();
        trialEndsAt.setDate(trialEndsAt.getDate() + 7);

        // Pass plain password; User model pre-save hook handles hashing
        await User.create({
            name: cleanName,
            email: cleanEmail,
            password,
            plan: 'pro_trial',
            trialEndsAt
        });

        return NextResponse.json({ message: "User registered." }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { message: "An error occurred while registering the user." },
            { status: 500 }
        );
    }
}
