export function animateDriver(start, end, setDriverPos, setStatus) {
  let step = 0;
  const steps = 30;

  const interval = setInterval(() => {
    step++;

    const lat = start.lat + ((end.lat - start.lat) * step) / steps;
    const lng = start.lng + ((end.lng - start.lng) * step) / steps;

    setDriverPos({ lat, lng });

    if (step >= steps) {
      clearInterval(interval);
      setStatus("Driver arrived ✅");
    }
  }, 300);
}
