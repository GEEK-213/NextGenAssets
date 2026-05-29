import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staggerContainer, staggerItem, slideInLeft, sectionReveal, viewportOnce } from '../lib/motion';

export default function Search() {
  const results = [
    {
      id: 1,
      title: 'CONCRETE MONOLITH 01',
      category: 'Architecture',
      price: '$150.00',
      format: '.OBJ',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgkv1p6-SIpzG1YfAViQ4t2NK1Kd6h0iLTeI_J_Wx6K-2LhnMTs9MNuQNJR5-FGMVocqCL_37jt05YhJjpvQaSgYRrHHQWBP35zu4d1rScfcjyXYuihp4KXjAZejLNcXY0wT3X7VWBicJQx3OcuKeQaCDixYWT84VB9lcbGu93rfTG4Fc5woE_LGPE8_9DTdZ487v4dZ6dUlSRjuwC2sjXZnUdtlTTGY_WIcKsG7fiMFF1cyO605LazmkDrdzzWfg2TzJeb_-McG1O',
      hasImage: true,
    },
    {
      id: 2,
      title: 'STEEL CHAIR V2',
      category: 'Furniture',
      price: '$120.00',
      format: '.OBJ',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClfKgUn8yyGOP7-lW1nK_f8ybf__FAB0MPXSpIHE9YwYTkTFgbbXKpIa6q0u3tHDvfUoajqfgOjWvxkVQacvGLrdjF9gOh-qHg7vP9jTLM5HLCaha4yQifD7jOCh0CZJUnwx19kAcbxgDOiy2RSXLVW_O3Bjt6YcpHSJFH3MZ168JNCJ1g38K3wSIYbRacsU-uaMptWH4hGCRmg8fl5L4vyaFKiIVQHgI0asn3GeN4zWIqndBwPKuwfjMEHrB-DXVXQ7Me49W5AmlR',
      hasImage: true,
    },
    {
      id: 3,
      title: 'INDUSTRIAL PIPING SET',
      category: 'Industrial',
      price: '$200.00',
      format: '.OBJ',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAfkbSitCP1vkzMH0Ye4iMctQSv5H39pPRi6_xwfetZhr1JABC6qF0U_prc30Z9jnz1k9xu7vqfxKGI7sFscwngPC2rnmNDCgvHJkm2ZgZ1h8cgG0vpkFpck__TF48NhM5dJwvcRRVavA_itrWPovAWr_ekMmAjQzONCUPmkvKjw-azfGweGLFx2lsf5Tp_NHhVKWBaeMtC-BEHWHSGuqoUuQCRMUEb6r-GqblGev9Ns7ztCgu6QXioxO5qkm6ByBt6rwJr_clvqe5',
      hasImage: true,
    },
    {
      id: 4,
      title: 'MODULAR FACADE 04',
      category: 'Architecture',
      price: '$180.00',
      format: '.OBJ',
      hasImage: false,
    },
  ];

  return (
    <div className="flex-1 flex flex-col md:flex-row w-full max-w-[1920px] mx-auto border-t border-l border-primary">
      {/* Sidebar Filters — slides in */}
      <motion.aside
        variants={slideInLeft}
        initial="hidden"
        animate="visible"
        className="w-full md:w-64 lg:w-80 border-r border-b border-primary flex flex-col"
      >
        <div className="p-container-padding border-b border-primary">
          <h1 className="font-headline-md text-headline-md font-black tracking-tighter uppercase">CATALOG</h1>
          <div className="mt-2 font-label-mono text-surface-tint uppercase flex items-center gap-2">
            <span>Search:</span>
            <span className="text-primary font-bold">"Brutalist"</span>
          </div>
        </div>

        {/* Active Filters */}
        <div className="p-container-padding border-b border-primary">
          <h3 className="font-label-bold text-label-bold uppercase mb-4">ACTIVE FILTERS</h3>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 border border-primary bg-secondary text-on-secondary font-label-mono text-label-mono">
              Price: $100+
              <button className="hover:text-surface-tint transition-none cursor-pointer text-lg leading-none">×</button>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 border border-primary bg-secondary text-on-secondary font-label-mono text-label-mono">
              Format: .OBJ
              <button className="hover:text-surface-tint transition-none cursor-pointer text-lg leading-none">×</button>
            </span>
          </div>
          <button className="mt-4 font-label-mono text-label-mono text-surface-tint hover:text-primary transition-none underline uppercase cursor-pointer">Clear All</button>
        </div>

        {/* Categories */}
        <div className="p-container-padding border-b border-primary">
          <h3 className="font-label-bold text-label-bold uppercase mb-4">CATEGORIES</h3>
          <ul className="space-y-2 font-label-mono text-label-mono uppercase">
            <li><label className="flex items-center gap-2 cursor-pointer hover:bg-surface-variant p-1 transition-none"><input type="checkbox" defaultChecked className="border-primary rounded-none text-primary focus:ring-0 accent-primary" /> Architecture (12)</label></li>
            <li><label className="flex items-center gap-2 cursor-pointer hover:bg-surface-variant p-1 transition-none"><input type="checkbox" className="border-primary rounded-none text-primary focus:ring-0 accent-primary" /> Furniture (4)</label></li>
            <li><label className="flex items-center gap-2 cursor-pointer hover:bg-surface-variant p-1 transition-none"><input type="checkbox" className="border-primary rounded-none text-primary focus:ring-0 accent-primary" /> Industrial (8)</label></li>
          </ul>
        </div>

        {/* Sort */}
        <div className="p-container-padding border-b border-primary h-full">
          <h3 className="font-label-bold text-label-bold uppercase mb-4">SORT BY</h3>
          <select className="w-full border-b border-primary bg-transparent font-label-mono text-label-mono uppercase outline-none focus:ring-0 focus:border-b-2 py-2 cursor-pointer appearance-none rounded-none">
            <option>RELEVANCE</option>
            <option>PRICE: HIGH TO LOW</option>
            <option>PRICE: LOW TO HIGH</option>
            <option>NEWEST</option>
          </select>
        </div>
      </motion.aside>

      {/* Main Results Grid */}
      <section className="flex-1 flex flex-col border-b border-primary">
        {/* Results Header */}
        <div className="p-container-padding border-b border-primary flex justify-between items-end border-r-0">
          <div>
            <h2 className="font-headline-xl text-headline-xl font-bold tracking-tighter uppercase">24 RESULTS</h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button className="p-2 border border-primary bg-primary text-on-primary transition-none cursor-pointer" title="Grid View">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            </button>
            <button className="p-2 border border-primary text-primary hover:bg-surface-variant transition-none cursor-pointer" title="List View">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            </button>
          </div>
        </div>

        {/* Grid Items — staggered */}
        <motion.div
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full"
        >
          {results.map((item) => (
            <motion.div key={item.id} variants={staggerItem}>
            <Link to={`/asset/${item.title.toLowerCase().replace(/\s+/g, '-')}`} className="flex flex-col border-r border-b border-primary bg-surface cursor-pointer">
              <motion.article 
                whileHover="hover"
                className="flex flex-col h-full"
              >
                <div className="aspect-square border-b border-primary relative overflow-hidden bg-surface-variant flex items-center justify-center">
                  {item.hasImage ? (
                    <motion.img 
                      variants={{ hover: { opacity: 1, mixBlendMode: "normal" } }}
                      initial={{ opacity: 0.9, mixBlendMode: "luminosity" }}
                      transition={{ duration: 0 }}
                      alt={item.title} 
                      className="w-full h-full object-cover" 
                      src={item.image} 
                    />
                  ) : (
                    <span className="text-[64px] text-surface-tint opacity-50 font-black">?</span>
                  )}
                  <div className="absolute top-2 right-2 bg-primary text-on-primary font-label-mono text-label-mono px-2 py-1 border border-primary uppercase">
                    {item.format}
                  </div>
                </div>
                <motion.div 
                  variants={{ hover: { backgroundColor: "var(--color-surface-container-high)" } }}
                  transition={{ duration: 0 }}
                  className="p-4 flex flex-col flex-1 justify-between"
                >
                  <div>
                    <h3 className="font-body-md text-body-md font-bold uppercase truncate">{item.title}</h3>
                    <p className="font-label-mono text-label-mono text-surface-tint uppercase mt-1">{item.category}</p>
                  </div>
                  <div className="mt-4 flex justify-between items-center border-t border-primary pt-2">
                    <span className="font-label-mono text-label-mono font-bold">{item.price}</span>
                    <span className="font-label-mono text-label-mono text-secondary hover:text-primary transition-none uppercase underline">Details</span>
                  </div>
                </motion.div>
              </motion.article>
            </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Pagination */}
        <div className="p-container-padding flex justify-between items-center border-t border-primary mt-auto">
          <button className="px-4 py-2 border border-primary bg-surface font-label-mono text-label-mono hover:bg-surface-variant transition-none uppercase flex items-center gap-2 cursor-pointer disabled:opacity-50" disabled>
            PREV
          </button>
          <div className="font-label-mono text-label-mono flex gap-2">
            <span className="w-8 h-8 flex items-center justify-center border border-primary bg-primary text-on-primary">1</span>
            <span className="w-8 h-8 flex items-center justify-center border border-primary bg-surface hover:bg-secondary hover:text-on-secondary transition-none cursor-pointer">2</span>
            <span className="w-8 h-8 flex items-center justify-center">...</span>
            <span className="w-8 h-8 flex items-center justify-center border border-primary bg-surface hover:bg-secondary hover:text-on-secondary transition-none cursor-pointer">6</span>
          </div>
          <button className="px-4 py-2 border border-primary bg-surface font-label-mono text-label-mono hover:bg-surface-variant transition-none uppercase flex items-center gap-2 cursor-pointer">
            NEXT
          </button>
        </div>
      </section>
    </div>
  );
}
