[out:json][timeout:90][bbox:9.80,103.80,10.47,104.15];
(
nwr["tourism"~"^(hotel|guest_house|hostel|motel|apartment|chalet|attraction|viewpoint|museum|theme_park|zoo|aquarium|camp_site)$"]["name"];
nwr["amenity"~"^(restaurant|cafe|bar|pub|fast_food|food_court|ice_cream|hospital|clinic|pharmacy|atm|bank|fuel|police|marketplace|car_rental|motorcycle_rental|bicycle_rental|ferry_terminal|post_office|place_of_worship|nightclub|cinema|bus_station|bureau_de_change)$"]["name"];
nwr["natural"="beach"]["name"];
nwr["leisure"~"^(water_park|park|golf_course|beach_resort|resort)$"]["name"];
nwr["shop"~"^(supermarket|mall|convenience|massage|travel_agency|motorcycle_rental|rental)$"]["name"];
nwr["aeroway"="aerodrome"]["name"];
);
out center tags;
