"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { SITE_NAME } from "@/lib/constants";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-blue-600 font-bold">S</span>
            </div>
            <span className="text-white font-bold text-2xl">{SITE_NAME}</span>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-gray-900 text-center">Create Account</h2>
            <p className="text-sm text-gray-500 text-center mt-1">
              Register for a new portal account
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input id="firstName" label="First Name" placeholder="John" required />
                <Input id="lastName" label="Last Name" placeholder="Doe" required />
              </div>
              <Input id="email" label="Email Address" type="email" placeholder="you@example.com" required />
              <Input id="phone" label="Phone Number" type="tel" placeholder="+234 800 000 0000" />
              <Input id="password" label="Password" type="password" placeholder="Create a strong password" required />
              <Input id="confirmPassword" label="Confirm Password" type="password" placeholder="Repeat your password" required />
              <Button type="submit" isLoading={isLoading} className="w-full">
                Create Account
              </Button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-4">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign In
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
