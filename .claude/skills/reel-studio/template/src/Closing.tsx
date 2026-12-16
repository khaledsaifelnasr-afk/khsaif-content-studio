import {loadFont} from '@remotion/google-fonts/SpaceGrotesk';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const {fontFamily} = loadFont('normal', {weights: ['500', '700'], subsets: ['latin']});

const MIDNIGHT = '#0D1B2A';
const SOFT = '#B8C4D0';

// The SEN v2 closing (logo chosen 16 Dec 2026): the clock ring draws in, the S lands,
// the gold currency bars slide in through the ring's openings, then the name and site.
// The layers are separate SVGs on one viewBox: sen-v2-ring, sen-v2-s, sen-v2-bars-top, sen-v2-bars-bottom.
export type ClosingProps = {
  name: string;
  tagline?: string;
  site: string;
  sound?: string;
  // Older reels passed the v1 logo clip; it is no longer used.
  clip?: string;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Closing = ({name, tagline = 'AUDITING & TAX', site, sound}: ClosingProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ease = Easing.out(Easing.cubic);

  const ring = interpolate(frame, [0, 20], [0, 1], {...clamp, easing: ease});
  const sIn = spring({frame: frame - 10, fps, config: {damping: 14, stiffness: 140}});
  const bars = interpolate(frame, [22, 36], [0, 1], {...clamp, easing: ease});
  const fade = (delay: number) => ({
    opacity: interpolate(frame, [delay, delay + 12], [0, 1], clamp),
    transform: `translateY(${interpolate(frame, [delay, delay + 12], [18, 0], {...clamp, easing: ease})}px)`,
  });

  const layer = {position: 'absolute' as const, inset: 0, width: '100%', height: '100%'};
  return (
    <AbsoluteFill style={{backgroundColor: MIDNIGHT}}>
      {sound ? <Audio src={staticFile(sound)} /> : null}
      <div style={{position: 'absolute', left: 240, top: 460, width: 600, height: 600}}>
        <Img
          src={staticFile('sen-v2-ring.svg')}
          style={{...layer, opacity: ring, transform: `rotate(${(1 - ring) * -90}deg) scale(${0.85 + 0.15 * ring})`}}
        />
        <Img
          src={staticFile('sen-v2-s.svg')}
          style={{...layer, opacity: Math.min(1, sIn * 1.4), transform: `scale(${0.6 + 0.4 * sIn})`}}
        />
        <Img
          src={staticFile('sen-v2-bars-top.svg')}
          style={{...layer, opacity: bars, transform: `translateY(${(1 - bars) * -70}px)`}}
        />
        <Img
          src={staticFile('sen-v2-bars-bottom.svg')}
          style={{...layer, opacity: bars, transform: `translateY(${(1 - bars) * 70}px)`}}
        />
      </div>
      <div style={{position: 'absolute', top: 1130, width: '100%', textAlign: 'center', fontFamily}}>
        <div style={{color: '#FFFFFF', fontSize: 78, fontWeight: 700, letterSpacing: 3, ...fade(40)}}>{name}</div>
        <div style={{color: SOFT, fontSize: 38, fontWeight: 700, letterSpacing: 14, marginTop: 10, ...fade(48)}}>
          {tagline}
        </div>
        <div style={{color: '#FFFFFF', fontSize: 46, fontWeight: 500, marginTop: 70, ...fade(58)}}>
          {site}
        </div>
      </div>
    </AbsoluteFill>
  );
};
