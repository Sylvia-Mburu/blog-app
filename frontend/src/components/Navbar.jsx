import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

export default function Navbar() {
  return (
    <header className="bg-teal-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">MERN Blog</h1>
      <div className="space-x-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-white text-teal-600 px-3 py-1 rounded">Login</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </header>
  );
}
