// @collapse
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UsersPageHero from "@/components/UsersPageHero";
import TargetUsers from "@/components/TargetUsers";
import UserBenefits from "@/components/UserBenefits";
import UserHowItWorks from "@/components/UserHowItWorks";

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Navbar />
      <UsersPageHero />
      <TargetUsers />
      <UserBenefits />
      <UserHowItWorks />
      <Footer />
    </div>
  );
}


