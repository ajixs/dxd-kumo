<script>
  import { GlobeMap } from '@dxd/kumo';

  const markers = [
    { name: 'San Francisco', latitude: 37.77, longitude: -122.42 },
    { name: 'London', latitude: 51.51, longitude: -0.13 },
  ];
</script>

<GlobeMap {markers} height={400} autoRotate />
