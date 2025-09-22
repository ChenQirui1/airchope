import { Card, Image, Text, Flex, Badge, CardSection } from "@mantine/core";
import { UserRound } from "lucide-react";

interface ExploreCardProps {
  title: string;
  vacancy: number;
  capacity: number;
  imageUrl: string;
  href?: string;
  imageHeight?: number;
}

const ExploreCard = ({
  title,
  imageUrl,
  imageHeight = 160,
  vacancy,
  capacity,
}: ExploreCardProps) => {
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
      id={title}
      radius="md"
      shadow="sm"
      component="a"
      //   href={imageUrl}
      target="_blank"
      style={
        {
          // display: "flex",
          // alignItems: "center",
          // gap: "16px",
          // overflow: "hidden",
        }
      }
    >
      {/* <Group> */}
      {/* <Card.Section> */}
      <CardSection>
        <Image
          src={imageUrl}
          height={imageHeight}
          width={imageHeight}
          // style={{ objectFit: "cover", flexShrink: 0 }}
          alt={title}
        />
        {/* </Card.Section> */}
      </CardSection>

      <div>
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
      </div>
      {/* </Group> */}
    </Card>
  );
};

export default ExploreCard;
