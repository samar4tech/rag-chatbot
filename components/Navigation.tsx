import React from "react";
import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  SignedIn,
  SignedOut,
} from "@clerk/nextjs";
import { Button } from "./ui/button";

const Navigation = () => {
  return (
    <nav className="w-full bg-background border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-2 py-4 flex justify-between items-center gap-4">
        <h1>RAG Chatbot</h1>
        <div>
          {" "}
          <SignedOut>
            <SignInButton mode="modal">
              <Button
                variant="default"
                className="font-medium hover:scale-105 transition mx-2"
              >
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button
                variant="outline"
                className="font-medium hover:scale-105 transition"
              >
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <SignOutButton>
              <Button
                variant="destructive"
                className="font-medium hover:scale-105 transition"
              >
                Sign Out
              </Button>
            </SignOutButton>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
