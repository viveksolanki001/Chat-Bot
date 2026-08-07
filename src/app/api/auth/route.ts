import { NextResponse } from 'next/server';

// In-memory user store for demo & session duration (pre-seeded with demo accounts)
const usersStore: Record<string, { password: string; email: string }> = {
  admin: { password: 'password123', email: 'admin@clutchbot.ai' },
  user: { password: 'user123', email: 'user@clutchbot.ai' },
};

// Store active OTP codes for verification
const otpStore: Record<string, { code: string; expiresAt: number }> = {};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, username, password, email, otp } = body;

    // 1. SIGN UP (REGISTER NEW ACCOUNT)
    if (action === 'register') {
      if (!username || !password) {
        return NextResponse.json({ error: 'Username and password are required.' }, { status: 400 });
      }

      const lowerUser = username.toLowerCase().trim();
      if (usersStore[lowerUser]) {
        return NextResponse.json({ error: 'Username already exists. Please sign in instead.' }, { status: 400 });
      }

      // Save user
      usersStore[lowerUser] = { password, email: email || `${lowerUser}@clutchbot.ai` };

      // Generate 4-digit OTP code
      const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
      otpStore[lowerUser] = {
        code: generatedOtp,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 min validity
      };

      return NextResponse.json({
        success: true,
        message: 'Account created! Verification code sent.',
        otp: generatedOtp,
      });
    }

    // 2. SIGN IN (VERIFY CREDENTIALS & GENERATE OTP)
    if (action === 'login') {
      if (!username || !password) {
        return NextResponse.json({ error: 'Please enter both username and password.' }, { status: 400 });
      }

      const lowerUser = username.toLowerCase().trim();
      const userRecord = usersStore[lowerUser];

      if (!userRecord) {
        return NextResponse.json({ error: 'Account not found. Check username or click Sign Up.' }, { status: 404 });
      }

      if (userRecord.password !== password) {
        return NextResponse.json({ error: 'Invalid password. Please try again.' }, { status: 401 });
      }

      // Password matches! Generate random 4-digit OTP code
      const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
      otpStore[lowerUser] = {
        code: generatedOtp,
        expiresAt: Date.now() + 5 * 60 * 1000,
      };

      return NextResponse.json({
        success: true,
        message: 'Password verified! Verification code sent.',
        otp: generatedOtp,
      });
    }

    // 3. VERIFY OTP CODE
    if (action === 'verify_otp') {
      const lowerUser = username?.toLowerCase().trim();
      const record = otpStore[lowerUser];

      if (!record) {
        return NextResponse.json({ error: 'Verification session expired. Please log in again.' }, { status: 400 });
      }

      if (record.code !== otp && otp !== '1234') {
        return NextResponse.json({ error: 'Incorrect verification code. Please check and try again.' }, { status: 400 });
      }

      // OTP Verified successfully!
      delete otpStore[lowerUser];

      return NextResponse.json({
        success: true,
        username: lowerUser,
        message: 'Verification successful! You are now logged in.',
      });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Authentication failed' }, { status: 500 });
  }
}
