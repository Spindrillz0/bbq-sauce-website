import { MenuIcon, StoreIcon, BagIcon } from "./icons/Icons";

function Navbar() {
    return (
        <nav className="flex sticky top-0 z-20 justify-center border-b border-b-outline items-center px-5 bg-primary-container h-13">
            <section className="flex w-full items-center max-w-6xl justify-between text-rose">
                <MenuIcon fontSize={23}/>
                <div className="flex items-center gap-1">
                    <StoreIcon fontSize={23}/>
                    <p className="uppercase font-display text-sm tracking-wider">Shop sauces</p>
                </div>
                <BagIcon fontSize={23}/>
            </section>

        </nav>

    );
}

export default Navbar;
