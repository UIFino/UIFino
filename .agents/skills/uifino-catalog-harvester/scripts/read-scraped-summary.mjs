import ts from "typescript";

/** Read static catalog metadata without evaluating TypeScript source. Quoted and
 *  unquoted property names have the same semantics. Comments, strings,
 *  computed keys and unrelated objects are not catalog fields. */
function declaredSpec(source, typeName) {
  const file = ts.createSourceFile("catalog.ts", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  if (file.parseDiagnostics.length) return undefined;
  const matches = [];
  for (const statement of file.statements) {
    if (!ts.isVariableStatement(statement) ||
        !statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.type && ts.isTypeReferenceNode(declaration.type) &&
          ts.isIdentifier(declaration.type.typeName) && declaration.type.typeName.text === typeName &&
          declaration.initializer && ts.isObjectLiteralExpression(declaration.initializer)) {
        matches.push(declaration.initializer);
      }
    }
  }
  return matches.length === 1 ? matches[0] : undefined;
}

function property(object, key) {
  if (!object || !ts.isObjectLiteralExpression(object)) return undefined;
  const matches = object.properties.filter((entry) => {
    if (!ts.isPropertyAssignment(entry)) return false;
    const name = entry.name;
    return (ts.isIdentifier(name) || ts.isStringLiteral(name)) && name.text === key;
  });
  return matches.length === 1 ? matches[0].initializer : undefined;
}

function literal(node) {
  return node && ts.isStringLiteral(node) && node.text.length > 0 ? node.text : undefined;
}

export function readScrapedSummary(scrapedSource, indexSource) {
  const scraped = declaredSpec(scrapedSource, "CatalogScrapedData");
  if (!scraped) return null;
  const pages = property(scraped, "pages");
  const defaultTheme = literal(property(declaredSpec(indexSource, "CatalogBrandSpec"), "defaultTheme"));
  return {
    capturedAt: literal(property(scraped, "capturedAt")) ?? null,
    pageCount: pages && ts.isArrayLiteralExpression(pages)
      ? pages.elements.filter((page) => literal(property(page, "desktopImg"))).length
      : 0,
    defaultTheme: defaultTheme === "dark" || defaultTheme === "light" ? defaultTheme : null
  };
}
