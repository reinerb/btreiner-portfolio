const READABLE: Record<string, string> = {
  // vitesse-light, on #ffffff
  '#a0ada0': '#6e776e',
  '#999999': '#757575',
  '#59873a': '#558037',
  '#b56959': '#a96253',
  '#b5695977': '#a96253',
  '#998418': '#877415',
  '#99841877': '#877415',
  '#b07d48': '#986c3e',
  '#2e8f82': '#2a8276',
  '#bda437': '#867427',
  '#393a3490': '#393a34',
  // vitesse-dark, on #121212
  '#758575dd': '#758275',
  '#666666': '#7e7e7e',
  '#c98a7d77': '#c98a7d',
  '#b8a96577': '#b8a965',
  '#6872ab': '#727bb0',
};

export const readableColors = {
  name: 'readable-colors',
  span(node: { properties: Record<string, unknown> }) {
    node.properties.style = String(node.properties.style ?? '').replace(
      /#[0-9a-f]{6,8}/gi,
      (color) => READABLE[color.toLowerCase()] ?? color,
    );
  },
};
