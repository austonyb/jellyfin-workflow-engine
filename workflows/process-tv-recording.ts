import { sleep } from "workflow";

export async function processTvRecordings(path: string) {
  "use workflow";

  // grab the TV recording file from the given path
  const user = await createUser(email);
  await sendWelcomeEmail(user);

  await sleep("5s"); // Pause for 5s - doesn't consume any resources
  await sendOnboardingEmail(user);

  return { userId: user.id, status: "onboarded" };
}
