const ModuleFederationPlugin =
  require('@module-federation/enhanced/webpack').ModuleFederationPlugin;
const mf = require('@angular-architects/module-federation/webpack');
const path = require('path');
const share = mf.share;
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  output: {
    uniqueName: 'ng',
    publicPath: 'http://localhost:5174/',
    scriptType: 'text/javascript',
    library: 'ng',
    libraryTarget: 'window',
  },
  optimization: {
    runtimeChunk: false,
  },
  resolve: {},
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'scope',
      filename: 'remoteEntry.js',
      library: { type: 'window', name: 'scope' },
      exposes: {
        './Comp': './src/main.ts',
      },
    }),
    new MiniCssExtractPlugin({
      filename: 'styles.css',
    }),
  ],
  devServer: {
    port: 5174,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
};
