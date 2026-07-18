import { Router } from "express";
import rtlcss from "rtlcss";

const convertRouter = Router();

/**
 * POST /api/convert
 * Body: { css: string, options?: object }
 * Returns: { output: string, transformTime: number }
 */
convertRouter.post("/convert", (req, res) => {
  const { css, options = {} } = req.body as { css?: string; options?: Record<string, unknown> };

  if (typeof css !== "string") {
    res.status(400).json({ error: "Missing or invalid `css` field (must be a string)" });
    return;
  }

  if (css.length > 500_000) {
    res.status(413).json({ error: "CSS too large (max 500 KB)" });
    return;
  }

  try {
    const start = performance.now();
    const output = (rtlcss as unknown as { process: (css: string, opts: object) => string }).process(css, options);
    const transformTime = Math.round(performance.now() - start);

    res.json({ output, transformTime, inputLength: css.length, outputLength: output.length });
  } catch (err: unknown) {
    res.status(422).json({ error: String(err) });
  }
});

/**
 * GET /api/convert
 * Query: ?css=...&options=...
 */
convertRouter.get("/convert", (req, res) => {
  const css = req.query["css"];
  if (typeof css !== "string" || !css) {
    res.status(400).json({ error: "Missing `css` query parameter" });
    return;
  }

  let options: Record<string, unknown> = {};
  if (typeof req.query["options"] === "string") {
    try { options = JSON.parse(req.query["options"]); } catch { /* ignore */ }
  }

  try {
    const start = performance.now();
    const output = (rtlcss as unknown as { process: (css: string, opts: object) => string }).process(css, options);
    const transformTime = Math.round(performance.now() - start);

    res.json({ output, transformTime, inputLength: css.length, outputLength: output.length });
  } catch (err: unknown) {
    res.status(422).json({ error: String(err) });
  }
});

export default convertRouter;
