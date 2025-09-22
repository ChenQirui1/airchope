import { Container, Title, Text, Image } from "@mantine/core";
import { notFound } from "next/navigation";
import BookingButton from "../../components/ui/BookingButton";
import {
  getRestaurantData,
  parseContent,
  type RestaurantData,
  type ContentElement,
} from "./utils";

// TODO: the markdown data is fetched from the server but the event handler is client side
// TODO: need to separate the client and server components

interface RestaurantPageProps {
  params: {
    slug: string;
  };
}

// Component to render parsed content elements
function ContentRenderer({ elements }: { elements: ContentElement[] }) {
  return (
    <div>
      {elements.map((element, index) => {
        switch (element.type) {
          case "br":
            return <br key={index} />;
          case "header":
            return (
              <Title key={index} order={3} mt="lg" mb="sm">
                {element.content}
              </Title>
            );
          case "text":
            return (
              <Text key={index} mb="sm">
                {element.parts?.map((part, partIndex) =>
                  part.bold ? (
                    <strong key={partIndex}>{part.text}</strong>
                  ) : (
                    part.text
                  )
                )}
              </Text>
            );
          case "list":
            return (
              <Text key={index} mb="xs" ml="md">
                • {element.content}
              </Text>
            );
          case "paragraph":
            return (
              <Text key={index} mb="sm">
                {element.content}
              </Text>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const awaitedParams = await params; // await params first
  const restaurant = await getRestaurantData(awaitedParams.slug);
  if (!restaurant) {
    notFound();
  }

  const contentElements = parseContent(restaurant.content);

  return (
    <Container size="md" py="xl">
      {restaurant.image && (
        <Image
          src={restaurant.image}
          alt={restaurant.title}
          height={300}
          radius="md"
          mb="xl"
          style={{ objectFit: "cover" }}
        />
      )}

      <Title order={1} mb="md">
        {restaurant.title}
      </Title>

      <Text size="lg" mb="xl" c="dimmed">
        {restaurant.description}
      </Text>

      <BookingButton data={restaurant.title} />

      <ContentRenderer elements={contentElements} />
    </Container>
  );
}
