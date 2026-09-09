import { HomeLayout as RspressHomeLayout } from '@rspress/core/theme-original';
import './HomeLayout.css';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import StackProof from './StackProof';
import QuickStart from './QuickStart';
import Ecosystem from './Ecosystem';
import CommunityCta from './CommunityCta';

export default function HomeLayout() {
  return (
    <RspressHomeLayout
      beforeHero={<HeroSection />}
      beforeFeatures={<FeaturesSection />}
      afterFeatures={
        <>
          <StackProof />
          <QuickStart />
          <Ecosystem />
          <CommunityCta />
        </>
      }
    />
  );
}
