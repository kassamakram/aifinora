import Team from './TeamsExperience';
import Header from "../components/Header";
import Footer from "../components/Footer";
export const metadata = {
  title: 'Our Team | AI Finora',
  description:
    'Get to know the people behind AI Finora — a collaborative team of accounting, finance, and technology professionals.',
};

export default function TeamPage() {
  return(
  <>
  <Header/>
  <Team />
  <Footer/>
  </>
  )
  ;
}