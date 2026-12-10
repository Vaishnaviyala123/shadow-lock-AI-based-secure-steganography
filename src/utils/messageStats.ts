const ENCODED_COUNT_KEY = "shadowlock_demo_encoded_count";
const DECODED_COUNT_KEY = "shadowlock_demo_decoded_count";

const getCount = (key: string) => Number.parseInt(localStorage.getItem(key) || "0", 10) || 0;

const incrementCount = (key: string) => {
  const nextCount = getCount(key) + 1;
  localStorage.setItem(key, String(nextCount));
  return nextCount;
};

export const getDemoMessageCounts = () => ({
  encoded: getCount(ENCODED_COUNT_KEY),
  decoded: getCount(DECODED_COUNT_KEY),
});

export const incrementDemoEncodedCount = () => incrementCount(ENCODED_COUNT_KEY);
export const incrementDemoDecodedCount = () => incrementCount(DECODED_COUNT_KEY);
