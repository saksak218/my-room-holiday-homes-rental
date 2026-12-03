import { DeviceHomes } from "@/components/device-homes";
import { PageHeading } from "@/components/page-heading";

export const metadata = { title: "Recently viewed homes" };

export default function RecentPage() {
  return <><PageHeading eyebrow="Your browsing history" title="Recently viewed." intro="Pick up where you left off on this device." />
    <section className="wrap section"><DeviceHomes kind="viewed" /></section></>;
}
