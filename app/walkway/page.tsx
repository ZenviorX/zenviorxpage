import type { Metadata } from "next";
import LightWalkway from "../components/LightWalkway";

export const metadata: Metadata = {
  title: "影集",
  description: "ZenviorX 的个人摄影展示墙，收藏五个值得停留的光影片段。",
  alternates: { canonical: "/walkway/" },
};

export default function WalkwayPage() {
  return <LightWalkway />;
}
