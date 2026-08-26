import { Outlook } from "./Outlook.ts";

async function test() {
  const outlook = new Outlook(
    "2baef15b-b8de-423f-9d8a-46f3686d8848",
    process.env.CLIENT_ID!,
    process.env.CLIENT_SECRET!
  );

  try {
    const token = await outlook.getAccessToken();
    console.log("TOKEN:", token);
  } catch (err) {
    console.error("ERROR:", err);
  }
}

test();
