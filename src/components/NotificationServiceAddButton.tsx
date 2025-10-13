import { Button } from "@/components/ui/button";

export default function NotificationServiceAddButton({ onClick }: { onClick?: () => void }) {
  return (
    <div className="mb-4 flex justify-end">
      <Button onClick={onClick} className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
        افزودن
      </Button>
    </div>
  );
}


