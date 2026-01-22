export function exit(exitName, exitPayload, callback) {
  if (exitName === "echo") {
    return exitPayload;
  }
  throw new Error(`Unknown exit: ${exitName}`);
}
