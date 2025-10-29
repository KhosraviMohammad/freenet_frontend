import MediaServicePageHero from "@/components/MediaServicePageHero";
import MediaServiceAddButton from "@/components/MediaServiceAddButton";
import MediaServiceTable from "@/components/MediaServiceTable";
import AdminFileUpload from "@/components/AdminFileUpload";

export default function MediaPage() {
  return (
    <div className="space-y-6">
      <MediaServicePageHero />
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">آپلود فایل</h2>
        <AdminFileUpload />
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">مدیریت فایل‌ها</h2>
        <MediaServiceAddButton />
        <MediaServiceTable />
      </div>
    </div>
  );
}


