import { defineCliConfig } from "sanity/cli";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  throw new Error("Add the Sanity project ID and dataset to your environment variables.");
}

export default defineCliConfig({
  api: { projectId, dataset },
});
