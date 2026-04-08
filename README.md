# QR Code Generator

A simple Node.js command-line application that generates QR codes from URLs.

## Description

This project is part of the Udemy course on web development. It demonstrates how to create a QR code generator using Node.js, taking user input via the command line and generating both a QR code image and a text file containing the URL.

## Features

- Interactive command-line interface using Inquirer
- Generates QR code images in PNG format
- Saves the input URL to a text file
- Uses modern ES6 modules

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

Run the application:

```bash
node index.js
```

The application will prompt you to enter a URL. After entering the URL, it will:
- Generate a QR code image (`qrcode.png`)
- Save the URL to a text file (`url.txt`)

## Dependencies

- `inquirer`: For command-line user interfaces
- `qr-image`: For generating QR code images
- `fs`: Node.js built-in file system module

## Files

- `index.js`: Main application file
- `solution.js`: Alternative implementation
- `package.json`: Project configuration and dependencies
- `url.txt`: Contains the last entered URL
- `qrcode.png` / `qr_img.png`: Generated QR code images

## License

ISC License