import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// "angle" locally (GPU). Use "swangle" on a headless server.
// "angle" locally (GPU). "swangle" on headless server.
Config.setChromiumOpenGlRenderer("angle");
