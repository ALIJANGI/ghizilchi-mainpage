import { EventsPage, eventsMetadata } from "@/components/events-page";

export const generateMetadata = () => eventsMetadata("fa");

export default function EventsRoute() {
  return <EventsPage locale="fa" />;
}
