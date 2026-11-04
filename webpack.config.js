let path = require('path');
let fs = require('fs');
let {WebpackBundleSizeAnalyzerPlugin} = require('webpack-bundle-size-analyzer');
const {DefinePlugin} = require('webpack')
const { VueLoaderPlugin } = require('vue-loader')

process.argv.push('--https')

let alias = {
	'three/examples/jsm/controls/OrbitControls.js': path.join(__dirname, 'node_modules/three/examples/jsm/controls/OrbitControls.js'),
	'three': path.join(__dirname, 'node_modules/three/build/three.module.js'),
	'wintersky': path.join(__dirname, 'node_modules/wintersky/dist/wintersky.esm.js')
}
if (process.env.NODE_ENV == 'development' && __dirname.includes('snowstorm\\snowstorm')) {
	alias['wintersky'] = path.join(__dirname, './../wintersky/dist/wintersky.esm.js')
}

module.exports = {
	mode: 'production',
	target: 'node',
	entry: './src/app.js',
	output: {
		filename: 'app.js',
		path: path.resolve(__dirname, 'dist')
	},
	resolveLoader: {
		modules: ['node_modules', path.resolve(__dirname, 'loaders')]
	},
    module: {
        rules: [
			{
				test: /\.vue$/,
				loader: 'vue-loader',
				options: {
					optimizeSSR: false
				}
			},
			{
				test: /\.tsx?$/,
				use: "ts-loader",
				exclude: /node_modules/,
			},
			{
				test: /\.(jpg|png|tga|svg)$/,
				type: 'asset/inline',
			},
			{
				test: /\.css$/,
				use: [
					'vue-style-loader',
					'css-loader'
				]
			}
		],
	},
	resolve: {
		extensions: [".tsx", ".ts", ".js"],
		modules: ['node_modules'],
		alias
	},
	plugins: [
		new VueLoaderPlugin(),
        new DefinePlugin({
            VERSION: `"${require('./package.json').version}"`
        }),
		new WebpackBundleSizeAnalyzerPlugin('./plain-report.txt')
	],
	devServer: {
		contentBase: path.join(__dirname, 'dist'),
		port: 3000,
		open: true
	}
};

