import { EventsPage, eventsMetadata } from "@/components/events-page";

export const generateMetadata = () => eventsMetadata("en");

export default function EventsRoute() {
  return <EventsPage locale="en" />;
}
