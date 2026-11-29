import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer, PortfolioSections } from '@/components/Sections';
import { Assistant } from '@/components/Assistant';

export default function HomePage() {
 return <><Navbar/><main><Hero/><PortfolioSections/></main><Footer/><Assistant/></>;
}
