import { Container, Title, Text, Image } from "@mantine/core";
import { notFound } from "next/navigation";
import BookingButton from "../../components/ui/BookingButton";

// TODO: the markdown data is fetched from the server but the event handler is client side
// TODO: need to separate the client and server components

interface RestaurantPageProps {
  params: {
    slug: string;
  };
}

interface RestaurantData {
  uuid: string;
  name: string;
  description: string;
  image?: string;
  content: string;
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const awaitedParams = await params; // await params first

  const fetchedRestaurant = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/spots/${awaitedParams.slug}`,
    {
      cache: "no-store",
    }
  ).then((res) => res.json());
  if (!fetchedRestaurant) {
    notFound();
  }

  const restaurant: RestaurantData = fetchedRestaurant.data;

  console.log("Fetched restaurant data:", restaurant);

  // const restaurant: RestaurantData = fetchedRestaurant;
  // if (!restaurant) {
  //   notFound();
  // }

  // const restaurant = await getRestaurantData(awaitedParams.slug);
  // if (!restaurant) {
  //   notFound();
  // }

  // const contentElements = parseContent(restaurant.content);

  return (
    <Container size="md" py="xl">
      {restaurant.image && (
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          height={300}
          radius="md"
          mb="xl"
          style={{ objectFit: "cover" }}
        />
      )}

      <Title order={1} mb="md">
        {restaurant.name}
      </Title>

      <Text size="lg" mb="xl" c="dimmed">
        {restaurant.description}
      </Text>

      <BookingButton data={restaurant.uuid} />

      {/* <ContentRenderer elements={contentElements} /> */}
    </Container>
  );
}
