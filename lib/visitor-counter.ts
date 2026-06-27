const COUNTER_NAMESPACE = "subhasishrath-portfolio";
const COUNTER_KEY = "visits";
const COUNTER_API_BASE = `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;
const REQUEST_TIMEOUT_MS = 10_000;

type CounterApiResponse = {
  count?: number;
};

async function counterApiFetch(path: "" | "/up") {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${COUNTER_API_BASE}${path}`, {
      cache: "no-store",
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Counter API responded with ${response.status}`);
    }

    const data = (await response.json()) as CounterApiResponse;
    if (typeof data.count !== "number") {
      throw new Error("Counter API returned an invalid count");
    }

    return data.count;
  } finally {
    clearTimeout(timeout);
  }
}

export async function getRemoteVisitorCount() {
  return counterApiFetch("");
}

export async function incrementRemoteVisitorCount() {
  return counterApiFetch("/up");
}
