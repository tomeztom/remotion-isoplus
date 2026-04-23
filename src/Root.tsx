import { Composition, Series } from 'remotion';
import { FPS, WIDTH, HEIGHT, SCENES, TOTAL_FRAMES } from './constants';
import { Opener }      from './scenes/01-Opener';
import { Underground } from './scenes/02-Underground';
import { Braut }       from './scenes/03-Braut';
import { ColorWheel }  from './scenes/04-ColorWheel';
import { LogoReveal }  from './scenes/05-LogoReveal';
import { OldSite }     from './scenes/06-OldSite';
import { NewSite3D }   from './scenes/07-NewSite3D';
import { Social }      from './scenes/08-Social';
import { Film }        from './scenes/09-Film';
import { Closer }            from './scenes/10-Closer';
import { Werksbesichtigung } from './scenes/11-Werksbesichtigung';

const IsoReelComposition: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={SCENES.opener.duration}>
      <Opener />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.werksbesichtigung.duration}>
      <Werksbesichtigung />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.underground.duration}>
      <Underground />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.braut.duration}>
      <Braut />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.logoReveal.duration}>
      <LogoReveal />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.colorWheel.duration}>
      <ColorWheel />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.oldSite.duration}>
      <OldSite />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.newSite3D.duration}>
      <NewSite3D />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.social.duration}>
      <Social />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.filmClip.duration}>
      <Film />
    </Series.Sequence>
    <Series.Sequence durationInFrames={SCENES.closer.duration}>
      <Closer />
    </Series.Sequence>
  </Series>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="IsoReelComposition"
      component={IsoReelComposition}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
