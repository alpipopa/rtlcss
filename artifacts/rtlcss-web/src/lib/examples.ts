export const examples = [
  {
    id: 'basic',
    name: 'Basic Properties',
    code: `.box {\n  float: left;\n  margin: 10px 20px 30px 40px;\n  padding-left: 15px;\n  text-align: left;\n}`
  },
  {
    id: 'background',
    name: 'Background Position',
    code: `.bg {\n  background: url("bg.png") 100% 50% no-repeat;\n  background-position: left top;\n  background-position-x: 10px;\n}`
  },
  {
    id: 'borders',
    name: 'Borders',
    code: `.card {\n  border-left: 1px solid #ccc;\n  border-radius: 4px 8px 12px 16px;\n  border-top-left-radius: 10px;\n}`
  },
  {
    id: 'transforms',
    name: 'Transforms',
    code: `.anim {\n  transform: translateX(50px);\n  transform: translate(25%, 0);\n}`
  },
  {
    id: 'flexbox',
    name: 'Flexbox',
    code: `.row {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-start;\n}`
  },
  {
    id: 'grid',
    name: 'Grid',
    code: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 200px;\n  grid-column: 1 / 3;\n}`
  },
  {
    id: 'directives',
    name: 'With Directives',
    code: `/*rtl:ignore*/\n.ignored {\n  float: left;\n}\n\n.raw {\n  margin: 10px 20px;\n  /*rtl:raw:\n  margin: 20px 10px;\n  */\n}`
  },
  {
    id: 'complex',
    name: 'Complex Real-World',
    code: `.sidebar {\n  position: fixed;\n  left: 0;\n  top: 0;\n  width: 250px;\n  border-right: 1px solid #eee;\n  padding: 20px 10px 20px 30px;\n  transform: translateX(-100%);\n  transition: transform 0.3s ease;\n}\n\n.sidebar.open {\n  transform: translateX(0);\n}\n\n.sidebar .icon {\n  margin-right: 15px;\n  float: left;\n}`
  }
];
