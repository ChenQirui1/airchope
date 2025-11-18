-- Seed Restaurants and Device in one transaction
WITH inserted_restaurants AS (
  INSERT INTO public.Restaurants (name, description)
  VALUES
    ('Lao Pat Sat', 'Historic hawker centre in Singapore''s CBD known for satay and local dishes.'),
    ('Maxwell Food Court', 'Iconic food centre near Chinatown offering classic hawker favourites.'),
    ('NTU Hall 2', 'NTU''s residential hall with a bustling canteen and student dining area.')
  RETURNING uuid, name
)
INSERT INTO public.Devices (restaurant_uuid, occupancy)
SELECT uuid, 4
FROM inserted_restaurants
WHERE name = 'Lao Pat Sat';
