import app from "./app";
import { ENV } from "./config/env";
import logger from "./config/logger";

const PORT = ENV.PORT;

app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});
