import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import useSWR from 'swr';
import api from '../lib/axios';
import useAuthStore from '../store/useAuthStore';
import { motion } from 'framer-motion';
import { fetcher } from '../lib/fetcher';
import {
  shutterVariants,
  shutterTransition,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

export default function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: asset, error, isLoading } = useSWR(`/prompts/${id}`, fetcher);
  
  const { user, token } = useAuthStore();
  const isAuthenticated = !!token;

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleAccess = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setIsDownloading(true);
    setDownloadSuccess(false);

    try {
      // Trigger secure Axios request to backend
      const res = await api.post(`/prompts/download/${id}`);
      
      // Assume success if no error is thrown
      // Optionally handle the downloaded data here (e.g., trigger file download)
      setDownloadSuccess(true);
    } catch (err) {
      console.error('Download failed:', err);
      // Optional: Handle error state (e.g., show error toast)
    } finally {
      setIsDownloading(false);
    }
  };

  if (error) {
    return (
      <div className="flex-grow p-margin-page bg-surface flex items-center justify-center">
        <div className="text-rose-500 border border-rose-500 p-4 uppercase font-label-mono text-label-mono bg-surface">
          CRITICAL ERROR: FAILED TO FETCH ASSET DETAILS.
          {error.response?.data?.message ? ` [${error.response.data.message}]` : ''}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex-grow w-full max-w-[1920px] mx-auto border-x border-primary flex flex-col md:flex-row">
        {/* Skeleton Left Column (70%) */}
        <div className="w-full md:w-[70%] border-b md:border-b-0 md:border-r border-primary flex flex-col">
          <div className="w-full aspect-video border-b border-primary bg-[#111111] animate-pulse"></div>
          <div className="p-margin-page flex flex-col gap-6">
            <div className="h-16 w-3/4 bg-[#111111] animate-pulse border border-primary/10"></div>
            <div className="h-40 w-full bg-[#111111] animate-pulse border border-primary/10"></div>
          </div>
        </div>
        {/* Skeleton Right Column (30%) */}
        <div className="w-full md:w-[30%] p-margin-page">
          <div className="h-32 w-full bg-[#111111] animate-pulse border border-primary/10 mb-8"></div>
          <div className="h-16 w-full bg-[#111111] animate-pulse border border-primary/10"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow w-full max-w-[1920px] mx-auto border-x border-primary flex flex-col md:flex-row items-start relative">
      
      {/* ── LEFT COLUMN (70%) ── */}
      <div className="w-full md:w-[70%] border-b md:border-b-0 md:border-r border-primary flex flex-col">
        {/* Massive Hero Image */}
        <div className="w-full aspect-video border-b border-primary relative bg-surface-dim overflow-hidden">
          <motion.img
            initial={{ opacity: 0.8, filter: 'grayscale(100%) contrast(125%)', mixBlendMode: 'multiply' }}
            whileHover={{ opacity: 1, filter: 'grayscale(0%) contrast(100%)', mixBlendMode: 'normal' }}
            transition={{ duration: 0 }}
            alt={asset?.title || 'Asset Image'}
            className="w-full h-full object-cover"
            src={asset?.image || asset?.imageUrl || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1600&auto=format&fit=crop'}
          />
        </div>

        {/* Details & Specs Section */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          animate="visible"
          className="p-margin-page flex flex-col gap-12"
        >
          {/* Title Area */}
          <div>
            <motion.div variants={staggerItem} className="font-label-mono text-label-mono mb-4 text-surface-tint tracking-widest uppercase">
              {asset?.category || asset?.type || 'ASSET // DIGITAL'}
            </motion.div>
            <div className="overflow-hidden">
              <motion.h1
                variants={shutterVariants}
                initial="hidden"
                animate="visible"
                transition={shutterTransition}
                className="font-display-lg text-display-lg md:font-display-2xl md:text-display-2xl font-black uppercase tracking-tighter leading-none break-words text-primary"
              >
                {asset?.title}
              </motion.h1>
            </div>
          </div>

          {/* Terminal Readout Description */}
          <motion.div variants={staggerItem} className="font-label-mono text-label-mono text-primary bg-surface-container-low p-6 border border-primary leading-relaxed uppercase max-w-4xl">
            {asset?.description || 'NO DESCRIPTION PROVIDED BY THE ARCHITECT. PROCEED WITH CAUTION. INITIALIZING RAW ASSET DATA...'}
          </motion.div>

          {/* Technical Specs Array */}
          <motion.div variants={staggerItem}>
            <h2 className="font-headline-md text-headline-md font-bold uppercase mb-6 border-b border-primary pb-2">TECHNICAL_SPECS</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-8 gap-x-4">
              <div className="flex flex-col">
                <span className="font-label-mono text-label-mono text-surface-tint mb-1 uppercase">FORMAT</span>
                <span className="font-label-bold text-label-bold uppercase text-primary">{asset?.format || '.OBJ, .FBX'}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-mono text-label-mono text-surface-tint mb-1 uppercase">RESOLUTION</span>
                <span className="font-label-bold text-label-bold uppercase text-primary">{asset?.resolution || '8K PBR'}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-mono text-label-mono text-surface-tint mb-1 uppercase">LICENSE</span>
                <span className="font-label-bold text-label-bold uppercase text-primary">STANDARD COMMERCIAL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-mono text-label-mono text-surface-tint mb-1 uppercase">SIZE</span>
                <span className="font-label-bold text-label-bold uppercase text-primary">{asset?.size || '1.2 GB'}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-mono text-label-mono text-surface-tint mb-1 uppercase">VERSION</span>
                <span className="font-label-bold text-label-bold uppercase text-primary">{asset?.version || 'V1.0.0'}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── RIGHT COLUMN (30%) STICKY ── */}
      <div className="w-full md:w-[30%] bg-surface border-t md:border-t-0 border-primary md:sticky top-[80px] h-fit z-10">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="visible"
          className="p-margin-page flex flex-col gap-8"
        >
          {/* Price Block */}
          <motion.div variants={staggerItem} className="border-b border-primary pb-8">
            <div className="font-label-mono text-label-mono uppercase text-surface-tint mb-2">LICENSE FEE</div>
            <div className="font-display-lg text-display-lg font-black tracking-tighter text-primary">
              {asset?.price === 0 || asset?.price === '$0' ? 'FREE' : (typeof asset?.price === 'number' ? `$${asset.price}` : asset?.price || '$0')}
            </div>
          </motion.div>

          {/* License Info */}
          <motion.div variants={staggerItem} className="font-label-mono text-label-mono text-primary flex flex-col gap-2 border border-primary p-4 bg-surface-container-low">
            <div className="uppercase font-bold border-b border-primary pb-2">COMMERCIAL_LICENSE</div>
            <ul className="list-square ml-4 space-y-1 mt-2">
              <li>UNLIMITED PROJECTS</li>
              <li>LIFETIME ACCESS</li>
              <li>NO ATTRIBUTION</li>
            </ul>
          </motion.div>

          {/* Massive CTA */}
          <motion.div variants={staggerItem}>
            <motion.button
              onClick={handleAccess}
              disabled={isDownloading || downloadSuccess}
              whileHover={
                !(isDownloading || downloadSuccess)
                  ? {
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-primary)',
                    }
                  : {}
              }
              transition={{ duration: 0 }}
              className={`w-full font-headline-md text-headline-md py-6 px-4 border uppercase tracking-widest flex justify-between items-center transition-none ${
                downloadSuccess
                  ? 'bg-surface border-emerald-400 text-emerald-400 cursor-default'
                  : isDownloading
                  ? 'bg-surface-container-high border-primary text-surface-tint cursor-not-allowed'
                  : 'bg-primary border-primary text-on-primary cursor-pointer'
              }`}
            >
              <span>
                {downloadSuccess
                  ? 'ASSET UNLOCKED'
                  : isDownloading
                  ? 'INITIATING SECURE TRANSFER...'
                  : 'ACCESS ASSET'}
              </span>
              {!downloadSuccess && !isDownloading && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              )}
              {isDownloading && (
                <span className="inline-block w-6 h-6 border-2 border-surface-tint border-t-transparent animate-spin" />
              )}
              {downloadSuccess && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
}
