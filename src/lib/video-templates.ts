export const VIDEO_TEMPLATES = [
    {
        name: "Master Cinematic",
        description: "Versatile, high-fidelity layout with smooth typography and balanced asset placement. Best-in-class for social media and brand reveals. THIS IS JUST A TEMPLATE. NOT THE ACTUAL CODE/DESIGN. YOU'LL FOLLOW THE EXACT INSTRUCTIONS OF THE USER.",
        code: `
import { AbsoluteFill, Sequence, Img, useVideoConfig, useCurrentFrame, spring, interpolate, Easing } from 'remotion';

export const schema = {
  title: 'text',
  subtitle: 'text',
  accentColor: 'color'
};

export const props = {
  title: 'ELEVATE YOUR BRAND IDENTITY',
  subtitle: 'CRAFTED WITH PRECISION',
  accentColor: '#C68E17'
};

export default function Scene({ assets, ...rest }) {
  const { fps, width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const configProps = { ...props, ...rest };

  // Master timing and animations
  const moveIn = spring({ frame, fps, config: { damping: 14 } });
  const textOpacity = interpolate(frame, [10, 25], [0, 1]);
  const bgScale = interpolate(frame, [0, 150], [1, 1.15], { easing: Easing.out(Easing.quad) });

  return (
    <AbsoluteFill style={{ backgroundColor: '#000', overflow: 'hidden', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Background Image Layer */}
      <AbsoluteFill style={{ transform: \`scale(\${bgScale})\`, opacity: 0.7 }}>
        <Img src={assets.userImages[0]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>

      {/* Main Content Container */}
      <AbsoluteFill style={{ padding: '5%', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', transform: \`translateY(\${interpolate(moveIn, [0, 1], [40, 0])}px)\`, opacity: textOpacity }}>
          <h1 style={{ 
            color: '#fff', 
            fontSize: width > height ? '8vw' : '10vw', 
            fontWeight: 800, 
            letterSpacing: '-0.02em', 
            margin: 0, 
            lineHeight: 1.1,
            textShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}>
            {configProps.title}
          </h1>
          <p style={{ 
            color: configProps.accentColor, 
            fontSize: width > height ? '2.5vw' : '4vw', 
            fontWeight: 500, 
            marginTop: 20, 
            letterSpacing: '0.05em' 
          }}>
            {configProps.subtitle}
          </p>
        </div>
      </AbsoluteFill>

      {/* Subtle Logo Overlay */}
      <div style={{ 
        position: 'absolute', 
        top: '40px', 
        left: '50%', 
        transform: 'translateX(-50%)', 
        opacity: interpolate(frame, [0, 20], [0, 0.9]) 
      }}>
        <Img src={assets.logoUrl} style={{ height: '40px', width: 'auto' }} />
      </div>

      {/* Decorative Brand Accent */}
      <div style={{ 
        position: 'absolute', 
        bottom: '40px', 
        width: \`\${interpolate(moveIn, [0, 1], [0, 200])}px\`, 
        height: '2px', 
        backgroundColor: configProps.accentColor, 
        left: '50%', 
        transform: 'translateX(-50%)' 
      }} />
    </AbsoluteFill>
  );
}
`
    }
];
