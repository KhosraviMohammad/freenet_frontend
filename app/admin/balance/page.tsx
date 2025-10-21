import BalanceServicePageHero from "@/components/BalanceServicePageHero";
import BalanceServiceAddButton from "@/components/BalanceServiceAddButton";
import BalanceServiceTable from "@/components/BalanceServiceTable";

export default function BalancePage() {
  return (
    <div>
      <BalanceServicePageHero />
      <BalanceServiceAddButton />
      <BalanceServiceTable />
    </div>
  );
}



