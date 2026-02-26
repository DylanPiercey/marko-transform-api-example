const t = require("@marko/compiler").types;

/** @type {import("@marko/compiler").types.Visitor} */
const visitor = {
  MarkoTag(tag) {
    // wraps every tag with
    // $!{console.log("start: TAGNAME")}<TAGNAME/>$!{console.log("end: TAGNAME")}
    const name = tag.get("name").toString();
    tag.insertBefore(
      t.markoPlaceholder(
        t.callExpression(
          t.memberExpression(t.identifier("console"), t.identifier("log")),
          [t.stringLiteral(`start: ${name}`)],
        ),
        false,
      ),
    );

    tag.insertAfter(
      t.markoPlaceholder(
        t.callExpression(
          t.memberExpression(t.identifier("console"), t.identifier("log")),
          [t.stringLiteral(`end: ${name}`)],
        ),
        false,
      ),
    );
  },
};

module.exports = visitor;
