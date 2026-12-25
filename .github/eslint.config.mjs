// Security rules for the web pages. Style is not checked here.
import noUnsanitized from "eslint-plugin-no-unsanitized";

// Functions whose result is safe to insert: they escape every outside value they receive.
// Review a function's escaping before adding it.
const escaped = {
  methods: [
    "esc", "bi", "notice", "icon", "renderPage", "commandList", "classification", "termList",
    "analysisView", "proposalList", "results", "shelfLine", "insideResults", "candidates", "newerList", "approvedList"
  ]
};

export default [{
  files: ["web/**/*.js"],
  languageOptions: { sourceType: "script" },
  linterOptions: { reportUnusedDisableDirectives: "error" },
  plugins: { "no-unsanitized": noUnsanitized },
  rules: {
    "no-eval": "error",
    "no-implied-eval": "error",
    "no-new-func": "error",
    "no-script-url": "error",
    "no-unsanitized/method": "error",
    "no-unsanitized/property": ["error", { escape: escaped }]
  }
}];
