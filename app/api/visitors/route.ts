import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";
import {
  getRemoteVisitorCount,
  incrementRemoteVisitorCount,
} from "@/lib/visitor-counter";

const VISITOR_KEY = "portfolio:visitors";

function getRedis() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return null;
  }

  return new Redis({ url, token });
}

async function getCount(redis: Redis) {
  const value = await redis.get<number>(VISITOR_KEY);
  return typeof value === "number" ? value : 0;
}

export async function GET() {
  const redis = getRedis();

  if (redis) {
    try {
      const count = await getCount(redis);
      return NextResponse.json({ count, configured: true, source: "redis" });
    } catch {
      return NextResponse.json(
        { count: null, configured: true, error: "Failed to read visitor count" },
        { status: 500 }
      );
    }
  }

  try {
    const count = await getRemoteVisitorCount();
    return NextResponse.json({ count, configured: true, source: "counterapi" });
  } catch {
    return NextResponse.json(
      { count: null, configured: false, error: "Failed to read visitor count" },
      { status: 503 }
    );
  }
}

export async function POST() {
  const redis = getRedis();

  if (redis) {
    try {
      const count = await redis.incr(VISITOR_KEY);
      return NextResponse.json({ count, configured: true, source: "redis" });
    } catch {
      return NextResponse.json(
        {
          count: null,
          configured: true,
          error: "Failed to update visitor count",
        },
        { status: 500 }
      );
    }
  }

  try {
    const count = await incrementRemoteVisitorCount();
    return NextResponse.json({ count, configured: true, source: "counterapi" });
  } catch {
    return NextResponse.json(
      {
        count: null,
        configured: false,
        error: "Failed to update visitor count",
      },
      { status: 503 }
    );
  }
}
