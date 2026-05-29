import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { shutterVariants, shutterTransition, staggerContainer, staggerItem, scaleIn, sectionReveal, viewportOnce, EASE_BRUTAL } from '../lib/motion';

export default function PurchaseSuccess() {
  const files = [
    {
      id: 1,
      name: 'VOID_CORE_V1.obj',
      format: 'Wavefront OBJ • 124 MB',
      icon: 'deployed_code'
    },
    {
      id: 2,
      name: 'VOID_CORE_V1.fbx',
      format: 'Autodesk FBX • 89 MB',
      icon: 'view_in_ar'
    },
    {
      id: 3,
      name: 'VOID_CORE_V1.blend',
      format: 'Blender Project • 210 MB',
      icon: 'architecture'
    }
  ];

  return (
    <div className="flex-grow flex items-center justify-center p-4 md:p-margin-page bg-surface">
      {/* Main Container - Rigid Architectural Box */}
      <main className="w-full max-w-[1440px] border border-primary bg-surface flex flex-col relative shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
        {/* Header Section */}
        <header className="border-b border-primary p-container-padding flex flex-col md:flex-row justify-between items-start md:items-end gap-6 overflow-hidden relative bg-surface">
          <div className="z-10">
            <span className="font-label-mono text-label-mono text-primary block mb-2 uppercase">Transaction Complete // STATUS: 200 OK</span>
            <div className="overflow-hidden">
              <motion.h1
                variants={shutterVariants}
                initial="hidden"
                animate="visible"
                transition={shutterTransition}
                className="font-display-2xl text-display-2xl text-primary m-0 p-0 leading-none tracking-tighter uppercase break-words w-full"
              >SUCCESS</motion.h1>
            </div>
          </div>
          <div className="z-10 font-label-mono text-label-mono text-primary text-right md:min-w-[200px] uppercase">
            <div>REF: #NXS-8829-XQ</div>
            <div>DATE: 2024.10.27</div>
            <div>NODE: US-EAST-1</div>
          </div>
          {/* Decorative background pattern for brutalist feel */}
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 1px, transparent 10px)' }}></div>
        </header>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-grow">
          {/* Left Column: Receipt */}
          <section className="md:col-span-4 border-b md:border-b-0 md:border-r border-primary flex flex-col bg-surface">
            <div className="p-container-padding border-b border-primary bg-[var(--color-surface-container-low)]">
              <h2 className="font-label-bold text-label-bold uppercase tracking-widest text-primary">Order Details</h2>
            </div>
            <div className="flex-grow flex flex-col">
              {/* Line Item */}
              <div className="p-container-padding border-b border-primary flex justify-between items-start gap-4">
                <div>
                  <div className="font-label-mono text-label-mono text-outline mb-1 uppercase">ITEM 01</div>
                  <div className="font-body-md text-body-md font-bold text-primary uppercase">VOID_CORE_V1</div>
                  <div className="font-label-mono text-label-mono text-primary mt-1 uppercase">Standard Commercial License</div>
                </div>
                <div className="font-label-mono text-label-mono text-primary whitespace-nowrap">$149.00</div>
              </div>
              {/* Line Item */}
              <div className="p-container-padding border-b border-primary flex justify-between items-start gap-4">
                <div>
                  <div className="font-label-mono text-label-mono text-outline mb-1 uppercase">ITEM 02</div>
                  <div className="font-body-md text-body-md font-bold text-primary uppercase">Environment Textures Pk</div>
                  <div className="font-label-mono text-label-mono text-primary mt-1 uppercase">Add-on</div>
                </div>
                <div className="font-label-mono text-label-mono text-primary whitespace-nowrap">$29.00</div>
              </div>
              
              {/* Totals */}
              <div className="mt-auto p-container-padding bg-surface border-t border-primary">
                <div className="flex justify-between items-center mb-2 font-label-mono text-label-mono text-primary">
                  <span>SUBTOTAL</span>
                  <span>$178.00</span>
                </div>
                <div className="flex justify-between items-center mb-4 font-label-mono text-label-mono text-primary">
                  <span>TAX (VAT)</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-primary font-headline-md text-headline-md text-primary font-black uppercase">
                  <span>Total</span>
                  <span>$178.00</span>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Downloads & License */}
          <section className="md:col-span-8 flex flex-col bg-surface">
            {/* Downloads Section */}
            <div className="border-b border-primary">
              <div className="p-container-padding border-b border-primary bg-secondary text-on-secondary flex justify-between items-center">
                <h2 className="font-label-bold text-label-bold uppercase tracking-widest">Download Assets</h2>
                <span className="material-symbols-outlined text-on-secondary">cloud_download</span>
              </div>
              <div className="p-container-padding">
                <div className="font-headline-md text-headline-md text-primary font-black mb-6 uppercase">VOID_CORE_V1 _ Master Files</div>
                
                {/* File List */}
              <motion.div
                variants={staggerContainer(0.08)}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-0 border border-primary"
              >
                  {files.map((file, idx) => (
                    <motion.div
                      key={file.id}
                      variants={staggerItem}
                      whileHover="hover"
                      className={`flex items-center justify-between p-4 group transition-none cursor-pointer bg-surface ${idx !== files.length - 1 ? 'border-b border-primary' : ''}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-primary flex items-center justify-center bg-[var(--color-surface-container-lowest)]">
                          <span className="material-symbols-outlined text-primary">{file.icon}</span>
                        </div>
                        <div>
                          <div className="font-body-md text-body-md font-bold text-primary">{file.name}</div>
                          <div className="font-label-mono text-label-mono text-[var(--color-on-surface-variant)]">{file.format}</div>
                        </div>
                      </div>
                      <motion.button 
                        variants={{ hover: { backgroundColor: "var(--color-secondary)", color: "var(--color-on-secondary)", borderColor: "var(--color-secondary)" } }}
                        transition={{ duration: 0 }}
                        className="h-10 px-4 border border-primary bg-surface text-primary font-label-bold text-label-bold uppercase flex items-center gap-2 cursor-pointer"
                      >
                        <span>Download</span>
                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>download</span>
                      </motion.button>
                    </motion.div>
                  ))}
              </motion.div>
              </div>
            </div>

            {/* License Section */}
            <div className="flex-grow flex flex-col">
              <div className="p-container-padding border-b border-primary bg-[var(--color-surface-container-low)]">
                <h2 className="font-label-bold text-label-bold uppercase tracking-widest text-primary">License Certificate</h2>
              </div>
              <div className="p-container-padding flex-grow">
                <div className="w-full h-full min-h-[150px] border border-primary bg-surface p-6 font-label-mono text-label-mono text-[var(--color-on-surface-variant)] overflow-auto leading-relaxed">
<pre className="whitespace-pre-wrap font-mono uppercase">
{`NEXGEN ASSETS // END USER LICENSE AGREEMENT
==========================================
ISSUED TO: DEFAULT_USER_992
LICENSE ID: L-NXS-8829-XQ-9A
DATE OF ISSUE: 2024-10-27T14:22:01Z
ASSET: VOID_CORE_V1

PERMISSION IS HEREBY GRANTED, FREE OF CHARGE, TO ANY PERSON OBTAINING A COPY OF THIS DIGITAL ASSET AND ASSOCIATED DOCUMENTATION FILES, TO DEAL IN THE ASSET WITHOUT RESTRICTION, INCLUDING WITHOUT LIMITATION THE RIGHTS TO USE, COPY, MODIFY, MERGE, PUBLISH, DISTRIBUTE, SUBLICENSE, AND/OR SELL COPIES...`}
</pre>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer CTA */}
        <footer className="border-t border-primary p-container-padding bg-surface flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-label-mono text-label-mono text-[var(--color-on-surface-variant)] w-full md:w-auto text-center md:text-left uppercase">
            A confirmation email has been dispatched to your terminal.
          </div>
          <Link to="/dashboard">
            <button className="w-full md:w-auto px-8 py-4 bg-primary text-on-primary font-label-bold text-label-bold uppercase tracking-widest hover:bg-secondary transition-none flex items-center justify-center gap-3 cursor-pointer group">
              <span>View Dashboard</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
            </button>
          </Link>
        </footer>
      </main>
    </div>
  );
}
