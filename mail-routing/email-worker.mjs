import { DurableObject } from "cloudflare:workers";

const WINDOW = 10 * 60 * 1000;
const MAX_MESSAGES = 5;

export class SenderLimit extends DurableObject {
  async allow() {
    return this.ctx.storage.transaction(async (storage) => {
      const now = Date.now();
      const recent = (await storage.get("arrivals") ?? []).filter(time => time > now - WINDOW);
      if (recent.length >= MAX_MESSAGES) return false;
      recent.push(now);
      await storage.put("arrivals", recent);
      await storage.setAlarm(now + WINDOW);
      return true;
    });
  }

  async alarm() {
    await this.ctx.storage.transaction(async (storage) => {
      const now = Date.now();
      const recent = (await storage.get("arrivals") ?? []).filter(time => time > now - WINDOW);
      if (recent.length === 0) {
        await storage.delete("arrivals");
      } else {
        await storage.put("arrivals", recent);
        await storage.setAlarm(recent[recent.length - 1] + WINDOW);
      }
    });
  }
}

async function senderBucket(sender) {
  const bytes = new TextEncoder().encode(sender.trim().toLowerCase());
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

export default {
  async email(message, env) {
    if (message.to.toLowerCase() !== "contact@aryankap.com" || !env.FORWARD_TO) {
      message.setReject("This address is unavailable.");
      return;
    }

    const bucket = await senderBucket(message.from);
    const limiter = env.SENDER_LIMITS.get(env.SENDER_LIMITS.idFromName(bucket));
    if (!(await limiter.allow())) {
      message.setReject("This sender exceeded five messages in ten minutes.");
      return;
    }

    await message.forward(env.FORWARD_TO);
  },
};
