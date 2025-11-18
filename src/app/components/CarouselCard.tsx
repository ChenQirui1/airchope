import { Card, Image, Text, Flex, Badge } from "@mantine/core";
import { UserRound } from "lucide-react";

interface CarouselCardProps {
  title: string;
  vacancy: number;
  capacity: number;
  imageUrl: string;
  href?: string;
  imageHeight?: number;
}

const CarouselCard = ({
  title,
  imageUrl,
  // imageHeight = 160,
  vacancy,
  capacity,
  href = "#",
}: CarouselCardProps) => {
  // Calculate badge variant based on availability
  const getBadgeInfo = (vacancy: number, capacity: number) => {
    const availabilityRatio = vacancy / capacity;

    if (availabilityRatio <= 0.5) {
      return { color: "green", text: "Available" };
    } else if (availabilityRatio < 1) {
      return { color: "yellow", text: "In Demand" };
    } else {
      return { color: "red", text: "Full" };
    }
  };

  const badgeInfo = getBadgeInfo(vacancy, capacity);
  return (
    <Card
      radius="md"
      shadow="sm"
      component="a"
      href={href}
      target="_blank"
      w={"100%"}
      style={
        {
          // width: "100%",
          // overflow: "hidden",
        }
      }
    >
      <Card.Section>
        <Image
          src={imageUrl}
          //   height={imageHeight}
          //   fit="fill"
          h={200}
          fit="cover"
          //   width="100%"
          alt={title}
        />
      </Card.Section>

      <Text fw={500} size="lg" mt="xs" mb="md" truncate title={title}>
        {title}
      </Text>

      <Flex gap="xs" align="center">
        <UserRound />
        <Text>
          {vacancy}/{capacity}
        </Text>

        <Badge color={badgeInfo.color} ml="auto">
          {badgeInfo.text}
        </Badge>
      </Flex>

      {/* <Text mt="xs" c="dimmed" size="sm">
        {description}
      </Text> */}
    </Card>
  );
};

export default CarouselCard;
