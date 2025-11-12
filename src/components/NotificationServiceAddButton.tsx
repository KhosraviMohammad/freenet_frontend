import { Button } from "@/components/ui/button";

export default function NotificationServiceAddButton({ onClick }: { onClick?: () => void }) {
  return (
    <div className="mb-4 flex justify-end">
      <Button onClick={onClick} className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
        افزودن
      </Button>
    </div>
  );
}


