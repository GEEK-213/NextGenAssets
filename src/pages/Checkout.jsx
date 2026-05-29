import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { shutterVariants, shutterTransition, staggerContainer, staggerItem, slideInRight, sectionReveal, viewportOnce } from '../lib/motion';

export default function Checkout() {
  return (
    <div className="flex-grow w-full border-x border-primary max-w-7xl mx-auto">
      {/* Header — shutter reveal */}
      <div className="border-b border-primary px-margin-page py-12 overflow-hidden">
        <motion.h1
          variants={shutterVariants}
          initial="hidden"
          animate="visible"
          transition={shutterTransition}
          className="font-display-2xl text-display-2xl uppercase text-primary"
        >CHECKOUT</motion.h1>
      </div>

      {/* 2 Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 w-full">
        {/* LEFT COLUMN: ORDER REVIEW & LICENSE — staggered */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="visible"
          className="md:col-span-8 border-b md:border-b-0 md:border-r border-primary"
        >
          {/* Section: Order Review — stagger item */}
          <motion.div variants={staggerItem} className="p-container-padding border-b border-primary">
            <h2 className="font-headline-xl text-headline-xl mb-8 uppercase">ORDER REVIEW</h2>
            <div className="border border-primary flex flex-col md:flex-row">
              <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-primary p-4 bg-surface-container-low">
                <img 
                  alt="Asset Thumbnail" 
                  className="w-full h-auto aspect-video object-cover grayscale border border-primary mix-blend-multiply" 
                  src="https://lh3.googleusercontent.com/aida/ADBb0uh4e4WfC-x_4xCUctCk1t0zwA5Twi2Isw1POO-QOms3bU8HkG73j1pOnuAG-b7VoRDtWVsm01Ovf5iGfzxbQyUvpnqqD8JBRvNXkuh_gnQsXGMRJ3lohlYaa2nlWvOI-jWJx_YbmKmY2yT109A0gixatZhxFThrCESEEqi2y_JCT1rLubEkx6-rSAPYhfDhe7ZqWIK-2v-Yk-Bc6tNQZ5fGrpMi4rcQeU3cuBr29NuaCHnMpEXPXEMqTvoM" 
                />
              </div>
              <div className="w-full md:w-2/3 p-6 flex flex-col justify-between">
                <div>
                  <div className="font-label-mono text-label-mono mb-2 text-outline">ASSET ID: NX-992A-V1</div>
                  <h3 className="font-headline-md text-headline-md mb-1 uppercase">VOID_CORE_V1.OBJ</h3>
                  <p className="font-body-md text-body-md mb-4">High-fidelity geometric primitive. Optimized for UE5 and brutalist architectural renders.</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="font-label-bold text-label-bold bg-surface-container-high px-3 py-1 border border-primary inline-block uppercase">3D MODEL / .OBJ / .FBX</div>
                  <div className="font-headline-md text-headline-md">$240.00</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section: License Agreement — stagger item */}
          <motion.div variants={staggerItem} className="p-container-padding">
            <h2 className="font-headline-md text-headline-md mb-6 uppercase border-b border-primary pb-4">LICENSE AGREEMENT</h2>
            <div className="bg-surface-bright border border-primary p-6">
              <div className="grid grid-cols-2 border-b border-primary pb-4 mb-4">
                <div className="font-label-mono text-label-mono text-outline uppercase">License Type</div>
                <div className="font-label-bold text-label-bold text-right uppercase">Commercial / Unlimited</div>
              </div>
              <div className="grid grid-cols-1 gap-0 border border-primary">
                {/* Row 1 */}
                <div className="grid grid-cols-1 md:grid-cols-3 border-b border-primary last:border-b-0">
                  <div className="p-4 border-b md:border-b-0 md:border-r border-primary bg-surface-container-low font-label-mono text-label-mono uppercase">01. PERMITTED USE</div>
                  <div className="p-4 md:col-span-2 font-body-md text-body-md">Unlimited rendering in commercial projects, architectural visualizations, and baked interactive media.</div>
                </div>
                {/* Row 2 */}
                <div className="grid grid-cols-1 md:grid-cols-3 border-b border-primary last:border-b-0">
                  <div className="p-4 border-b md:border-b-0 md:border-r border-primary bg-surface-container-low font-label-mono text-label-mono uppercase">02. REDISTRIBUTION</div>
                  <div className="p-4 md:col-span-2 font-body-md text-body-md text-[var(--color-error)] font-bold">STRICTLY PROHIBITED. Source files (.obj, .fbx) may not be repackaged, resold, or shared publicly.</div>
                </div>
                {/* Row 3 */}
                <div className="grid grid-cols-1 md:grid-cols-3 border-b border-primary last:border-b-0">
                  <div className="p-4 border-b md:border-b-0 md:border-r border-primary bg-surface-container-low font-label-mono text-label-mono uppercase">03. MODIFICATION</div>
                  <div className="p-4 md:col-span-2 font-body-md text-body-md">Permitted. Derivative works must still adhere to distribution restrictions outlined in Section 02.</div>
                </div>
              </div>
              
              <div className="mt-6 flex items-start gap-4">
                <input 
                  className="mt-1 w-5 h-5 border border-primary bg-surface text-secondary focus:ring-0 focus:ring-offset-0 rounded-none cursor-pointer accent-secondary" 
                  id="accept_terms" 
                  type="checkbox" 
                />
                <label className="font-body-md text-body-md cursor-pointer" htmlFor="accept_terms">
                  I confirm that I have read and agree to the precise, unyielding terms of the NexGen Assets Commercial License. I understand violations will result in immediate asset revocation.
                </label>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: PAYMENT & TOTAL — slides in from right */}
        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="md:col-span-4 bg-[var(--color-surface-container-low)] flex flex-col h-full"
        >
          <div className="p-container-padding flex-grow">
            <h2 className="font-headline-md text-headline-md mb-8 uppercase border-b border-primary pb-4">PAYMENT DETAILS</h2>
            <form className="space-y-6">
              <div>
                <label className="block font-label-bold text-label-bold mb-2 uppercase">Cardholder Name</label>
                <input 
                  className="w-full border-t-0 border-l-0 border-r-0 border-b border-primary bg-transparent font-body-md text-body-md focus:border-b-2 focus:border-secondary focus:ring-0 p-0 pb-2 outline-none" 
                  type="text" 
                  defaultValue="ARCHITECT USER" 
                />
              </div>
              <div>
                <label className="block font-label-bold text-label-bold mb-2 uppercase">Card Number</label>
                <div className="relative">
                  <input 
                    className="w-full border-t-0 border-l-0 border-r-0 border-b border-primary bg-transparent font-body-md text-body-md focus:border-b-2 focus:border-secondary focus:ring-0 p-0 pb-2 pl-8 font-mono outline-none" 
                    placeholder="XXXX XXXX XXXX XXXX" 
                    type="text" 
                  />
                  <span className="material-symbols-outlined absolute left-0 top-0 text-outline">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block font-label-bold text-label-bold mb-2 uppercase">Expiry</label>
                  <input 
                    className="w-full border-t-0 border-l-0 border-r-0 border-b border-primary bg-transparent font-body-md text-body-md focus:border-b-2 focus:border-secondary focus:ring-0 p-0 pb-2 font-mono outline-none" 
                    placeholder="MM/YY" 
                    type="text" 
                  />
                </div>
                <div>
                  <label className="block font-label-bold text-label-bold mb-2 uppercase">CVC</label>
                  <input 
                    className="w-full border-t-0 border-l-0 border-r-0 border-b border-primary bg-transparent font-body-md text-body-md focus:border-b-2 focus:border-secondary focus:ring-0 p-0 pb-2 font-mono outline-none" 
                    placeholder="XXX" 
                    type="text" 
                  />
                </div>
              </div>
            </form>
          </div>

          {/* Order Total Fixed Bottom */}
          <div className="bg-surface border-t border-primary p-container-padding">
            <h2 className="font-headline-md text-headline-md mb-6 uppercase">ORDER TOTAL</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center font-body-md text-body-md">
                <span className="text-outline">Subtotal</span>
                <span>$240.00</span>
              </div>
              <div className="flex justify-between items-center font-body-md text-body-md">
                <span className="text-outline">Tax (Est)</span>
                <span>$0.00</span>
              </div>
              <div className="border-t border-primary pt-4 flex justify-between items-center">
                <span className="font-headline-md text-headline-md uppercase">Total</span>
                <span className="font-headline-xl text-headline-xl">$240.00</span>
              </div>
            </div>
            
            <Link to="/success" className="block w-full">
              <motion.button 
                whileHover={{ backgroundColor: "var(--color-primary)", color: "var(--color-on-primary)" }}
                transition={{ duration: 0 }}
                className="w-full bg-secondary text-on-secondary border border-primary py-4 font-headline-md text-headline-md uppercase flex justify-center items-center gap-2 group cursor-pointer"
              >
                COMPLETE PURCHASE
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </motion.button>
            </Link>
            <p className="font-label-mono text-label-mono text-center mt-4 text-outline uppercase">Encrypted & Secured Transfer</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
