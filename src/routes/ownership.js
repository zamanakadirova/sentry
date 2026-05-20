import express from "express";
import * as Sentry from "@sentry/node";
import { checkOwnership } from "../services/egov.service.js";
import { alertTemplates } from "../alerts/templates.js";
import { handleAlert } from "../alerts/alertEngine.js";

const router = express.Router();

router.get("/check", async (req, res) => {

  try {
    const result = await checkOwnership();
    return res.json(result);

  } catch (err) {

    const service = "EGOV_PROPERTY";
    const app = "ownership_check";
    const error = err.code || "UNKNOWN";

    // SENTRY (grouping happens here)
    const sentryEventId = Sentry.captureException(err, {
      tags: { service, app, error },
      fingerprint: [service, app, error],
    });

    // find template
    const template = alertTemplates.find(
      t =>
        t.service === service &&
        t.app === app &&
        t.error === error
    );

    if (template) {
      await handleAlert({
        issueKey: `${service}_${app}_${error}`,
        error,
        service,
        app,
      });
    }

    return res.status(500).json({
      error,
      sentryEventId,
    });
  }
});

export default router;