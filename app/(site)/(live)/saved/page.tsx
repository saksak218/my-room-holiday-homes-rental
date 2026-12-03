import { DeviceHomes } from "@/components/device-homes";
import { PageHeading } from "@/components/page-heading";

export const metadata = { title: "Saved homes" };

export default function SavedPage() {
  return <><PageHeading eyebrow="Your shortlist" title="Saved homes." intro="Keep your favourite properties in one place on this device." />
    <section className="wrap section"><DeviceHomes kind="saved" /></section></>;
}
