import "./App.css";
import { SignedIn, SignedOut, SignIn, UserButton } from "@clerk/clerk-react";

function App() {
  return (
    <div className="container">
      <SignedOut>
        <SignIn />
      </SignedOut>

      <SignedIn>
        <h1>Welcome!</h1>
        <UserButton />
      </SignedIn>
    </div>
  );
}

export default App;