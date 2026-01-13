import { InfinitySpin } from "react-loader-spinner";

export const CustomFullScreenLoading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50">
      <InfinitySpin color="#4fa94d" />
    </div>
  );
};
