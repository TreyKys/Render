import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Concurrency: leave unset to use all cores on your machine.
// Config.setConcurrency(4);
// On a normal machine with a GPU, "angle" is much faster than "swangle".
// "angle" locally (GPU). "swangle" on headless server.
Config.setChromiumOpenGlRenderer("angle");
