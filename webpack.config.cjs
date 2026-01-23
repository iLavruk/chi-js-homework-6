const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = (_, arg) => {
    const isProduction = arg.mode === 'production';
    return {
        mode: isProduction ? "production" : "development",
        entry: "./src/index.jsx",
        output: {
            path: path.resolve(__dirname, "dist"),
            filename: isProduction ? "bundle.[contenthash].js" : "bundle.js",
            clean: true,
            publicPath: "/",
        },
        resolve: {
            extensions: [".js", ".jsx"],
        },
        plugins: [
            new HtmlWebpackPlugin({
                template: "./index.html",
            }),
            ...(isProduction ? [
                new MiniCssExtractPlugin({
                    filename: "styles.[contenthash].css",
                }),
            ] : []),
        ],
        devServer: {
            static: path.resolve(__dirname, "dist"),
            port: 3000,
            open: true,
            hot: true,
            historyApiFallback: true,
            proxy: [
                {
                    context: '/api',
                    target: 'https://rickandmortyapi.com',
                    changeOrigin: true,
                },
            ],
        },
        module: {
            rules: [
                {
                    test: /\.(js|jsx)$/,
                    exclude: /node_modules/,
                    use: "babel-loader",
                },
                {
                    test: /\.css$/,
                    use: [isProduction ? MiniCssExtractPlugin.loader : "style-loader", "css-loader"],
                },
                {
                    test: /\.(png|jpe?g|gif|svg|webp)$/i,
                    type: "asset/resource",
                }
            ]
        },
        optimization: {
            minimize: isProduction,
            minimizer: ["...", new CssMinimizerPlugin()],
        },
    }
}
