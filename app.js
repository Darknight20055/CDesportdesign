const countdowns = document.querySelectorAll("[data-countdown]");

const formatCountdown = (targetDate) => {
  const diff = Math.max(0, targetDate - new Date());
  const hours = Math.floor(diff / 36e5);
  const minutes = Math.floor((diff % 36e5) / 6e4);
  const seconds = Math.floor((diff % 6e4) / 1000);
  return `${hours.toString().padStart(2, "0")}h ${minutes
    .toString()
    .padStart(2, "0")}m ${seconds.toString().padStart(2, "0")}s`;
};

const updateCountdowns = () => {
  countdowns.forEach((node) => {
    const target = new Date(node.dataset.countdown);
    node.textContent = formatCountdown(target);
  });
};

if (countdowns.length > 0) {
  updateCountdowns();
  window.setInterval(updateCountdowns, 1000);
}
