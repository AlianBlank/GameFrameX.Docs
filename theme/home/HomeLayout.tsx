import { HomeLayout as RspressHomeLayout } from '@rspress/core/theme-original';
import './HomeLayout.css';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import Versus from './Versus';
import StackProof from './StackProof';
import QuickStart from './QuickStart';
import Ecosystem from './Ecosystem';
import Showcase from './Showcase';
import CommunityCta from './CommunityCta';

export default function HomeLayout() {
  return (
    <RspressHomeLayout
      beforeHero={<HeroSection />}
      beforeFeatures={<FeaturesSection />}
      afterFeatures={
        <>
          <Versus />
          <StackProof />
          <QuickStart />
          <Ecosystem />
          <Showcase />
          <CommunityCta />
        </>
      }
    />
  );
}
