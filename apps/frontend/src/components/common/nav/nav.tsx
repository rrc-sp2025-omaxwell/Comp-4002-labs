import { NavLink } from "react-router";
import { Show, SignInButton, UserButton } from "@clerk/react-router";
import "./nav.css"

export function Nav() {
    return(
        <nav>
            <div className="page-links">
                
                <NavLink to="/employees">
                Employee Directory
                </NavLink>

                <NavLink to="/organization">
                Organization Directory
                </NavLink>

                <Show when="signed-out">
                    <SignInButton />
                </Show>
                <Show when="signed-in">
                    <UserButton />
                </Show>

            </div>
        </nav>
    );
}