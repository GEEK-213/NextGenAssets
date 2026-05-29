import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import useSWR from 'swr';
import { fetcher } from '../lib/fetcher';
import SkeletonCard from '../components/SkeletonCard';
import { shutterVariants, shutterTransition, staggerContainer, staggerItem, slideInLeft, sectionReveal, viewportOnce } from '../lib/motion';

export default function Catalog() {
  const { data: assets, error, isLoading } = useSWR('/prompts', fetcher);

  return (
    <div className="flex-grow flex flex-col w-full">
      {/* Mass Header — shutter reveal */}
      <div className="w-full brutal-border-b bg-surface-container-low px-margin-page py-12 md:py-24 flex items-end overflow-hidden">
        <motion.h1
          variants={shutterVariants}
          initial="hidden"
          animate="visible"
          transition={shutterTransition}
          className="font-display-2xl text-display-2xl md:text-[160px] md:leading-[140px] uppercase tracking-tighter w-full"
        >
          CATALOG
        </motion.h1>
      </div>

      <div className="flex flex-col md:flex-row w-full flex-grow">
        {/* Sidebar — slides in from left */}
        <motion.aside
          variants={slideInLeft}
          initial="hidden"
          animate="visible"
          className="w-full md:w-64 flex-shrink-0 brutal-border-r bg-background hidden md:block"
        >
          <div className="p-container-padding brutal-border-b">
            <h2 className="font-label-bold text-label-bold uppercase mb-4">CATEGORIES</h2>
            <ul className="flex flex-col gap-2 font-body-md text-body-md">
              <li><Link to="/catalog" className="block py-1 hover:text-[var(--color-secondary)] hover:underline decoration-1 underline-offset-4 cursor-pointer">3D Models</Link></li>
              <li><Link to="/catalog" className="block py-1 hover:text-[var(--color-secondary)] hover:underline decoration-1 underline-offset-4 cursor-pointer">UI Kits</Link></li>
              <li><Link to="/catalog" className="block py-1 hover:text-[var(--color-secondary)] hover:underline decoration-1 underline-offset-4 cursor-pointer">Dev Assets</Link></li>
              <li><Link to="/catalog" className="block py-1 hover:text-[var(--color-secondary)] hover:underline decoration-1 underline-offset-4 cursor-pointer">Textures</Link></li>
            </ul>
          </div>
          
          <div className="p-container-padding brutal-border-b">
            <h2 className="font-label-bold text-label-bold uppercase mb-4">FILTERS</h2>
            <div className="mb-6">
              <label className="block font-label-bold text-label-bold uppercase mb-2">PRICE</label>
              <select className="w-full brutal-border rounded-none bg-background p-2 font-label-mono text-label-mono focus:outline-none">
                <option>All Prices</option>
                <option>Free</option>
                <option>Premium</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block font-label-bold text-label-bold uppercase mb-2">FORMAT</label>
              <select className="w-full brutal-border rounded-none bg-background p-2 font-label-mono text-label-mono focus:outline-none">
                <option>All Formats</option>
                <option>.OBJ</option>
                <option>.FBX</option>
                <option>.FIG</option>
              </select>
            </div>
            <div>
              <label className="block font-label-bold text-label-bold uppercase mb-2">LICENSE</label>
              <select className="w-full brutal-border rounded-none bg-background p-2 font-label-mono text-label-mono focus:outline-none">
                <option>Any License</option>
                <option>Personal</option>
                <option>Commercial</option>
              </select>
            </div>
          </div>
        </motion.aside>

        {/* Catalog Grid Area */}
        <section className="flex-grow flex flex-col">
          {/* Toolbar */}
          <div className="w-full brutal-border-b bg-surface-container-high px-margin-page py-4 flex justify-between items-center">
            <div className="font-label-mono text-label-mono">
              SHOWING 1-12 OF 248 ASSETS
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-bold text-label-bold uppercase">SORT BY:</span>
              <select className="brutal-border rounded-none bg-background px-4 py-2 font-label-mono text-label-mono appearance-none pr-8 relative focus:outline-none cursor-pointer">
                <option>LATEST</option>
                <option>POPULAR</option>
                <option>PRICE: LOW TO HIGH</option>
                <option>PRICE: HIGH TO LOW</option>
              </select>
            </div>
          </div>

          {/* Grid — staggered entrance */}
          {error ? (
            <div className="p-container-padding">
              <div className="text-rose-500 border border-rose-500 p-4 uppercase font-label-mono text-label-mono bg-surface">
                CRITICAL ERROR: FAILED TO FETCH ASSETS CATALOG. 
                {error.response?.data?.message ? ` [${error.response.data.message}]` : ''}
              </div>
            </div>
          ) : (
            <motion.div
              variants={staggerContainer(0.06)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr bg-primary gap-[1px] p-[1px]"
            >
              {isLoading ? (
                <>
                  <SkeletonCard key="skeleton-1" />
                  <SkeletonCard key="skeleton-2" />
                  <SkeletonCard key="skeleton-3" />
                  <SkeletonCard key="skeleton-4" />
                  <SkeletonCard key="skeleton-5" />
                  <SkeletonCard key="skeleton-6" />
                </>
              ) : (
                assets?.map((asset) => (
                  <motion.div key={asset.id} variants={staggerItem}>
                    <Link to={`/asset/${asset.id}`} className="bg-background flex flex-col h-full cursor-pointer">
                      <motion.article 
                        whileHover="hover"
                        className="flex flex-col h-full"
                      >
                        <div className="w-full aspect-video relative brutal-border-b overflow-hidden bg-surface-dim">
                          <motion.img 
                            variants={{ hover: { filter: "grayscale(0%) contrast(100%)", mixBlendMode: "normal" } }}
                            initial={{ filter: "grayscale(100%) contrast(125%)", mixBlendMode: "multiply" }}
                            transition={{ duration: 0 }}
                            alt={asset.title} 
                            className="w-full h-full object-cover" 
                            src={asset.image || asset.imageUrl || "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop"} 
                          />
                        </div>
                        
                        <motion.div 
                          variants={{ hover: { backgroundColor: "var(--color-surface-container-highest)" } }}
                          transition={{ duration: 0 }}
                          className="p-container-padding flex flex-col flex-grow justify-between gap-4"
                        >
                          <div>
                            <motion.h3 
                              variants={{ hover: { color: "var(--color-secondary)" } }}
                              transition={{ duration: 0 }}
                              className="font-headline-md text-headline-md font-bold uppercase leading-tight mb-2"
                            >
                              {asset.title}
                            </motion.h3>
                            <p className="font-label-mono text-label-mono text-on-surface-variant">
                              {asset.category || asset.type || 'ASSET'}
                            </p>
                          </div>
                          <div className="flex justify-between items-end border-t border-primary pt-4 mt-auto">
                            <span className="font-label-bold text-label-bold uppercase">
                              {asset.badge || (asset.price === 0 || asset.price === '$0' ? 'FREE' : 'PREMIUM')}
                            </span>
                            <span className="font-label-mono text-label-mono text-xl">
                              {asset.price !== undefined ? (typeof asset.price === 'number' ? `$${asset.price}` : asset.price) : ''}
                            </span>
                          </div>
                        </motion.div>
                      </motion.article>
                    </Link>
                  </motion.div>
                ))
              )}
            </motion.div>
          )}

          {/* Pagination */}
          <div className="w-full bg-surface-container-low p-container-padding flex justify-center items-center gap-4 border-t border-primary mt-auto">
            <button className="brutal-border rounded-none bg-background px-4 py-2 font-label-bold text-label-bold uppercase hover:bg-secondary hover:text-on-secondary transition-none cursor-pointer">PREV</button>
            <div className="flex gap-2 font-label-mono text-label-mono">
              <span className="brutal-border bg-secondary text-on-secondary w-8 h-8 flex items-center justify-center cursor-pointer">1</span>
              <span className="brutal-border bg-background hover:bg-surface-variant w-8 h-8 flex items-center justify-center cursor-pointer">2</span>
              <span className="brutal-border bg-background hover:bg-surface-variant w-8 h-8 flex items-center justify-center cursor-pointer">3</span>
              <span>...</span>
              <span className="brutal-border bg-background hover:bg-surface-variant w-8 h-8 flex items-center justify-center cursor-pointer">21</span>
            </div>
            <button className="brutal-border rounded-none bg-background px-4 py-2 font-label-bold text-label-bold uppercase hover:bg-secondary hover:text-on-secondary transition-none cursor-pointer">NEXT</button>
          </div>
        </section>
      </div>
    </div>
  );
}
