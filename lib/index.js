'use strict';
const fs = require('fs');
const path = require('path');
const BinWrapper = require('bin-wrapper');
const pkg = require('../package.json');
const platform = process.platform;
const arch = process.arch;

if (platform === 'darwin') {
	fs.copyFileSync(path.join(__dirname, '../vendor/macos/jpegtran'), path.join(__dirname, '../vendor/jpegtran'));
} else if (platform === 'win32') {
	fs.copyFileSync(path.join(__dirname, `../vendor/win/${arch}/jpegtran.exe`), path.join(__dirname, '../vendor/jpegtran.exe'));
	fs.copyFileSync(path.join(__dirname, `../vendor/win/${arch}/libjpeg-62.dll`), path.join(__dirname, '../vendor/libjpeg-62.dll'));
} else {
	fs.copyFileSync(path.join(__dirname, `../vendor/${platform}/${arch}/jpegtran`), path.join(__dirname, '../vendor/jpegtran'));
}

module.exports = new BinWrapper()
	.use(process.platform === 'win32' ? 'jpegtran.exe' : 'jpegtran')
	.dest(path.join(__dirname, '../vendor'));
