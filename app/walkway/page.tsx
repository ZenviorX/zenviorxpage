import type { Metadata } from "next";
import LightWalkway from "../components/LightWalkway";

export const metadata: Metadata = {
  title: "光影栈道",
  description: "日常街景与光影记录摄影相册和时间线。",
  alternates: { canonical: "/walkway/" },
};

export default function WalkwayPage() {
  return <LightWalkway />;
}
