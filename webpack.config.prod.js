const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = merge(common, {
  mode: 'production',
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
      inject: false,
      minify: false,
    }),
    new CopyPlugin({
      patterns: [
        { from: 'img', to: 'img', globOptions: { ignore: ['**/.gitkeep'] } },
        { from: 'fonts', to: 'fonts', globOptions: { ignore: ['**/.gitkeep'] } },
        { from: 'css/style.css', to: 'css/style.css', toType: 'file' },
        { from: 'icon.svg', to: 'icon.svg', toType: 'file' },
        { from: 'favicon.ico', to: 'favicon.ico', toType: 'file' },
        { from: 'robots.txt', to: 'robots.txt', toType: 'file' },
        { from: 'sitemap.xml', to: 'sitemap.xml', toType: 'file' },
        { from: 'CNAME', to: 'CNAME', toType: 'file' },
        { from: 'icon.png', to: 'icon.png', toType: 'file' },
        { from: 'icon-512.png', to: 'icon-512.png', toType: 'file' },
        { from: '404.html', to: '404.html', toType: 'file' },
        { from: 'site.webmanifest', to: 'site.webmanifest', toType: 'file' },
      ],
    }),
  ],
});
