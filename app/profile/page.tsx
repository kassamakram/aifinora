import profie from "./ProfileExperience";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Profile from "./ProfileExperience";

export const metadata = {
  title: "AI Finora Leadership & Team Profiles",
  description:
    "Meet AI Finora's leadership and team members, bringing accounting, business operations, and technology expertise to financial services.",
};

export default function BecomeOurPartnerPage() {
  return(
  
  <>
  <Header/>
  <Profile />
  <Footer/>
    </>
    ) ;
}