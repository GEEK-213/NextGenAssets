import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { shutterVariants, shutterTransition, staggerContainer, staggerItem, scaleIn, sectionReveal, viewportOnce } from '../lib/motion';

export default function DesignerProfile() {
  const assets = [
    {
      id: 1,
      title: 'Monolith Alpha',
      type: '3D Render / Geometry',
      price: '2.5 ETH',
      image: 'https://lh3.googleusercontent.com/aida/ADBb0uh4e4WfC-x_4xCUctCk1t0zwA5Twi2Isw1POO-QOms3bU8HkG73j1pOnuAG-b7VoRDtWVsm01Ovf5iGfzxbQyUvpnqqD8JBRvNXkuh_gnQsXGMRJ3lohlYaa2nlWvOI-jWJx_YbmKmY2yT109A0gixatZhxFThrCESEEqi2y_JCT1rLubEkx6-rSAPYhfDhe7ZqWIK-2v-Yk-Bc6tNQZ5fGrpMi4rcQeU3cuBr29NuaCHnMpEXPXEMqTvoM',
      hasImage: true,
    },
    {
      id: 2,
      title: 'Tesseract Beta',
      type: 'UI Component',
      price: '1.2 ETH',
      hasImage: false,
      renderGraphic: () => (
        <div className="absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_11px)]">
          <span className="bg-surface px-4 py-2 border border-primary font-label-mono text-label-mono">Tesseract Beta</span>
        </div>
      )
    },
    {
      id: 3,
      title: 'Void Prism',
      type: '3D Asset',
      price: '4.0 ETH',
      hasImage: false,
      renderGraphic: () => (
        <div className="absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,#000_10px,#000_11px)]">
          <span className="bg-surface px-4 py-2 border border-primary font-label-mono text-label-mono">Void Prism</span>
        </div>
      )
    },
    {
      id: 4,
      title: 'NexGen Core',
      type: 'System Shell',
      price: 'Free',
      hasImage: false,
      renderGraphic: () => (
        <div className="absolute inset-0 flex items-center justify-center bg-primary text-on-primary">
          <span className="font-label-mono text-label-mono">NexGen Core</span>
        </div>
      )
    }
  ];

  return (
    <div className="flex-grow flex flex-col items-center w-full max-w-7xl mx-auto border-x border-primary">
      {/* Hero Profile Header */}
      <section className="w-full border-b border-primary relative overflow-hidden bg-surface-container-low min-h-[40vh] flex flex-col justify-end p-margin-page">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10">
          <div className="overflow-hidden">
            <motion.h1
              variants={shutterVariants}
              initial="hidden"
              animate="visible"
              transition={shutterTransition}
              className="font-display-2xl text-display-2xl uppercase break-all sm:break-normal leading-none tracking-tighter mb-4 text-primary"
            >ARCHITECT</motion.h1>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.85, 0, 0.15, 1] }}
            className="flex flex-col sm:flex-row gap-4 sm:items-center"
          >
            <span className="bg-primary text-on-primary font-label-bold text-label-bold px-3 py-1 uppercase tracking-widest inline-block w-max">Verified Creator</span>
            <span className="font-body-md text-body-md uppercase tracking-wide text-on-surface-variant">Specializing in monolithic geometry</span>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid — staggered scale-in */}
      <motion.section
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="visible"
        className="w-full grid grid-cols-2 md:grid-cols-4 border-b border-primary divide-x divide-y md:divide-y-0 divide-primary"
      >
        <motion.div variants={scaleIn} className="p-container-padding flex flex-col gap-2">
          <span className="font-label-bold text-label-bold uppercase text-on-surface-variant">Assets</span>
          <span className="font-headline-xl text-headline-xl text-primary">24</span>
        </motion.div>
        <motion.div variants={scaleIn} className="p-container-padding flex flex-col gap-2">
          <span className="font-label-bold text-label-bold uppercase text-on-surface-variant">Sold</span>
          <span className="font-headline-xl text-headline-xl text-primary">1.2K</span>
        </motion.div>
        <motion.div variants={scaleIn} className="p-container-padding flex flex-col gap-2 border-t md:border-t-0 border-primary">
          <span className="font-label-bold text-label-bold uppercase text-on-surface-variant">Rating</span>
          <span className="font-headline-xl text-headline-xl text-primary">5.0</span>
        </motion.div>
        <motion.div variants={scaleIn} className="p-container-padding flex flex-col gap-2 border-t md:border-t-0 border-primary">
          <span className="font-label-bold text-label-bold uppercase text-on-surface-variant">Active Since</span>
          <span className="font-headline-xl text-headline-xl text-primary">2021</span>
        </motion.div>
      </motion.section>

      <div className="w-full flex flex-col md:flex-row border-b border-primary">
        {/* Sidebar Info */}
        <aside className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-primary p-margin-page flex flex-col gap-8 bg-surface-container-lowest">
          <div>
            <h2 className="font-headline-md text-headline-md mb-4 border-b border-primary pb-2">Biography</h2>
            <p className="font-body-lg text-body-lg text-primary leading-relaxed">
              A digital mason building for the permanent record. Specializing in high-fidelity 3D assets and structural UI components.
            </p>
          </div>
          <div>
            <h2 className="font-headline-md text-headline-md mb-4 border-b border-primary pb-2">Links</h2>
            <ul className="flex flex-col gap-2 font-label-mono text-label-mono uppercase">
              <li><a href="#" className="hover:text-secondary hover:underline underline-offset-4 cursor-pointer">Portfolio -&gt;</a></li>
              <li><a href="#" className="hover:text-secondary hover:underline underline-offset-4 cursor-pointer">Twitter -&gt;</a></li>
              <li><a href="#" className="hover:text-secondary hover:underline underline-offset-4 cursor-pointer">Contact -&gt;</a></li>
            </ul>
          </div>
        </aside>

        {/* Asset Grid */}
        <section className="w-full md:w-2/3 p-margin-page bg-surface-container-low">
          <div className="flex justify-between items-center mb-6 border-b border-primary pb-2">
            <h2 className="font-headline-md text-headline-md">Published Works</h2>
            <button className="font-label-bold text-label-bold uppercase hover:text-secondary cursor-pointer">View All</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-primary border border-primary">
            {assets.map((asset) => (
              <Link key={asset.id} to={`/asset/${asset.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <motion.div 
                  whileHover="hover"
                  className="bg-surface flex flex-col h-full cursor-pointer relative"
                >
                  <div className="aspect-video w-full overflow-hidden bg-surface-container border-b border-primary relative">
                    {asset.hasImage ? (
                      <motion.img 
                        variants={{ hover: { filter: "grayscale(0%)" } }}
                        initial={{ filter: "grayscale(100%)" }}
                        transition={{ duration: 0 }}
                        alt={asset.title} 
                        className="w-full h-full object-cover" 
                        src={asset.image} 
                      />
                    ) : (
                      asset.renderGraphic()
                    )}
                  </div>
                  <div className="p-4 flex justify-between items-end flex-grow bg-surface relative z-10">
                    <div>
                      <h3 className="font-label-bold text-label-bold uppercase mb-1 text-primary">{asset.title}</h3>
                      <p className="font-label-mono text-label-mono text-on-surface-variant">{asset.type}</p>
                    </div>
                    <span className="font-label-mono text-label-mono text-primary border border-primary px-2 py-1 bg-surface">
                      {asset.price}
                    </span>
                  </div>
                  
                  {/* Border Hover Effect */}
                  <motion.div 
                    variants={{ hover: { opacity: 1 } }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0 }}
                    className="absolute inset-0 border-2 border-secondary pointer-events-none z-20"
                  />
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
