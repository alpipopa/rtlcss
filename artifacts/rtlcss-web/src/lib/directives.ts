export const directives = [
  {
    id: 'value-ignore',
    name: '/*rtl:ignore*/',
    type: 'Value',
    description: 'Skips the transformation of the following declaration.',
    code: `.box {\n  /*rtl:ignore*/\n  margin-left: 20px;\n  padding-left: 20px;\n}`
  },
  {
    id: 'value-prepend',
    name: '/*rtl:prepend:<value>*/',
    type: 'Value',
    description: 'Prepends a custom value to the property output.',
    code: `.box {\n  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif /*rtl:prepend:"Droid Arabic Kufi",*/;\n}`
  },
  {
    id: 'value-append',
    name: '/*rtl:append:<value>*/',
    type: 'Value',
    description: 'Appends a custom value to the property output.',
    code: `.box {\n  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif /*rtl:append:, "Droid Arabic Kufi"*/;\n}`
  },
  {
    id: 'value-insert',
    name: '/*rtl:insert:<value>*/',
    type: 'Value',
    description: 'Inserts a custom value into the property output.',
    code: `.box {\n  border-radius: 10px 20px /*rtl:insert:30px*/ 40px;\n}`
  },
  {
    id: 'value-raw',
    name: '/*rtl:raw:<value>*/',
    type: 'Value',
    description: 'Replaces the value with a custom raw string.',
    code: `.box {\n  margin: 10px 20px 30px 40px /*rtl:raw:10px 20px 30px 40px*/;\n}`
  },
  {
    id: 'rule-ignore',
    name: '/*rtl:ignore*/',
    type: 'Rule',
    description: 'Skips the transformation of the following rule entirely.',
    code: `/*rtl:ignore*/\n.box {\n  float: left;\n  text-align: left;\n}`
  },
  {
    id: 'rule-rename',
    name: '/*rtl:rename*/',
    type: 'Rule',
    description: 'Forces renaming of the rule selectors if applicable.',
    code: `/*rtl:rename*/\n.pull-left {\n  float: left;\n}`
  },
  {
    id: 'rule-source-ltr',
    name: '/*rtl:source:ltr*/',
    type: 'Rule',
    description: 'Declares the rule as an LTR source (this is the default behavior).',
    code: `/*rtl:source:ltr*/\n.box {\n  margin-left: 10px;\n}`
  },
  {
    id: 'rule-source-rtl',
    name: '/*rtl:source:rtl*/',
    type: 'Rule',
    description: 'Declares the rule as already RTL, skipping transformation.',
    code: `/*rtl:source:rtl*/\n.box {\n  margin-right: 10px;\n}`
  },
  {
    id: 'block-ignore',
    name: '/*rtl:begin:ignore*/ ... /*rtl:end:ignore*/',
    type: 'Block',
    description: 'Ignores everything between the begin and end comments.',
    code: `/*rtl:begin:ignore*/\n.box-1 {\n  float: left;\n}\n.box-2 {\n  margin-left: 10px;\n}\n/*rtl:end:ignore*/\n\n.box-3 {\n  padding-left: 20px;\n}`
  },
  {
    id: 'block-rename',
    name: '/*rtl:begin:rename*/ ... /*rtl:end:rename*/',
    type: 'Block',
    description: 'Forces renaming of all rule selectors between the begin and end comments.',
    code: `/*rtl:begin:rename*/\n.pull-left {\n  float: left;\n}\n.pad-left {\n  padding-left: 10px;\n}\n/*rtl:end:rename*/`
  }
];
