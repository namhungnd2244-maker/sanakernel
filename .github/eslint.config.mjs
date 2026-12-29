// Security rules for the web pages. Style is not checked here.
import noUnsanitized from "eslint-plugin-no-unsanitized";

// Functions whose result is safe to insert: they escape every outside value they receive.
// Review a function's escaping before adding it.
const escaped = {
  methods: [
    "esc", "bi", "notice", "icon", "renderPage", "commandList", "classification", "termList",
    "analysisView", "caution", "proposalList", "results", "shelfLine", "insideResults", "candidates", "newerList", "approvedList", "viewer",
    "page", "tabs", "aboutChannel", "sourceTabs", "listing", "questions", "feedback", "panel", "ownPanel", "list", "cards", "questionCard", "footer", "pictureTools", "verdict", "abstractOf"
  ]
};

const rules = (allowed) => ({
    "no-eval": "error",
    "no-implied-eval": "error",
    "no-new-func": "error",
    "no-script-url": "error",
    "no-unsanitized/method": "error",
    "no-unsanitized/property": ["error", { escape: allowed }]
});

// The translator's page: the same promise, for its own functions.
const translator = { methods: ["esc", "pair", "tabs", "page", "recent", "message", "meter"] };

const shared = {
  languageOptions: { sourceType: "script" },
  linterOptions: { reportUnusedDisableDirectives: "error" },
  plugins: { "no-unsanitized": noUnsanitized }
};

export default [
  { ...shared, files: ["web/**/*.js"], rules: rules(escaped) },
  { ...shared, files: ["translator/**/*.js"], languageOptions: { sourceType: "script", ecmaVersion: 2024 }, rules: rules(translator) }
];
