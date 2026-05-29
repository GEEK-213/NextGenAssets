import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { staggerContainer, staggerItem, slideInLeft, slideInRight, scaleIn, viewportOnce } from '../lib/motion';

export default function Dashboard() {
  const assets = [
    {
      id: 1,
      title: 'Obsidian Shards Pack',
      subtitle: '3D MODELS • 24 ITEMS',
      version: 'V 2.1',
      status: 'LATEST',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC63_zpc1qmLfXww1YyTZ0Qer5ShhriQbq-T3MCT4ExL54A5LS5Qr3NnG61px65-y6d2_NRD3P_XJEo_yNoL8DpUSj7Rja-SVix5roajUUL1NDp65iQJAPjpeEhzE5NISglp_fJRRSMSSkIqwG1deNV39NyRM7yvpLkVYSZS-HApjQWUq528o7N05zIkAQdozfAyVCoQKi1qDjcTzYfZjMMfwLObxm51Cp9aP2qPVKaIEMTIwqUgJcapIA3fNIyiI1BtRsF0WiDIFD',
      updateAvailable: false,
    },
    {
      id: 2,
      title: 'Brutalist UI Core',
      subtitle: 'FIGMA UI KIT • 120 COMPONENTS',
      version: 'V 1.0',
      status: 'UPDATE AVAIL',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsyWEdeNcvQ6PinSrVqYDc3LWNj8VAXp1xfyOA1h2v9cxQpjRd8cIl2_HPwFVKK7ErxXWXL3uTZNWlREYoBuiYeh9ht6dQVPm9YlsIIds_byxK-Zwy77JjZewxkb1PsilWp8C9Y5pe1ZZddQ-6En_10TFSvj65VQGxZDTIHQVvHnT9EL1gNWDAbogeplFgJjTN2cqguuiiricgot6k9Mpcmy3fxatD68thDlLcjVo_yokUXkn0Z-udESPcjdsSUKtDe_JH8en5e323',
      updateAvailable: true,
    },
    {
      id: 3,
      title: 'Grid Topology Textures',
      subtitle: 'TEXTURES • 4K RES',
      version: 'V 4.5',
      status: 'LATEST',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTb0e-OMHcCXXkK9Rl0K49gFQetkPuahuSGGLpVu1hK_8DUMhUH41X8IwDpnlZGB3S0GOeb_Z_xZ9d-yCJrtdQ2Nlbqm_8_jyh7b_fAqjEp5O-Zj1cXylEQVN2QbVtkSfG4nRFbPd-LdYgp61QSEaWKlfyXQdP9Jn45z1D3aD9zNlfmFzAi8mmjy0iNm4ytI5zTevPUJQpHxFnhwJ6ZQ96FMNZ648yUPak-ob11ZjxA69U6QwULyXLF2aUq6qGTZHnytPoqevEJgJK',
      updateAvailable: false,
    }
  ];

  const activityLog = [
    {
      id: 1,
      action: 'Brutalist UI Core downloaded',
      detail: 'LICENSE: STANDARD • WORKSTATION 1',
      time: 'TODAY, 14:32',
      icon: 'download'
    },
    {
      id: 2,
      action: 'Obsidian Shards Pack purchased',
      detail: 'ORDER #NX-8821 • $45.00',
      time: 'YESTERDAY, 09:15',
      icon: 'shopping_cart'
    },
    {
      id: 3,
      action: 'Grid Topology Textures updated',
      detail: 'VERSION 4.5 APPLIED AUTOMATICALLY',
      time: 'OCT 24, 11:00',
      icon: 'autorenew'
    }
  ];

  return (
    <div className="flex flex-col md:flex-row w-full bg-surface min-h-[calc(100vh-160px)]">
      {/* SideNavBar — slides in from left */}
      <motion.aside
        variants={slideInLeft}
        initial="hidden"
        animate="visible"
        className="hidden md:flex flex-col w-64 border-r border-primary bg-surface shrink-0 z-40"
      >
        {/* Header */}
        <div className="p-container-padding border-b border-primary">
          <div className="flex items-center gap-4">
            <img alt="ARCHITECT Avatar" className="w-12 h-12 rounded-none border border-primary object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAF8reDS2C-IXq8EFZ12NQ6B4ZU9kvbiojwv9uNBsR5dm2VanaO5_TpW6HWh5LhYT4QvohL8h3thcQiJWF9e5nReLJYYio9bRa2ApnAEU9CZZTyOJSNGw54ta_BB6bnsmpjzslslauMVq0CR0OaddI-6z7SjigY3yTMp8M7D9DllMukqR6QJvNzXA9CHmVsJ_wSqbEpwG5HoDxLxYPgp4QZDqVPgvtEsMyF7lB0JQJ2cGPV98XVqYzlM19jZEOuCbjsh_vRxKU00cHe" />
            <div>
              <div className="font-label-bold text-label-bold text-primary uppercase">ARCHITECT</div>
              <div className="font-label-mono text-label-mono text-outline uppercase text-[var(--color-on-surface-variant)]">Verified Creator</div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 flex flex-col pt-4">
          <Link to="/dashboard" className="bg-secondary text-on-secondary p-4 flex items-center gap-4 border-y border-primary mt-[-1px] cursor-pointer">
            <span className="material-symbols-outlined">grid_view</span>
            <span className="font-label-bold text-label-bold uppercase">Dashboard</span>
          </Link>
          <Link to="/catalog" className="text-primary p-4 flex items-center gap-4 hover:bg-[var(--color-surface-container)] border-b border-primary transition-none cursor-pointer">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-bold text-label-bold uppercase">Assets</span>
          </Link>
          <Link to="/dashboard" className="text-primary p-4 flex items-center gap-4 hover:bg-[var(--color-surface-container)] border-b border-primary transition-none cursor-pointer">
            <span className="material-symbols-outlined">monitoring</span>
            <span className="font-label-bold text-label-bold uppercase">Analytics</span>
          </Link>
          <Link to="/catalog" className="text-primary p-4 flex items-center gap-4 hover:bg-[var(--color-surface-container)] border-b border-primary transition-none cursor-pointer">
            <span className="material-symbols-outlined">collections_bookmark</span>
            <span className="font-label-bold text-label-bold uppercase">Library</span>
          </Link>
          <Link to="/dashboard" className="text-primary p-4 flex items-center gap-4 hover:bg-[var(--color-surface-container)] border-b border-primary transition-none cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-bold text-label-bold uppercase">Settings</span>
          </Link>
        </nav>

        {/* CTA & Footer */}
        <div className="p-4 border-t border-primary">
          <button className="w-full bg-primary text-on-primary font-label-bold text-label-bold uppercase py-3 border border-primary hover:bg-secondary hover:text-on-secondary transition-none mb-4 cursor-pointer">
            New Release
          </button>
          <div className="flex flex-col gap-2">
            <Link to="/support" className="text-[var(--color-on-surface-variant)] hover:text-primary font-label-mono text-label-mono flex items-center gap-2 cursor-pointer uppercase">
              <span className="material-symbols-outlined text-[16px]">help</span> Help
            </Link>
            <Link to="/" className="text-[var(--color-on-surface-variant)] hover:text-primary font-label-mono text-label-mono flex items-center gap-2 cursor-pointer uppercase">
              <span className="material-symbols-outlined text-[16px]">logout</span> Logout
            </Link>
          </div>
        </div>
      </motion.aside>

      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col min-w-0 bg-surface border-r border-primary">
        {/* Top App Bar (Desktop Contextual Header) */}
        <div className="hidden md:flex justify-between items-center w-full px-margin-page py-6 border-b border-primary bg-surface z-30">
          <h1 className="font-headline-xl text-headline-xl text-primary font-bold uppercase tracking-tight">System Dashboard</h1>
          <div className="flex items-center gap-6">
            <div className="relative">
              <input className="bg-transparent border-0 border-b border-primary rounded-none px-0 py-2 font-label-mono text-label-mono text-primary placeholder:text-[var(--color-on-surface-variant)] focus:ring-0 focus:border-b-2 focus:border-secondary w-64 outline-none" placeholder="SEARCH ASSETS..." type="text" />
              <span className="material-symbols-outlined absolute right-0 top-2 text-primary pointer-events-none">search</span>
            </div>
            <button className="bg-surface text-primary border border-primary font-label-bold text-label-bold uppercase px-6 py-2 hover:bg-secondary hover:text-on-secondary hover:border-secondary transition-none flex items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined">upload</span> Upload
            </button>
          </div>
        </div>

        {/* Dashboard Content Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 bg-surface">
          {/* Left Column: My Assets Grid (Spans 8 cols) */}
          <div className="lg:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-primary">
            {/* Section Header */}
            <div className="p-4 border-b border-primary bg-surface flex justify-between items-center">
              <h2 className="font-headline-md text-headline-md font-bold text-primary uppercase">My Assets</h2>
              <div className="flex gap-2">
                <button className="border border-black px-4 py-2 uppercase text-xs font-bold hover:bg-black hover:text-white transition-colors cursor-pointer">FILTER</button>
                <button className="border border-black px-4 py-2 uppercase text-xs font-bold hover:bg-black hover:text-white transition-colors cursor-pointer">SORT</button>
              </div>
            </div>

            {/* Asset Grid — staggered entrance */}
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-0"
            >
              {assets.map((asset) => (
                <motion.div 
                  key={asset.id}
                  variants={staggerItem}
                  whileHover="hover"
                  className={`border-b sm:border-r border-primary p-4 flex flex-col group relative ${asset.updateAvailable ? 'bg-[var(--color-surface-container-low)]' : 'bg-surface'}`}
                >
                  <div className="aspect-square bg-[var(--color-surface-container)] border border-primary mb-4 relative overflow-hidden">
                    <motion.img 
                      variants={{ hover: { filter: "grayscale(0%)" } }}
                      initial={{ filter: "grayscale(100%)" }}
                      transition={{ duration: 0 }}
                      alt={asset.title} 
                      className="w-full h-full object-cover" 
                      src={asset.image} 
                    />
                    <div className={`absolute top-2 left-2 font-label-mono text-label-mono px-2 py-0.5 uppercase border border-primary ${asset.updateAvailable ? 'bg-secondary text-on-secondary' : 'bg-primary text-on-primary'}`}>
                      {asset.version}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-body-lg text-body-lg font-bold text-primary truncate">{asset.title}</h3>
                    <p className="font-label-mono text-label-mono text-[var(--color-on-surface-variant)] mt-1">{asset.subtitle}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-primary flex justify-between items-center">
                    <span className={`font-label-mono text-label-mono flex items-center gap-1 ${asset.updateAvailable ? 'bg-primary text-on-primary px-2' : 'text-secondary'}`}>
                      {asset.updateAvailable ? (
                        <><span className="material-symbols-outlined text-[14px]">update</span> UPDATE AVAIL</>
                      ) : (
                        <><span className="material-symbols-outlined text-[14px]">check_circle</span> LATEST</>
                      )}
                    </span>
                    <button className="material-symbols-outlined border border-black w-8 h-8 flex items-center justify-center text-base hover:bg-black hover:text-white transition-colors cursor-pointer">download</button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Activity Log & Quick Stats (Spans 4 cols) */}
          <div className="lg:col-span-4 flex flex-col bg-surface">
            {/* Quick Stats — scale in */}
            <motion.div
              variants={staggerContainer(0.1)}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 border-b border-primary"
            >
              <motion.div variants={scaleIn} className="p-6 border-r border-primary">
                <div className="font-label-mono text-label-mono text-[var(--color-on-surface-variant)] uppercase mb-2">Total Assets</div>
                <div className="font-headline-xl text-headline-xl font-black text-primary">14</div>
              </motion.div>
              <motion.div variants={scaleIn} className="p-6">
                <div className="font-label-mono text-label-mono text-[var(--color-on-surface-variant)] uppercase mb-2">Active Licenses</div>
                <div className="font-headline-xl text-headline-xl font-black text-primary">12</div>
              </motion.div>
            </motion.div>

            {/* Recent Activity Section */}
            <div className="flex-1 flex flex-col">
              <div className="p-4 border-b border-primary bg-surface flex justify-between items-center">
                <h2 className="font-headline-md text-headline-md font-bold text-primary uppercase">Activity Log</h2>
              </div>
              <motion.div
                variants={staggerContainer(0.08)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex-1 overflow-y-auto"
              >
                {activityLog.map((log) => (
                  <motion.div key={log.id} variants={staggerItem} className="p-4 border-b border-primary hover:bg-[var(--color-surface-container-high)] transition-none flex gap-4 items-start cursor-pointer">
                    <div className="w-8 h-8 border border-primary flex items-center justify-center bg-surface shrink-0">
                      <span className="material-symbols-outlined text-[16px] text-primary">{log.icon}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-body-md text-body-md font-bold text-primary">{log.action}</div>
                      <div className="font-label-mono text-label-mono text-[var(--color-on-surface-variant)] mt-1">{log.detail}</div>
                      <div className="font-label-mono text-label-mono text-primary mt-2">{log.time}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
