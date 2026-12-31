import { MenuIcon, StoreIcon, BagIcon, StarIcon } from "../icons/Icons";

function HeaderBand() {
    return (
        <section className="flex justify-center font-display bg-background">

            <div className="w-full flex  justify-center max-[369px]:text-[0.6rem] shadow-lg shadow-primary/10 max-w-6xl p-3 text-accent-gold font-black text-xs  gap-5 items-center uppercase">
                <p className="">Chef made</p>
                <StarIcon/>
                <p>BBQ Sauce</p>
                <StarIcon/>
                <p>Grill ready</p>
            </div>

        </section>

    );
}

export default HeaderBand