import { MenuIcon, StoreIcon, BagIcon } from "../icons/Icons";

function PromoArea() {
    return (
        <section className="flex  bg-surface-container px-4 py-8 w-full">

            <div className="max-w-6xl shadow-lg shadow-primary/10 w-full flex-col mx-auto">
                {/* Changes to flex-rows on larger screen (Big Promo Banner) */}
                <div className="flex flex-col gap-2 min-sm:flex-row bg-surface rounded-xl border border-border-pop overflow-hidden">
                    <div className="aspect-2/1 h-60 min-sm:flex-5 min-md:flex-4 min-w-0 max-h-75 min-sm:h-90 bg-inverse-surface">
                        <img className="w-full h-full object-cover" src="../../src/assets/images/big-deal-img.png" alt="" />
                    </div>
                    <div className="flex flex-col min-sm:flex-5 min-md-flex-6 gap-y-2 items-baseline px-4 py-4.5">
                        <div className="bg-secondary tracking-widest text-sm uppercase font-semibold py-1 px-3 rounded-full text-white">Featured deal - Save 20%</div>
                        <h3 className="uppercase text-3xl max-md:max-w-60 text-primary-container">Example big deal header</h3>
                        <p className="font-casual max-sm:max-w-55">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, sed do eiusmod tempor incididunt.</p>
                        <button className="uppercase bg-secondary text-white px-10 max-sm:w-full py-2.5 mt-3">Shop the deal</button>
                    </div>
                </div>

                {/* Changes to flex-cols on larger screen (Small Promo Banners) */}
                <div className="flex">
                    
                </div>
            </div>


        </section>

    );
}

export default PromoArea