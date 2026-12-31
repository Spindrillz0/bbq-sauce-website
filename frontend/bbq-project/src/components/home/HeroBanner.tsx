import { MenuIcon, StoreIcon, BagIcon } from "../icons/Icons";

function HeroBanner() {
    return (
        <section className="relative font-display  bg-inverse-surface overflow-hidden">

            <img className="absolute inset-0 h-full w-full object-cover" src="../../src/assets/images/hero-img.png" alt="" />
            <div className="relative gap-y-4.5 text-center text-white flex min-h-103 flex-col w-full max-w-6xl mx-auto items-center justify-center">
                <div className="uppercase text-sm text-white bg-secondary-container tracking-widest font-semibold px-4 py-0.5 rounded-sm">Handmade</div>
                <h1 className=" font-thin text-4xl min-sm:text-5xl min-sm:max-w-150 max-w-90 uppercase">Slow simmered <span className="font-bold text-[2.4rem] min-sm:text-6xl">Smoke & Fire</span></h1>

                <p className="max-w-100 min-sm:max-w-150 font-casual text-sm tracking-wider">Bold barbecue sauces kettle-cooked in small batches with charred chilies, dark molasses, and aged cider vinegar.</p>
                <div className="flex gap-20">
                    <button className="uppercase bg-secondary px-8 text-sm py-3 font-bold rounded-sm">Shop now</button>
                    <button className="uppercase bg-secondary px-8 text-sm py-3 font-bold rounded-sm">Shop now</button>
                </div>
                
            </div>

        </section>

    );
}

export default HeroBanner