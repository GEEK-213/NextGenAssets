import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * MasonryGrid — Asset showcase grid on the Home page.
 *
 * Hover animation physics:
 *   - motion.article wraps each card.
 *   - On hover: scale 1.02 + background inverts to black + text inverts to white.
 *   - transition.duration = 0 → instant snap, no interpolation. Brutalist.
 *   - No tilt, no rotation, no 3D perspective. Pure 2D scale + color inversion.
 *
 * Navigation: Each card links to /asset/:id
 */
export default function MasonryGrid() {
  const assets = [
    {
      id: 'arch-viz-01',
      title: 'Arch_Viz_01.obj',
      price: '$45',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5--_3K-_XPW0y2pJDYeDgpVAFX4cYGtCC931NiysikNbacOh9kZHwyAfoyWsoyNSoZbwzkyP-f7if0UhW7_XTBKWAUPZiw0y_Hw8WdmKDgUdaHtWeympeadAzHB0cEN1soePbloi7rygGUB6vmswIJ3Iju06Up0cWPp7dnRvFW8gE5nwXBptaNzfcCfNKDaqk0spfNcs2NePiND0hd7HgD3gU8K-yB5I5oraofqKYu3caonFSowqR-qX7EEQfIzJQLAvPFGe5rRBr',
      colSpan: '',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'terminal-ui-kit',
      title: 'Terminal_UI_Kit.fig',
      price: '$120',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASAa6f9RPG3Hlw-quoQFUzE94cUEQNYuikoWjsLix5RXS_oyeEZShj6kdI4KnxctS2dAiiqNvOvivPXsnQtghYRPU6IHzIRhNmeCD7-ZSizwDVnfaFQ4IW8FY_xH7wVOillIxTP0sK5zplxp6hgqrgfds740yx6Ut16oskhQGYWcEUq6Ie4Rax1s8jfmt2L1SZ1YekRnKqAjpSODMmQV4qIjNVTOTx4M2tny_zu80dVDh_QBNGAhLjWuUUlQmpY4V7YPt8idFsHwKd',
      colSpan: '',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'wireframe-mesh',
      title: 'Wireframe_Mesh.blend',
      price: '$FREE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrCPC5_iHjsv4AIlnEdivhxVCD2DkkQAXcXfw3eZ8R4I_MeQNL7xLvm7TKnJYoGTgBz02urRmXYKnGgZPyYVV8Im_Hs45A2wLDg-6gXveoIcg291PUvoMGAONlzpJ5B5BSIO5zztVduGEZ2lWngryi7bXKNXI6XQ-S8CWeqN59epbFQX6IO_I_C1AkCtT6VQd2_9ttnF1A8whTuufmDyTxhLQVj7KHaatQig4LU62pRdmI9H3jOXQKVzprsDyooVrhF7Ba1hPPRjNu',
      colSpan: 'md:col-span-2 lg:col-span-1',
      aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full lg:aspect-[4/3]',
    },
    {
      id: 'grid-system-v2',
      title: 'Grid_System_V2.fig',
      price: '$85',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwvAcoKBrZ-D1TGNyFx_b0nvBFXo2LQmw1rkoqNMRgG4s0LVlulzj5FzOVszfirLBSxnqqBWg2lozxXKKEH4KkQq-iPE5V-vb-rrMc1qoDf0ibjCq50eYpBWuB5kPPEYwuXHx9zDSH-7TN8HXMYiDuz7A9quQ-VmFZ4D5aPeEv0DR9EOBl21LA6WcZdhMQV4s30mnoROayv7puvYewfsCQwOB-nlh99iRNzbTHgk_3SoLo2TtTcmqic98doOhZnFba4iZ83m-oPN8e',
      colSpan: 'lg:col-span-2',
      aspectClass: 'aspect-video lg:aspect-[2/1]',
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full bg-primary gap-px border-b border-primary">
      {assets.map((asset) => (
        /* ── Link wrapper: navigates to /asset/:id ── */
        <Link key={asset.id} to={`/asset/${asset.id}`} className={`${asset.colSpan}`}>
          {/* ── motion.article: brutalist hover = scale(1.02) + color inversion ── */}
          <motion.article
            whileHover="hover"
            className="bg-surface flex flex-col relative cursor-pointer h-full"
          >
            {/* ── Image container: fixed aspect ratio + object-cover ── */}
            <div className={`w-full ${asset.aspectClass} bg-surface-container-highest relative overflow-hidden border-b border-primary`}>
              <motion.img
                variants={{
                  hover: { filter: "grayscale(0%)", opacity: 1 } // Hover: restore color
                }}
                initial={{ filter: "grayscale(100%)", opacity: 0.9 }} // Default: desaturated
                transition={{ duration: 0 }} // Instant switch — no tweening
                alt={asset.title}
                className="w-full h-full object-cover" // object-cover prevents distortion
                src={asset.image}
              />
            </div>

            {/* ── Info bar: inverts bg to black + text to white on hover ── */}
            <motion.div
              variants={{
                /* Hover state: black bg, white text — instant color inversion */
                hover: { backgroundColor: "var(--color-primary)", color: "var(--color-surface)", scale: 1.02 }
              }}
              transition={{ duration: 0 }} // duration:0 = instant snap, zero interpolation
              className="p-4 flex justify-between items-center bg-surface lg:mt-auto"
            >
              <span className="font-label-bold text-label-bold uppercase">{asset.title}</span>
              <span className="font-label-mono text-label-mono">{asset.price}</span>
            </motion.div>
          </motion.article>
        </Link>
      ))}

      {/* Asset 5 - Special Icon Card */}
      <Link to="/asset/icon-pack-core">
        <motion.article whileHover="hover" className="bg-surface flex flex-col relative cursor-pointer h-full">
          <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-full bg-surface-container-highest relative overflow-hidden border-b border-primary">
            <motion.div
              variants={{ hover: { filter: "grayscale(0%)", opacity: 1 } }}
              initial={{ filter: "grayscale(100%)", opacity: 0.9 }}
              transition={{ duration: 0 }} // Instant color restore on hover
              className="w-full h-full bg-gradient-to-br from-primary to-surface-tint flex items-center justify-center"
            >
              <span className="text-[100px] text-surface font-black">L</span>
            </motion.div>
          </div>
          {/* ── Info bar: same inversion + scale treatment ── */}
          <motion.div
            variants={{
              hover: { backgroundColor: "var(--color-primary)", color: "var(--color-surface)", scale: 1.02 }
            }}
            transition={{ duration: 0 }} // Instant snap
            className="p-4 flex justify-between items-center bg-surface lg:mt-auto"
          >
            <span className="font-label-bold text-label-bold uppercase">Icon_Pack_Core.svg</span>
            <span className="font-label-mono text-label-mono">$30</span>
          </motion.div>
        </motion.article>
      </Link>

    </section>
  );
}
